// Gradatim's app runner, for a step that shows a criterion in the app itself: build task's Check and close task's
// Criteria call it, and record-demo's runner imports it. It starts a project's app, on a free port or at an address the
// project names, or uses one that answers there already, and stops only what it started: the processes it recorded,
// each checked by its start time, never by a port.
//
// Usage, from anywhere:
//   node <the method's folder>/scripts/app.mjs start <project folder> --cmd "<command>" --url "<address>" [--minutes <n>]
//   node <the method's folder>/scripts/app.mjs stop <project folder> [--url "<address>"]
// `{port}` in both the command and the address takes a free port. `start` returns once the address answers and leaves
// the app running, its output in a log outside the project; a guardian stops it after the minutes given, 60 by
// default, where no `stop` came first. `stop` with no address stops each app this script started for the folder.
// Exit code 0 when it went well, 1 for a fault, with the log's last lines, 2 for a wrong call. Its records and logs go
// in the system's temporary folder, or in the folder that GRADATIM_APP_DIR names.

import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer, request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVER_WAIT = 120_000;
const POLL = 500;
const PROBE = 2000;
const QUIET_WAIT = 5000;
const KILL_GRACE = 3000;
const KEEP_EVERY = 1000;
export const DEFAULT_MINUTES = 60;
export const USAGE = [
  'Usage:',
  '  node app.mjs start <project folder> --cmd "<command>" --url "<address>" [--minutes <n>]',
  '  node app.mjs stop <project folder> [--url "<address>"]',
  '{port} in both the command and the address takes a free port.',
].join('\n');

const HERE = fileURLToPath(import.meta.url);
const delay = (ms) => new Promise((done) => setTimeout(done, ms));

// A fault of the app's own, such as a command that ends before its address answers: its message is for the user.
export class AppError extends Error {}

// Whether an address answers with any HTTP response, within a time.
export function answers(url, timeout = PROBE) {
  return new Promise((done) => {
    let settled = false;
    const finish = (value) => {
      if (!settled) {
        settled = true;
        done(value);
      }
    };
    try {
      const target = new URL(url);
      const call = target.protocol === 'https:' ? httpsRequest : httpRequest;
      const req = call(target, { method: 'GET', agent: false, timeout, rejectUnauthorized: false }, (res) => {
        res.resume();
        finish(true);
      });
      req.on('timeout', () => {
        req.destroy();
        finish(false);
      });
      req.on('error', () => finish(false));
      req.end();
    } catch {
      finish(false);
    }
  });
}

function killTree(pid, signal) {
  if (!pid) return;
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
  else
    try {
      process.kill(-pid, signal);
    } catch {
      try {
        process.kill(pid, signal);
      } catch {
        // Gone already.
      }
    }
}

const tail = (file, lines = 15) => {
  try {
    return readFileSync(file, 'utf8').split(/\r?\n/).filter((line) => line.trim()).slice(-lines).map((line) => `  ${line}`).join('\n');
  } catch {
    return '  (no log)';
  }
};

// ---- Serving for a process that waits: record-demo's runner ------------------------------------------------------

const live = new Set();

// A process that outlives this one, for the case where nothing of this one runs at its end: a host that kills it
// outright, as a forced end on Windows does, runs no handler, and the server would hold its port. It watches this
// process; once it is gone, it stops the server's processes and deletes the temporary folder. It ends with the server.
// On Windows, node puts the shell it starts in a job that dies with this process, while what the shell started lives
// on outside it; so the guardian reads the server's tree once, while it stands, and kills each process of it.
export const GUARDIAN = `
const [parent, server, folder] = process.argv.slice(1);
const { spawnSync } = require('node:child_process');
const { rmSync } = require('node:fs');
const alive = (pid) => { try { process.kill(Number(pid), 0); return true; } catch (error) { return error.code === 'EPERM'; } };
const tree = [server];
if (process.platform === 'win32') {
  const out = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', 'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.ParentProcessId)" }'], { encoding: 'utf8', windowsHide: true });
  const children = new Map();
  for (const line of String(out.stdout || '').split(/\\r?\\n/)) {
    const [pid, ppid] = line.trim().split(/\\s+/);
    if (pid && ppid && pid !== ppid) children.set(ppid, [...(children.get(ppid) || []), pid]);
  }
  for (let k = 0; k < tree.length; k++) tree.push(...(children.get(tree[k]) || []).filter((pid) => !tree.includes(pid)));
}
setInterval(() => {
  const standing = tree.filter(alive);
  if (standing.length === 0) process.exit(0);
  if (alive(parent)) return;
  if (process.platform === 'win32') for (const pid of standing) spawnSync('taskkill', ['/pid', pid, '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
  else try { process.kill(-Number(server), 'SIGKILL'); } catch {}
  try { rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
  process.exit(0);
}, 500);
`;

