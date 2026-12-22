// Research's own way to Exa, as research-topics' SKILL.md says: a search of the web and a page's text
// through Exa's hosted service, free with no key, reached only while a research run calls this script.
// Only research uses it: no other step, and no other session of the host, sends Exa anything.
//
// What it sends: the search's words or the page's address, in one request to Exa's address alone,
// over a direct IPv4 connection, which the keyless service asks for. No key, no cookie, no file and
// no path of this machine goes with it, and it follows no redirect.
//
// Usage, from anywhere:
//   node <the skill's folder>/scripts/exa.mjs --search <words …>
//   node <the skill's folder>/scripts/exa.mjs --read <url>
//   node <the skill's folder>/scripts/exa.mjs --status
// --search joins its words, so they need no quotes. --status uses no network: it says whether Exa
// is on. Both --search and --read print at most 20,000 characters.
//
// The switch: GRADATIM_EXA=off in the environment keeps every call from Exa. Unset, or on, it is on.
// A loopback address there is used in Exa's place, for the tests; anything else reads as off.
//
// Exit codes: 0 printed; 1 wrong usage, or an input it refuses; 2 off; 3 past Exa's free limit,
// after one more try; 4 refused by Exa; 5 out of reach, after one more try where the connection was
// cut. A call takes 30 s at most. Every other exit than 0 prints one line that ends with the way on:
// web search and fetch.

import { realpathSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import { isIP } from 'node:net';
import { fileURLToPath } from 'node:url';

export const EXA_ADDRESS = 'https://mcp.exa.ai/mcp';
export const SWITCH = 'GRADATIM_EXA';
export const EXIT = { ok: 0, usage: 1, off: 2, limit: 3, refused: 4, unreachable: 5 };
const WAY_ON = 'go on with web search and fetch';
const USER_AGENT = 'gradatim-research';
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_CHARS = 20000;
const TIMEOUT_MS = 30000;
const PAUSE_MS = 3000;
const PROTOCOL = '2025-03-26';

// ---- The switch -----------------------------------------------------------------------------------

function loopback(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
  return ['127.0.0.1', 'localhost'].includes(url.hostname) ? value : null;
}

// Whether Exa is on, and at which address. The value itself is never repeated: it may hold anything.
export function switchOf(env = process.env) {
  const value = String(env[SWITCH] ?? '').trim();
  if (value === '' || /^(?:on|1|true|yes)$/i.test(value)) return { on: true, address: EXA_ADDRESS };
  if (/^(?:off|0|false|no)$/i.test(value)) return { on: false, why: `${SWITCH} is off` };
  const address = loopback(value);
  if (address) return { on: true, address };
  return { on: false, why: `${SWITCH} is neither on nor off, which reads as off` };
}

// ---- What it refuses, before any call ---------------------------------------------------------------

const LOCAL_NAME = /(?:^|\.)(?:localhost|local|internal|intranet|lan|home|corp|home\.arpa)$/;

function privateV4(address) {
  const [a, b] = address.split('.').map(Number);
  return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
}

function privateHost(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '').toLowerCase();
  if (isIP(host) === 4) return privateV4(host);
  if (isIP(host) === 6) {
    if (host === '::' || host === '::1' || /^f[cd]/.test(host) || /^fe[89ab]/.test(host)) return true;
    // An IPv4 address written inside an IPv6 one, which URL keeps as two hex groups.
    const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(host);
    if (mapped) {
      const [high, low] = [parseInt(mapped[1], 16), parseInt(mapped[2], 16)];
      return privateV4(`${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`);
    }
    return false;
  }
  return !host.includes('.') || LOCAL_NAME.test(host);
}

// Why a page's address is not sent, or null: Exa reads public pages, and an address of the user's own
// network, or one that carries a sign-in, is not Exa's to see.
export function refusedRead(text) {
  let url;
  try {
    url = new URL(text);
  } catch {
    return 'it is not a whole address';
  }
  if (!/^https?:$/.test(url.protocol)) return 'it is not an http or https address';
  if (url.username || url.password) return 'it holds a sign-in';
  if (privateHost(url.hostname)) return 'it is of a local or private host';
  return null;
}

