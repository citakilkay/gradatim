#!/usr/bin/env node
// Runs every check that a Gradatim project's documents call for, and ends with one exit code (MTH-10). The sync runs
// it at its step 4 (../references/sync.md), and a user or CI runs it from a terminal, as the package's command
// `gradatim check`. Under the folder that AGENTS.md names for Gradatim's documents, docs by default:
// - the documents, with their seals: always (check-docs.mjs);
// - the plan: where MAIN_CONCEPT.md exists (check-plan.mjs);
// - the architecture: where ARCHITECTURE.md or decisions/architecture.md exists (check-architecture.mjs);
// - the sprints and the designs: where sprints/README.md exists (check-design.mjs, which runs check-sprint.mjs);
// - the release record: where RELEASES.md exists (../../ship-release/scripts/check-release.mjs);
// - the demos: where demos/ exists (../../record-demo/scripts/check-demo.mjs).
// The release's and the demos' checks live in their skills' folders, so they are loaded only where they run, and a
// host that installed only some skills gets a note, not a crash. A page's check and a research report's are left
// out: the first checks the page a step has just made, and the second reads the network.
// Each fault is printed once. The sprints' and the designs' check gives the documents' faults in its folders in its
// own words, so there the documents' own are left out, and a line that two checks give is printed once. The output
// is the checks' own: each fault as "<path>:<line>  <kind>  <what>"; then the faults of sealed documents, listed
// apart and left out of the count and of the exit code; then the notes; then one last line that names what ran and
// ends ": <n> faults".
// It writes nothing and reads no network.
//
// Usage, from the project's folder or anywhere:
//   node <the method skill's folder>/scripts/check-project.mjs [check] [<project folder>] [--offline]
// The folder is the current one by default. A first word "check" is dropped, as the package's command takes it.
// --offline changes nothing. Exit code 0 with no fault, 1 when a fault is found, and 2 for a wrong call or a folder
// that holds no Gradatim project: no AGENTS.md with the line "The documents flow top-down: …".

import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkArchitecture } from './check-architecture.mjs';
import { checkDesign } from './check-design.mjs';
import { checkDocs, docsFolder, inFolder, mapRows } from './check-docs.mjs';
import { checkPlan } from './check-plan.mjs';

const here = dirname(fileURLToPath(import.meta.url));

// The line that init writes in every Gradatim project's AGENTS.md, and that each step's Start looks for.
export const ORDER_LINE = /^The documents flow top-down: /m;
const isDir = (path) => existsSync(path) && statSync(path).isDirectory();
export function isProject(dir) {
  const file = join(dir, 'AGENTS.md');
  return existsSync(file) && statSync(file).isFile() && ORDER_LINE.test(readFileSync(file, 'utf8'));
}

// The checks of other skills, found beside this skill's folder, as a host installs a plugin's skills.
const SKILL_CHECKS = {
  release: { skill: 'ship-release', file: join(here, '..', '..', 'ship-release', 'scripts', 'check-release.mjs') },
  demos: { skill: 'record-demo', file: join(here, '..', '..', 'record-demo', 'scripts', 'check-demo.mjs') },
};

// Which checks a project's documents call for, by what exists under the folder of Gradatim's documents.
export function checksFor(root, folder = docsFolder(root)) {
  const at = (path) => join(root, ...inFolder(path, folder).split('/'));
  return {
    plan: existsSync(at('docs/MAIN_CONCEPT.md')),
    architecture: existsSync(at('docs/ARCHITECTURE.md')) || existsSync(at('docs/decisions/architecture.md')),
    sprints: existsSync(at('docs/sprints/README.md')),
    release: existsSync(at('docs/RELEASES.md')),
    demos: isDir(at('docs/demos')),
  };
}

// The folders whose documents' faults the sprints' and the designs' check gives in its own words: the sprints, the
// issues, the deferred items and the designs, as check-sprint.mjs and check-design.mjs take them from check-docs.
function designFolders(folder) {
  const rows = mapRows(undefined, folder);
  const dirOf = (name, fallback) => posix.dirname(rows.find((row) => row.document === name)?.path ?? inFolder(fallback, folder));
  return [`${folder}/sprints`, dirOf('Issue', 'docs/issues/x'), dirOf('Deferred item', 'docs/deferred-items/x'), dirOf('Design', 'docs/plans/x')];
}

export const faultLine = ({ path, line, kind, what }) => `${line ? `${path}:${line}` : path}  ${kind}  ${what}`;
const noteText = (note) => (typeof note === 'string' ? note : `${note.path}: ${note.what}`);

function listed(names) {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}