// Serves the app for a process that waits while it runs: reuses a server that answers at its address already, or
// starts one with its command, its output in a log in the given folder, never in this process's pipe, and waits for
// the address to answer. A guardian stops it if this process is killed outright.
export async function serve(app, { cwd, logDir }) {
  if (await answers(app.url)) return { reused: true, url: app.url, start: app.start };
  const log = join(logDir, 'server.log');
  const fd = openSync(log, 'a');
  let child;
  try {
    child = spawn(app.start, { cwd, shell: true, stdio: ['ignore', fd, fd], detached: process.platform !== 'win32', windowsHide: true, env: { ...process.env, BROWSER: 'none', FORCE_COLOR: '0' } });
  } finally {
    closeSync(fd);
  }
  const server = { reused: false, url: app.url, start: app.start, pid: child.pid, log, exited: null, stopped: false };
  child.on('exit', (code, signal) => (server.exited = { code, signal }));
  child.on('error', (error) => (server.exited = { code: null, signal: null, error }));
  live.add(server);
  const deadline = Date.now() + SERVER_WAIT;
  while (Date.now() < deadline) {
    if (server.exited) {
      live.delete(server);
      throw new AppError(`"${app.start}" ended${server.exited.code !== null ? ` with code ${server.exited.code}` : ''} before ${app.url} answered. Its last lines:\n${tail(log)}`);
    }
    if (await answers(app.url, 1000)) {
      // Once the address answers, the server's tree stands, for the guardian to read.
      const guardian = spawn(process.execPath, ['-e', GUARDIAN, String(process.pid), String(child.pid), logDir], { detached: true, stdio: 'ignore', windowsHide: true });
      guardian.unref();
      server.guardian = guardian.pid;
      return server;
    }
    await delay(POLL);
  }
  await stopServer(server);
  throw new AppError(`${app.url} didn't answer within ${SERVER_WAIT / 1000} s of "${app.start}". Its last lines:\n${tail(log)}`);
}

// Stops a server that serve() started, with the processes below it, and waits for its address to go quiet. True when it did.
export async function stopServer(server) {
  if (!server || server.reused) return true;
  if (!server.stopped) {
    server.stopped = true;
    killTree(server.pid, 'SIGTERM');
    if (process.platform !== 'win32') {
      const until = Date.now() + KILL_GRACE;
      while (!server.exited && Date.now() < until) await delay(100);
      if (!server.exited) killTree(server.pid, 'SIGKILL');
    }
  }
  live.delete(server);
  const until = Date.now() + QUIET_WAIT;
  while (Date.now() < until) {
    if (!(await answers(server.url, 500))) return true;
    await delay(250);
  }
  return false;
}

// Kills each server that serve() started and no stopServer() stopped, at once: for the end of the process, however it ends.
export function stopLiveNow() {
  for (const server of live) if (!server.stopped) killTree(server.pid, 'SIGKILL');
  live.clear();
}

// ---- start and stop, from the command line ---------------------------------------------------------------------

// A free port on this machine: the one a server listening on port 0 was given, then closed.
export function freePort() {
  return new Promise((done, fail) => {
    const probe = createServer();
    probe.on('error', fail);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });
}