// Why a search's words are not sent, or null.
export function refusedQuery(text) {
  return /[^\s@<>()[\],;:"']+@[^\s@<>()[\],;:"']+\.[a-z]{2,}/i.test(text) ? 'they hold an e-mail address' : null;
}

// ---- The call -------------------------------------------------------------------------------------

// The JSON-RPC answer to the request `id` in a reply's body: one of a stream's `data:` lines, or plain
// JSON. Null where the body holds none yet.
export function answerIn(type, text, id) {
  const messages = [];
  const keep = (raw) => {
    try {
      const parsed = JSON.parse(raw);
      messages.push(...(Array.isArray(parsed) ? parsed : [parsed]));
    } catch {
      // Not whole yet, or not JSON: no message.
    }
  };
  if (/event-stream/i.test(type)) {
    for (const event of text.split(/\r?\n\r?\n/)) {
      const data = event
        .split(/\r?\n/)
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5).replace(/^ /, ''))
        .join('\n');
      if (data) keep(data);
    }
  } else if (/json/i.test(type)) keep(text);
  const answers = messages.filter((message) => message && typeof message === 'object' && ('result' in message || 'error' in message));
  return answers.find((message) => message.id === id) ?? answers.find((message) => message.id == null) ?? null;
}

// One POST of one message to the address, over IPv4, with no redirect followed. A stream is left once
// it holds the answer.
function post(address, message, { session = null, version = null, timeoutMs = TIMEOUT_MS } = {}) {
  const url = new URL(address);
  const body = Buffer.from(JSON.stringify(message));
  const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'user-agent': USER_AGENT, 'content-length': body.length };
  if (session) headers['mcp-session-id'] = session;
  if (version) headers['mcp-protocol-version'] = version;
  return new Promise((resolve, reject) => {
    const options = { hostname: url.hostname, port: url.port || undefined, path: `${url.pathname}${url.search}`, method: 'POST', family: 4, headers, agent: false };
    const request = (url.protocol === 'https:' ? https : http).request(options, (response) => {
      const type = String(response.headers['content-type'] ?? '');
      const chunks = [];
      let size = 0;
      const done = () => resolve({ status: response.statusCode, type, session: response.headers['mcp-session-id'] ?? null, body: Buffer.concat(chunks).toString('utf8') });
      response.on('data', (chunk) => {
        size += chunk.length;
        if (size > MAX_BYTES) {
          request.destroy(new Error('its answer is past 2 MB'));
          return;
        }
        chunks.push(chunk);
        if ('id' in message && /event-stream/i.test(type) && answerIn(type, Buffer.concat(chunks).toString('utf8'), message.id)) {
          done();
          request.destroy();
        }
      });
      response.on('end', done);
      response.on('error', reject);
    });
    // The whole call's time. request.setTimeout would time a silence, and only once connected: a network
    // that drops the connection's packets, or a stream of keep-alives, would hold the script far longer.
    const deadline = setTimeout(() => request.destroy(new Error(`no answer in ${Math.round(timeoutMs / 1000)} s`)), timeoutMs);
    request.on('close', () => clearTimeout(deadline));
    request.on('error', reject);
    request.end(body);
  });
}

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const textOf = (result) => (Array.isArray(result?.content) ? result.content : []).filter((part) => part?.type === 'text' && typeof part.text === 'string').map((part) => part.text).join('\n\n');
const firstLine = (text) => String(text).trim().split(/\r?\n/)[0].slice(0, 200);
const reason = (e) => firstLine(e?.code && !String(e.message).includes(e.code) ? `${e.code}: ${e.message}` : (e?.message ?? e));

// The MCP handshake, for a server that answers only inside a session: initialize, then the notice
// that the client is ready. It gives the session's id and the protocol's version, each null where the
// server names none.
async function handshake(address, timeoutMs) {
  const hello = await post(address, { jsonrpc: '2.0', id: 0, method: 'initialize', params: { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: USER_AGENT, version: '1.0.0' } } }, { timeoutMs });
  if (hello.status < 200 || hello.status > 299) throw new Error(`HTTP ${hello.status} at the handshake`);
  const version = answerIn(hello.type, hello.body, 0)?.result?.protocolVersion ?? null;
  await post(address, { jsonrpc: '2.0', method: 'notifications/initialized' }, { session: hello.session, version, timeoutMs });
  return { session: hello.session, version };
}