// The faults, the sealed documents' faults and the notes of every check that the project's documents call for, each
// once, and the names of what ran. dir is a project folder; isProject says whether it holds one.
export async function checkProject(dir, { load = (file) => import(pathToFileURL(file).href) } = {}) {
  const root = realpathSync(resolve(dir));
  const folder = docsFolder(root);
  const on = checksFor(root, folder);
  const docs = checkDocs(root);
  const parts = [];
  const notes = [];
  if (on.plan) parts.push({ names: ['the plan'], result: checkPlan(root) });
  if (on.architecture) parts.push({ names: ['the architecture'], result: checkArchitecture(root) });
  let covered = () => false;
  if (on.sprints) {
    parts.push({ names: ['the sprints', 'the designs'], result: checkDesign(root, { docs }) });
    const folders = designFolders(folder);
    covered = (f) => folders.some((dir) => f.path.startsWith(`${dir}/`));
  }
  const fromSkill = async (key, names, run) => {
    const { skill, file } = SKILL_CHECKS[key];
    if (!existsSync(file)) return notes.push(`${listed(names)}: not checked, since the ${skill} skill isn't installed beside this one`);
    parts.push({ names, result: run(await load(file)) });
  };
  if (on.release) await fromSkill('release', ['the release record'], (m) => m.checkRelease(root));
  if (on.demos) await fromSkill('demos', ['the demos'], (m) => m.checkDemos([root]));
  // The documents' check first, without the faults that the sprints' and the designs' check gives in its own words.
  parts.unshift({ names: ['the documents'], result: { ...docs, faults: docs.faults.filter((f) => !covered(f)), sealedFaults: docs.sealedFaults.filter((f) => !covered(f)) } });

  const result = { faults: [], sealedFaults: [], notes: [], ran: [] };
  const seen = { faults: new Set(), sealedFaults: new Set(), notes: new Set() };
  const take = (key, item, text) => {
    if (seen[key].has(text)) return;
    seen[key].add(text);
    result[key].push(item);
  };
  for (const { names, result: part } of parts) {
    result.ran.push(...names);
    for (const f of part.faults ?? []) take('faults', f, faultLine(f));
    for (const f of part.sealedFaults ?? []) take('sealedFaults', f, faultLine(f));
    for (const note of part.notes ?? []) take('notes', noteText(note), noteText(note));
  }
  for (const note of notes) take('notes', note, note);
  return result;
}

export function formatProject(result) {
  const lines = result.faults.map(faultLine);
  if (result.sealedFaults.length > 0) lines.push('sealed, left as they are:', ...result.sealedFaults.map((f) => `  ${faultLine(f)}`));
  if (result.notes.length > 0) lines.push('notes:', ...result.notes.map((note) => `  ${note}`));
  lines.push(`checked ${listed(result.ran)}: ${result.faults.length} faults`);
  return lines;
}

// Why a folder holds no project, with where to run the check instead: a folder below it whose AGENTS.md holds the
// order line, as the main repository of a project of several does.
export function notAProject(dir) {
  const below = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && isProject(join(dir, entry.name)))
    .map((entry) => `${entry.name}/`);
  const where = below.length > 0 ? `, such as ${listed(below)}` : '';
  return `${dir}: no Gradatim project here, since no AGENTS.md in it holds the line "The documents flow top-down: …". Run the check in the repository that holds the project's AGENTS.md${where}.`;
}

const USAGE = 'Usage: node check-project.mjs [check] [<project folder>] [--offline]';

// The command line: its lines and its exit code.
export async function main(argv) {
  const args = argv.filter((arg) => arg !== '--offline');
  if (args[0] === 'check') args.shift();
  const flag = args.find((arg) => arg.startsWith('-'));
  if (flag) return { lines: [`${flag}: not a flag of this check`, USAGE], code: 2 };
  if (args.length > 1) return { lines: [`one project folder at most, not ${args.length}: ${args.join(' ')}`, USAGE], code: 2 };
  const dir = args[0] ?? '.';
  if (!isDir(dir)) return { lines: [`${dir}: no such folder`, USAGE], code: 2 };
  if (!isProject(dir)) return { lines: [notAProject(dir)], code: 2 };
  const result = await checkProject(dir);
  return { lines: formatProject(result), code: result.faults.length > 0 ? 1 : 0 };
}

// Whether node started this file. A symlink or a junction in its path makes process.argv[1] differ
// from import.meta.url, which node resolves to the real path: the script would then do nothing, and
// exit 0, as if no fault were found.
function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (startedHere()) {
  main(process.argv.slice(2)).then(
    ({ lines, code }) => {
      for (const line of lines) console.log(line);
      process.exitCode = code;
    },
    (e) => {
      console.log(`the check stopped: ${e.message}`);
      process.exitCode = 2;
    },
  );
}