const appsDir = () => process.env.GRADATIM_APP_DIR || join(tmpdir(), 'gradatim-app');

// Where the records of a project's apps go: a folder named by a hash of its real path, the same however it is named.
export function recordsOf(folder) {
  let real = resolve(folder);
  try {
    real = realpathSync.native(real);
  } catch {
    // A folder that isn't there keeps the path it was given.
  }
  if (process.platform === 'win32') real = real.toLowerCase();
  return join(appsDir(), createHash('sha256').update(real).digest('hex').slice(0, 16));
}

const portOf = (url) => {
  const target = new URL(url);
  return target.port || (target.protocol === 'https:' ? '443' : '80');
};

// Each process on the machine, with its parent and its start time. A pid is checked against its start time before a
// kill, since a pid comes back for another process once its own has ended.
export function processTable() {
  const table = new Map();
  if (process.platform === 'win32') {
    const listing = "Get-CimInstance Win32_Process | Where-Object { $_.CreationDate } | ForEach-Object { '{0} {1} {2}' -f $_.ProcessId, $_.ParentProcessId, $_.CreationDate.ToUniversalTime().ToString('o') }";
    const out = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', listing], { encoding: 'utf8', windowsHide: true });
    for (const line of String(out.stdout || '').split(/\r?\n/)) {
      const row = /^(\d+) (\d+) (\S+)$/.exec(line.trim());
      if (row) table.set(Number(row[1]), { ppid: Number(row[2]), start: row[3] });
    }
  } else {
    const out = spawnSync('ps', ['-A', '-o', 'pid=', '-o', 'ppid=', '-o', 'lstart='], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C' } });
    for (const line of String(out.stdout || '').split(/\r?\n/)) {
      const row = /^\s*(\d+)\s+(\d+)\s+(.+?)\s*$/.exec(line);
      if (row) table.set(Number(row[1]), { ppid: Number(row[2]), start: row[3] });
    }
  }
  return table;
}

// The processes from those given down, by the table's parents.
function below(pids, table) {
  const tree = [...pids];
  for (let k = 0; k < tree.length; k++)
    for (const [pid, row] of table) if (row.ppid === tree[k] && pid !== row.ppid && !tree.includes(pid)) tree.push(pid);
  return tree;
}

const readRecord = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
};

