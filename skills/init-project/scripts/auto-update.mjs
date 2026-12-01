// Claude Code's auto-update for Gradatim's marketplace, gradus: whether it is on, and turning it on at the
// user's yes, as init-project's SKILL.md says. Claude Code keeps the switch that `/plugin`'s Marketplaces tab
// shows on the marketplace's entry in <config>/plugins/known_marketplaces.json, so `--on` sets that entry's
// "autoUpdate" to true, as the switch does, and changes nothing else. The user turns it off there again.
//
// Usage: node <the skill's folder>/scripts/auto-update.mjs [--on]
// It prints one line, and a second where this session's environment turns Claude Code's updater off:
//   off      Claude Code installed Gradatim from its marketplace on GitHub, and doesn't update it on its own
//   on       Claude Code updates it on its own
//   n/a      nothing to ask: another host, a copy from elsewhere, or the user chose already
//   updater off   the session's environment turns Claude Code's updater off, as its desktop app does: the update
//                 then runs only in a session started in a terminal, or with `claude plugin update`
// With --on it turns the switch on where it printed off, and prints on. Exit code 1 where --on finds no switch to
// turn on, or the file can't be read or written.
// The configuration folder is CLAUDE_CONFIG_DIR, or .claude in the home folder. GRADATIM_CLAUDE_CONFIG_DIR points
// the script at another folder, as its tests do.

import { existsSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MARKETPLACE = 'gradus';
export const REPOSITORY = 'citakilkay/gradatim';
const PLUGIN = `gradatim@${MARKETPLACE}`;

export const configDir = (env = process.env) => env.GRADATIM_CLAUDE_CONFIG_DIR || env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude');
export const marketplacesFile = (env = process.env) => join(configDir(env), 'plugins', 'known_marketplaces.json');

// Whether a marketplace's source is Gradatim's repository on GitHub, by its name or by a git URL.
export function fromGitHub(source) {
  if (!source || typeof source !== 'object') return false;
  if (source.source === 'github') return String(source.repo ?? '').toLowerCase() === REPOSITORY;
  if (source.source === 'git' || source.source === 'url')
    return /^(?:https:\/\/|git@)github\.com[/:]citakilkay\/gradatim(?:\.git)?\/?$/i.test(String(source.url ?? ''));
  return false;
}

const truthy = (value) => /^(?:1|true|yes|on)$/i.test(String(value ?? '').trim());

// Whether the environment turns Claude Code's updater off, the plugins' pass with it, as its docs list:
// DISABLE_AUTOUPDATER, DISABLE_UPDATES or CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC, unless
// FORCE_AUTOUPDATE_PLUGINS is set; and a host that turns it off for its own sessions.
export function updaterOff(env = process.env) {
  if (truthy(env.FORCE_AUTOUPDATE_PLUGINS)) return false;
  if (truthy(env.DISABLE_AUTOUPDATER) || truthy(env.DISABLE_UPDATES)) return true;
  if (String(env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC ?? '') !== '') return true;
  return Boolean(env.CLAUDE_CODE_AUTOUPDATER_DISABLED_BY_HOST);
}

function readJson(path) {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, 'utf8'));
}

// The switch's state: off, on or n/a, with the reason. A user's settings that give the marketplace an
// "autoUpdate" win over the file, as Claude Code reads them, and an entry whose "autoUpdate" is false was
// turned off by the user: neither is asked about again.
export function readState(env = process.env) {
  if (env.CLAUDECODE !== '1') return { state: 'n/a', reason: 'this session is not Claude Code' };
  const settings = readJson(join(configDir(env), 'settings.json'));
  const declared = settings?.extraKnownMarketplaces?.[MARKETPLACE]?.autoUpdate;
  if (declared === true) return { state: 'on', reason: `the user's settings turn it on for ${MARKETPLACE}` };
  if (declared === false) return { state: 'n/a', reason: `the user's settings turn it off for ${MARKETPLACE}` };
  const known = readJson(marketplacesFile(env));
  const entry = known?.[MARKETPLACE];
  if (!entry || !fromGitHub(entry.source)) return { state: 'n/a', reason: `no marketplace ${MARKETPLACE} from GitHub in Claude Code's configuration` };
  if (entry.autoUpdate === true) return { state: 'on', reason: `Claude Code updates ${MARKETPLACE} on its own` };
  if (entry.autoUpdate === false) return { state: 'n/a', reason: `the user turned auto-update off for ${MARKETPLACE}` };
  return { state: 'off', reason: `Claude Code installed Gradatim from ${MARKETPLACE} on GitHub, and doesn't update it on its own` };
}

// Turns the switch on where it is off: the entry's "autoUpdate", written through a file beside it, so that a
// reader never sees half a file. Throws where there is no switch to turn on.
export function turnOn(env = process.env) {
  const before = readState(env);
  if (before.state === 'on') return before;
  if (before.state !== 'off') throw new Error(`nothing to turn on: ${before.reason}`);
  const file = marketplacesFile(env);
  const known = readJson(file);
  known[MARKETPLACE] = { ...known[MARKETPLACE], autoUpdate: true };
  const temp = `${file}.${process.pid}.tmp`;
  writeFileSync(temp, `${JSON.stringify(known, null, 2)}\n`);
  renameSync(temp, file);
  return { state: 'on', reason: `turned on for ${MARKETPLACE}: Claude Code installs each new version of Gradatim on its own` };
}

export function report({ state, reason }, env = process.env) {
  const lines = [`${state}: ${reason}`];
  if (state !== 'n/a' && updaterOff(env))
    lines.push(`updater off: this session's environment turns Claude Code's updater off, as its desktop app does, so new versions arrive in a session started in a terminal, or with \`claude plugin update ${PLUGIN}\``);
  return lines;
}

// Whether node started this file. A symlink or a junction in its path makes process.argv[1] differ
// from import.meta.url, which node resolves to the real path: the script would then do nothing.
function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (startedHere()) {
  const args = process.argv.slice(2);
  const unknown = args.filter((arg) => arg !== '--on');
  if (unknown.length > 0) {
    console.log(`Usage: node auto-update.mjs [--on]; "${unknown[0]}" isn't an option`);
    process.exitCode = 1;
  } else {
    try {
      const result = args.includes('--on') ? turnOn() : readState();
      for (const line of report(result)) console.log(line);
    } catch (e) {
      console.log(`error: ${e.message}`);
      process.exitCode = 1;
    }
  }
}