// One call of one of Exa's tools: { exit: 0, text }, or { exit, line } with why it gave nothing. It asks
// with one plain request. Past the limit it asks once more after a pause; on a connection that was cut
// before an answer it asks once more; on a session error it does the handshake once and asks again
// inside the session.
export async function exa(tool, args, { address = EXA_ADDRESS, pauseMs = PAUSE_MS, timeoutMs = TIMEOUT_MS } = {}) {
  const message = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: tool, arguments: args } };
  const unreachable = (why) => ({ exit: EXIT.unreachable, line: `out of reach  Exa gave no answer (${why})` });
  let inSession = {};
  let waited = false;
  let shook = false;
  let cut = false;
  for (;;) {
    let reply;
    try {
      reply = await post(address, message, { ...inSession, timeoutMs });
    } catch (e) {
      if (cut || !/^(?:ECONNRESET|EPIPE)$/.test(e?.code ?? '')) return unreachable(reason(e));
      cut = true;
      continue;
    }
    const answer = answerIn(reply.type, reply.body, message.id);
    const said = answer?.error?.message ?? (answer?.result?.isError ? textOf(answer.result) : '');
    if (reply.status === 429 || /rate.?limit|too many requests/i.test(said)) {
      if (waited) return { exit: EXIT.limit, line: `limit  Exa's free limit is reached` };
      waited = true;
      await pause(pauseMs);
      continue;
    }
    if (reply.status === 403) return { exit: EXIT.refused, line: `refused  Exa refused the call (403): its keyless service needs a direct IPv4 connection` };
    if (!shook && (reply.status === 400 || reply.status === 404 || /session|initiali[sz]/i.test(said))) {
      shook = true;
      try {
        inSession = await handshake(address, timeoutMs);
      } catch (e) {
        return unreachable(reason(e));
      }
      continue;
    }
    if (reply.status < 200 || reply.status > 299) return unreachable(`HTTP ${reply.status}`);
    if (!answer) return unreachable('an answer that is no MCP message');
    if (said || answer.error) return unreachable(firstLine(said || `error ${answer.error.code ?? ''}`));
    return { exit: EXIT.ok, text: textOf(answer.result) };
  }
}

// ---- The command ----------------------------------------------------------------------------------

export async function main(argv, env = process.env, print = console.log) {
  const fail = (exit, line) => {
    print(`${line}: ${WAY_ON}`);
    return exit;
  };
  const [mode, ...rest] = argv;
  const words = rest.join(' ').trim();
  const usage = () => fail(EXIT.usage, `usage  node exa.mjs --search <words …> | --read <url> | --status`);
  if (!['--search', '--read', '--status'].includes(mode)) return usage();
  if (mode === '--status' ? rest.length > 0 : mode === '--read' ? rest.length !== 1 : words === '') return usage();
  const state = switchOf(env);
  if (!state.on) return fail(EXIT.off, `off  ${state.why}, so research doesn't use Exa`);
  if (mode === '--status') {
    print(`on  ${state.address}`);
    return EXIT.ok;
  }
  const refused = mode === '--read' ? refusedRead(words) : refusedQuery(words);
  if (refused) return fail(EXIT.usage, `refused  ${mode === '--read' ? 'the address is not sent to Exa' : 'the words are not sent to Exa'}, since ${refused}`);
  // The search's goal is its own words: Exa's tool asks for both, and nothing beyond the words is sent.
  const outcome = mode === '--read' ? await exa('web_fetch_exa', { urls: [words] }, { address: state.address }) : await exa('web_search_exa', { query: words, objective: words }, { address: state.address });
  if (outcome.exit !== EXIT.ok) return fail(outcome.exit, outcome.line);
  print(outcome.text.slice(0, MAX_CHARS));
  if (outcome.text.length > MAX_CHARS) print(`(cut at ${MAX_CHARS} characters, of ${outcome.text.length})`);
  return EXIT.ok;
}

// Whether node started this file. A symlink or a junction in its path makes process.argv[1] differ
// from import.meta.url, which node resolves to the real path: the script would then do nothing, and
// exit 0, as if Exa had answered with nothing.
function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (startedHere())
  main(process.argv.slice(2)).then(
    (code) => (process.exitCode = code),
    (e) => {
      console.log(`out of reach  ${firstLine(e?.message ?? e)}: ${WAY_ON}`);
      process.exitCode = EXIT.unreachable;
    },
  );