const removeQuietly = (path) => {
  try {
    rmSync(path, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {
    // Left for the system's own clean-up of its temporary folder.
  }
};

const removeIfEmpty = (dir) => {
  try {
    if (readdirSync(dir).length === 0) removeQuietly(dir);
  } catch {
    // Gone already.
  }
};

// Stops the app of one record: each process it recorded that still runs with the same start time, with the processes
// below it, then waits for its address to go quiet, and deletes the record and its log. Says what it found.
export async function stopRecord(file) {
  const record = readRecord(file);
  if (!record) {
    removeQuietly(file);
    return { url: null, stopped: 0, quiet: true };
  }
  const table = processTable();
  const standing = (record.processes ?? []).filter(({ pid, start }) => table.get(pid)?.start === start).map(({ pid }) => pid);
  if (standing.length > 0) {
    if (process.platform === 'win32') for (const pid of standing) spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
    else {
      const all = below(standing, table);
      const signal = (name) => {
        for (const pid of all)
          try {
            process.kill(pid, name);
          } catch {
            // Gone already.
          }
      };
      signal('SIGTERM');
      const until = Date.now() + KILL_GRACE;
      const still = () => all.filter((pid) => {
        try {
          process.kill(pid, 0);
          return true;
        } catch {
          return false;
        }
      });
      while (still().length > 0 && Date.now() < until) await delay(100);
      if (still().length > 0) {
        const now = processTable();
        for (const pid of still()) if (now.get(pid)?.start === table.get(pid)?.start) process.kill(pid, 'SIGKILL');
      }
    }
  }
  let quiet = true;
  if (standing.length > 0) {
    quiet = false;
    const until = Date.now() + QUIET_WAIT;
    while (!quiet && Date.now() < until) {
      quiet = !(await answers(record.url, 500));
      if (!quiet) await delay(250);
    }
  }
  removeQuietly(file);
  if (record.log) removeQuietly(record.log);
  return { url: record.url, stopped: standing.length, quiet };
}

// Stops what this script started for a folder, or only the app at one address, and says what it did. Each result is
// the address, the number of its processes stopped, 0 where they had ended already, and whether the address went quiet.
export async function stopApps(folder, { url = null } = {}) {
  const dir = recordsOf(folder);
  let files = [];
  try {
    files = readdirSync(dir).filter((name) => name.endsWith('.json'));
  } catch {
    // No record.
  }
  if (url) files = files.filter((name) => name === `${portOf(url)}.json`);
  const results = [];
  for (const name of files) results.push(await stopRecord(join(dir, name)));
  removeIfEmpty(dir);
  return results;
}

// Starts the app for a folder and returns its exit code, once its address answers and the app is recorded.
export async function start(folder, { cmd, url, minutes = DEFAULT_MINUTES }, say) {
  const project = resolve(folder);
  if (!existsSync(project) || !statSync(project).isDirectory()) {
    say(`${folder}: no such folder`);
    return 2;
  }
  const holds = [cmd.includes('{port}'), url.includes('{port}')];
  if (holds[0] !== holds[1]) {
    say(`{port} goes in both the command and the address, or in neither: here it is only in the ${holds[0] ? 'command' : 'address'}`);
    return 2;
  }
  if (holds[0]) {
    const port = String(await freePort());
    cmd = cmd.split('{port}').join(port);
    url = url.split('{port}').join(port);
  }
  try {
    if (!/^https?:$/.test(new URL(url).protocol)) throw new Error('not http');
  } catch {
    say(`${url}: not an http or https address`);
    return 2;
  }
  const dir = recordsOf(project);
  const file = join(dir, `${portOf(url)}.json`);
  const stopLine = `  node "${HERE}" stop "${project}" --url "${url}"`;
  if (await answers(url)) {
    if (readRecord(file)) say(`running: ${url}, which this script started earlier. Stop it with:\n${stopLine}`);
    else say(`reused: ${url} answers already. This step didn't start it, and won't stop it.`);
    return 0;
  }
  // A record whose address no longer answers is an app that ended, or one stuck on its way up: stop what is left of it.
  if (existsSync(file)) await stopRecord(file);
  mkdirSync(dir, { recursive: true });
  const log = join(dir, `${portOf(url)}.log`);
  const fd = openSync(log, 'w');
  let child;
  try {
    child = spawn(cmd, { cwd: project, shell: true, stdio: ['ignore', fd, fd], detached: process.platform !== 'win32', windowsHide: true, env: { ...process.env, BROWSER: 'none', FORCE_COLOR: '0' } });
  } finally {
    closeSync(fd);
  }
  let exited = null;
  child.on('exit', (code, signal) => (exited = { code, signal }));
  child.on('error', (error) => (exited = { code: null, signal: null, error }));
  const deadline = Date.now() + SERVER_WAIT;
  while (Date.now() < deadline) {
    if (exited) {
      const lines = tail(log);
      removeQuietly(log);
      removeIfEmpty(dir);
      say(`"${cmd}" ended${exited.code !== null ? ` with code ${exited.code}` : ''} before ${url} answered. Its last lines:\n${lines}`);
      return 1;
    }
    if (await answers(url, 1000)) {
      const table = processTable();
      const processes = below([child.pid], table).filter((pid) => table.has(pid)).map((pid) => ({ pid, start: table.get(pid).start }));
      writeFileSync(file, `${JSON.stringify({ folder: project, url, cmd, log, started: new Date().toISOString(), until: Date.now() + minutes * 60_000, processes }, null, 2)}\n`);
      // Its working folder is the system's temporary folder, which no one deletes, so that it holds no folder of the records.
      const keeper = spawn(process.execPath, [HERE, 'keep', file], { cwd: tmpdir(), detached: true, stdio: 'ignore', windowsHide: true });
      keeper.unref();
      child.unref();
      say(`started: ${url}, by "${cmd}". Its output goes to ${log}.`);
      say(`It runs until stopped, or for ${minutes} minutes at most. Stop it with:\n${stopLine}`);
      return 0;
    }
    await delay(POLL);
  }
  const table = processTable();
  for (const pid of below([child.pid], table).reverse()) killTree(pid, 'SIGKILL');
  const lines = tail(log);
  removeQuietly(log);
  removeIfEmpty(dir);
  say(`${url} didn't answer within ${SERVER_WAIT / 1000} s of "${cmd}", so it was stopped. Its last lines:\n${lines}`);
  return 1;
}

// Stops what this script started for a folder, and returns its exit code.
export async function stop(folder, { url = null } = {}, say) {
  const results = await stopApps(folder, { url });
  if (results.length === 0) {
    say(`nothing to stop: this script started no app for ${resolve(folder)}${url ? ` at ${url}` : ''}.`);
    return 0;
  }
  let code = 0;
  for (const result of results) {
    if (result.stopped === 0) say(`gone already: ${result.url ?? 'an app'} had ended. Its record is deleted.`);
    else if (result.quiet) say(`stopped: ${result.url}, ${result.stopped} ${result.stopped === 1 ? 'process' : 'processes'}.`);
    else {
      say(`stopped: ${result.url}, ${result.stopped} ${result.stopped === 1 ? 'process' : 'processes'}, but it still answers: something else serves it.`);
      code = 1;
    }
  }
  return code;
}

// The guardian of an app that `start` left running, as a process of its own: it ends once the record is gone, as
// `stop` deletes it, or once the app's processes have all ended; at the record's time limit it stops them itself.
async function keep(file) {
  for (;;) {
    await delay(KEEP_EVERY);
    const record = readRecord(file);
    if (!record) return 0;
    if (Date.now() >= record.until) {
      await stopRecord(file);
      removeIfEmpty(resolve(file, '..'));
      return 0;
    }
    const alive = (record.processes ?? []).some(({ pid }) => {
      try {
        process.kill(pid, 0);
        return true;
      } catch (error) {
        return error.code === 'EPERM';
      }
    });
    if (!alive) return 0;
  }
}

// The command line. Returns the exit code.
export async function main(argv, say = (line) => console.log(line)) {
  const [mode, folder, ...rest] = argv;
  if (mode === 'keep' && folder && rest.length === 0) return keep(folder);
  if (!['start', 'stop'].includes(mode) || !folder || folder.startsWith('--')) {
    say(USAGE);
    return 2;
  }
  const options = {};
  for (let k = 0; k < rest.length; k += 2) {
    const [name, value] = [rest[k], rest[k + 1]];
    if (!['--cmd', '--url', '--minutes'].includes(name) || value === undefined || name.slice(2) in options) {
      say(USAGE);
      return 2;
    }
    options[name.slice(2)] = value;
  }
  if (mode === 'stop') {
    if (options.cmd !== undefined || options.minutes !== undefined) {
      say(USAGE);
      return 2;
    }
    return stop(folder, { url: options.url ?? null }, say);
  }
  const minutes = options.minutes === undefined ? DEFAULT_MINUTES : Number(options.minutes);
  if (!options.cmd || !options.url || !(minutes > 0)) {
    say(USAGE);
    return 2;
  }
  return start(folder, { cmd: options.cmd, url: options.url, minutes }, say);
}

// Whether node started this file. A symlink or a junction in its path makes process.argv[1] differ from
// import.meta.url, which node resolves to the real path: the script would then do nothing, and exit 0.
function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(HERE);
  } catch {
    return false;
  }
}

if (startedHere()) process.exitCode = await main(process.argv.slice(2));
