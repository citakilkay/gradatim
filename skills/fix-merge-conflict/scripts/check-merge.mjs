// Checks the result of a merge or a rebase for the fix conflict step (../SKILL.md): that no side's change was
// dropped and no conflict marker is left. The versions are the ones git holds:
// - a merge under way: HEAD and MERGE_HEAD, from their merge base;
// - a rebase stopped on a commit: HEAD, which stands on the branch being rebased onto, and REBASE_HEAD, the commit
//   being replayed, from REBASE_HEAD's parent;
// - else, where HEAD is a merge commit: its two parents, from their merge base, so that it checks after the commit;
// - else it says "nothing under way".
// The files are those both sides changed since the base, renames followed. The result is the working file while a
// merge or a rebase is under way, so it reads the same before and after `git add`, and HEAD's tree after the commit.
// A renamed file is read and shown at its new path; a deleted file's lines count as removed. Lines are counted,
// each trimmed, with every run of whitespace one space and blank lines dropped, so line endings, indentation and a
// moved line don't count. It prints, file by file:
// - "<path>: <branch> added, the result lacks: <line>", where the result holds a line fewer times than a side that
//   added it;
// - "<path>: <branch> removed, the result keeps: <line>", where the result holds a line more times than a side that
//   removed it;
// - "<path>:<n>: a conflict marker is left", at the first line of each whole block from "<<<<<<<" to ">>>>>>>" in
//   a file it checks or one that git left unmerged, so a Markdown heading's "=======" underline is none;
// - "skipped <path>: binary", where a version of the file holds a NUL byte;
// - and a last line, "checked <n> files: <m> to name".
// A side is named by its branch: HEAD's own in a merge, the rebase's head-name for the commits it replays, else
// `git name-rev`'s name for the commit, as for the commit a rebase goes onto. It makes no git write and reads no
// network.
//
// Usage, from the repository's folder or anywhere:
//   node <this skill's folder>/scripts/check-merge.mjs [<folder>] [--offline]
// The folder is the current one by default. --offline changes nothing. Exit code 0 with no marker left, lines to
// name included, 1 with a marker, and 2 for a wrong call or a folder with no git repository.

import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readlinkSync, realpathSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USAGE = 'Usage: node check-merge.mjs [<folder>] [--offline]';

function git(cwd, args, input) {
  const out = spawnSync('git', args, { cwd, input, windowsHide: true, maxBuffer: 1 << 28 });
  return out.status === 0 ? out.stdout : null;
}
const gitText = (cwd, args) => git(cwd, args)?.toString('utf8') ?? null;
const gitLine = (cwd, args) => gitText(cwd, args)?.trim() || null;
const commitOf = (top, rev) => gitLine(top, ['rev-parse', '--verify', '--quiet', `${rev}^{commit}`]);

// The base where two histories share none, or a replayed commit has no parent: the empty tree.
const emptyTree = (top) => git(top, ['hash-object', '-t', 'tree', '--stdin'], '')?.toString('utf8').trim() || null;
const mergeBase = (top, a, b) => gitLine(top, ['merge-base', a, b]) ?? emptyTree(top);

// A commit's name by `git name-rev`: a local branch first, then a remote one, then a tag; a name that is a ref itself
// before one that counts back from it, and one that counts back along first parents before one across a merge.
function nameOf(top, commit) {
  const names = ['refs/heads/*', 'refs/remotes/*', 'refs/tags/*']
    .map((refs) => gitLine(top, ['name-rev', '--name-only', '--no-undefined', `--refs=${refs}`, '--exclude=refs/remotes/*/HEAD', commit]))
    .filter(Boolean)
    .map((name) => name.replace(/^(?:heads|remotes|tags)\//, '').replace(/\^0$/, ''));
  return names.find((name) => !/[~^]/.test(name)) ?? names.find((name) => !name.includes('^')) ?? names[0] ?? commit.slice(0, 7);
}
const branchOf = (top) => gitLine(top, ['symbolic-ref', '--short', '--quiet', 'HEAD']);

// A rebase's own record: the commit it rebases onto and the branch it rebases, or null where none is under way. A
// REBASE_HEAD alone is no rebase: git leaves it behind when a rebase ends.
function rebaseOf(top) {
  for (const [name, mark] of [['rebase-merge', null], ['rebase-apply', 'rebasing']]) {
    const dir = resolve(top, gitLine(top, ['rev-parse', '--git-path', name]) ?? join('.git', name));
    if (!existsSync(dir) || (mark && !existsSync(join(dir, mark)))) continue;
    const read = (file) => {
      try {
        return readFileSync(join(dir, file), 'utf8').trim() || null;
      } catch {
        return null;
      }
    };
    const head = read('head-name');
    return { onto: read('onto'), branch: head?.startsWith('refs/heads/') ? head.slice('refs/heads/'.length) : null };
  }
  return null;
}

// What is under way, with its two sides, HEAD's first, and their base; null with nothing.
function versionsOf(top) {
  const head = commitOf(top, 'HEAD');
  if (!head) return null;
  const merging = commitOf(top, 'MERGE_HEAD');
  if (merging)
    return {
      under: 'a merge',
      base: mergeBase(top, head, merging),
      sides: [
        { commit: head, name: branchOf(top) ?? nameOf(top, head) },
        { commit: merging, name: nameOf(top, merging) },
      ],
    };
  const replayed = commitOf(top, 'REBASE_HEAD');
  const rebase = replayed ? rebaseOf(top) : null;
  if (rebase) {
    const onto = rebase.onto ? commitOf(top, rebase.onto) : null;
    return {
      under: 'a rebase',
      base: commitOf(top, `${replayed}^`) ?? emptyTree(top),
      sides: [
        { commit: head, name: nameOf(top, onto ?? head) },
        { commit: replayed, name: rebase.branch ?? nameOf(top, replayed) },
      ],
    };
  }
  const second = commitOf(top, 'HEAD^2');
  if (!second) return null;
  const first = commitOf(top, 'HEAD^1');
  return {
    under: 'a merge commit',
    base: mergeBase(top, first, second),
    result: head,
    sides: [
      { commit: first, name: branchOf(top) ?? nameOf(top, first) },
      { commit: second, name: nameOf(top, second) },
    ],
  };
}

// One side's changes since the base: by the base's path, the side's path (null where it deleted the file) with
// both blobs; and the files it added, by path. A submodule's entry is left out: it holds no lines.
function changesOf(top, base, side) {
  const changed = new Map();
  const added = new Map();
  const parts = (git(top, ['diff-tree', '-r', '-z', '-M', base, side])?.toString('utf8') ?? '').split('\0');
  for (let i = 0; i < parts.length; ) {
    const m = /^:(\d+) (\d+) ([0-9a-f]+) ([0-9a-f]+) ([A-Z])\d*$/.exec(parts[i]);
    if (!m) {
      i++;
      continue;
    }
    const [, fromMode, toMode, from, to, status] = m;
    const two = status === 'R' || status === 'C';
    const [path, after] = two ? [parts[i + 1], parts[i + 2]] : [parts[i + 1], parts[i + 1]];
    i += two ? 3 : 2;
    if (fromMode === '160000' || toMode === '160000' || status === 'C') continue;
    if (status === 'A') added.set(after, { blob: to });
    else changed.set(path, { path: status === 'D' ? null : after, blob: status === 'D' ? null : to, base: from });
  }
  return { changed, added };
}

// The files both sides changed: the base's blob, each side's (null where it deleted the file), and the paths the
// result holds the file at: where a side renamed it, else where it was.
function bothChanged(top, { base, sides }) {
  const [mine, theirs] = sides.map((side) => changesOf(top, base, side.commit));
  const files = [];
  for (const [path, one] of mine.changed) {
    const other = theirs.changed.get(path);
    if (!other) continue;
    const renamed = [...new Set([one.path, other.path].filter((to) => to && to !== path))];
    files.push({ base: one.base, blobs: [one.blob, other.blob], at: renamed.length > 0 ? renamed : [path] });
  }
  for (const [path, one] of mine.added) {
    const other = theirs.added.get(path);
    if (other) files.push({ base: null, blobs: [one.blob, other.blob], at: [path] });
  }
  return files;
}

// Many objects in one call, each as a buffer where git holds it as a blob.
function blobsOf(top, specs) {
  const blobs = new Map();
  const wanted = [...new Set(specs.filter(Boolean))];
  if (wanted.length === 0) return blobs;
  const data = git(top, ['cat-file', '--batch'], `${wanted.join('\n')}\n`);
  if (!data) return blobs;
  let at = 0;
  for (const spec of wanted) {
    const end = data.indexOf(0x0a, at);
    if (end < 0) break;
    const m = /^[0-9a-f]+ (\w+) (\d+)$/.exec(data.subarray(at, end).toString('utf8'));
    at = end + 1;
    if (!m) continue;
    if (m[1] === 'blob') blobs.set(spec, data.subarray(at, at + Number(m[2])));
    at += Number(m[2]) + 1;
  }
  return blobs;
}

// A file in the working tree as git would hold it: a link as its target. Null where there is no file.
function workingFile(top, path) {
  const file = join(top, path);
  try {
    const stat = lstatSync(file);
    if (stat.isSymbolicLink()) return Buffer.from(readlinkSync(file));
    return stat.isFile() ? readFileSync(file) : null;
  } catch {
    return null;
  }
}

const isBinary = (data) => data.subarray(0, 8000).includes(0);

// A text's lines as the check counts them: trimmed, with each run of whitespace one space, and blank lines dropped.
export const linesOf = (text) =>
  text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
const countsOf = (lines) => lines.reduce((counts, line) => counts.set(line, (counts.get(line) ?? 0) + 1), new Map());

// The line of each whole conflict block's "<<<<<<<", counted from 1. A block runs from that line to a ">>>>>>>"
// line of the same size, with no other "<<<<<<<" between, so a lone "=======", such as a Markdown heading's
// underline, is none. A marker is seven characters or more, as a file's conflict-marker-size attribute may make it.
export function markersIn(text) {
  const found = [];
  let open = null;
  for (const [index, line] of text.split('\n').entries()) {
    const start = /^(<{7,})(?:\s|$)/.exec(line);
    if (start) {
      open = { size: start[1].length, line: index + 1 };
      continue;
    }
    const end = /^(>{7,})(?:\s|$)/.exec(line);
    if (end && open && end[1].length === open.size) {
      found.push(open.line);
      open = null;
    }
  }
  return found;
}

// The lines a side's change asks of the result: each it added, where the result holds it fewer times than the side
// does, and each it removed, where the result holds it more times than the side does.
function linesToName(baseLines, sideLines, resultCounts, side) {
  const base = countsOf(baseLines);
  const own = countsOf(sideLines);
  const named = [];
  for (const line of new Set(sideLines))
    if (own.get(line) > (base.get(line) ?? 0) && (resultCounts.get(line) ?? 0) < own.get(line)) named.push({ side, kind: 'added', line });
  for (const line of new Set(baseLines))
    if ((own.get(line) ?? 0) < base.get(line) && (resultCounts.get(line) ?? 0) > (own.get(line) ?? 0)) named.push({ side, kind: 'removed', line });
  return named;
}

// The check of a folder's repository. `repository` is false where the folder is in none, and `under` null where
// nothing is under way; else each file's entry, in the order of their paths, with the counts.
export function checkMerge(dir) {
  const top = gitLine(resolve(dir), ['rev-parse', '--show-toplevel']);
  if (!top) return { repository: false };
  const versions = versionsOf(top);
  if (!versions) return { repository: true, under: null };
  const files = bothChanged(top, versions);
  // Before the commit, every path git left unmerged is looked at for markers too.
  if (!versions.result) {
    const known = new Set(files.flatMap((file) => file.at));
    const unmerged = (gitText(top, ['ls-files', '-u', '-z']) ?? '').split('\0').filter(Boolean).map((entry) => entry.slice(entry.indexOf('\t') + 1));
    for (const path of new Set(unmerged)) if (!known.has(path)) files.push({ markersOnly: true, at: [path] });
  }
  const blobs = blobsOf(top, [
    ...files.flatMap((file) => [file.base, ...(file.blobs ?? [])]),
    ...(versions.result ? files.flatMap((file) => file.at.map((path) => `${versions.result}:${path}`)) : []),
  ]);
  const blob = (id) => (id ? (blobs.get(id) ?? Buffer.alloc(0)) : null);
  const entries = [];
  for (const file of files) {
    const results = file.at.map((path) => ({ path, data: versions.result ? (blobs.get(`${versions.result}:${path}`) ?? null) : workingFile(top, path) }));
    const path = (results.find((result) => result.data) ?? results[0]).path;
    if (file.markersOnly && !results[0].data) continue;
    const base = file.markersOnly ? null : (blob(file.base) ?? Buffer.alloc(0));
    const sides = file.markersOnly ? [] : file.blobs.map(blob);
    if ([base, ...sides, ...results.map((result) => result.data)].some((data) => data && isBinary(data))) {
      entries.push({ path, skipped: true, markers: [], lines: [] });
      continue;
    }
    const markers = results.filter((result) => result.data).flatMap((result) => markersIn(result.data.toString('utf8')).map((line) => ({ path: result.path, line })));
    const resultCounts = countsOf(results.flatMap((result) => (result.data ? linesOf(result.data.toString('utf8')) : [])));
    const baseLines = base ? linesOf(base.toString('utf8')) : [];
    const lines = sides.flatMap((data, index) => linesToName(baseLines, data ? linesOf(data.toString('utf8')) : [], resultCounts, versions.sides[index].name));
    entries.push({ path, skipped: false, markers, lines });
  }
  entries.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  return {
    repository: true,
    under: versions.under,
    sides: versions.sides.map((side) => side.name),
    entries,
    checked: entries.filter((entry) => !entry.skipped).length,
    markers: entries.reduce((sum, entry) => sum + entry.markers.length, 0),
    named: entries.reduce((sum, entry) => sum + entry.lines.length, 0),
  };
}

export function formatMerge(result) {
  if (!result.under) return ['nothing under way'];
  const lines = [];
  for (const entry of result.entries) {
    if (entry.skipped) {
      lines.push(`skipped ${entry.path}: binary`);
      continue;
    }
    for (const { path, line } of entry.markers) lines.push(`${path}:${line}: a conflict marker is left`);
    for (const { side, kind, line } of entry.lines)
      lines.push(kind === 'added' ? `${entry.path}: ${side} added, the result lacks: ${line}` : `${entry.path}: ${side} removed, the result keeps: ${line}`);
  }
  lines.push(`checked ${result.checked} files: ${result.named} to name`);
  return lines;
}

// The command line: its lines and its exit code.
export function main(argv) {
  const args = argv.filter((arg) => arg !== '--offline');
  const flag = args.find((arg) => arg.startsWith('-'));
  if (flag) return { lines: [`${flag}: not a flag of this check`, USAGE], code: 2 };
  if (args.length > 1) return { lines: [`one folder at most, not ${args.length}: ${args.join(' ')}`, USAGE], code: 2 };
  const dir = args[0] ?? '.';
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return { lines: [`${dir}: no such folder`, USAGE], code: 2 };
  const result = checkMerge(dir);
  if (!result.repository) return { lines: [`${dir}: no git repository here`], code: 2 };
  return { lines: formatMerge(result), code: result.markers > 0 ? 1 : 0 };
}

// Whether node started this file. A symlink or a junction in its path makes process.argv[1] differ
// from import.meta.url, which node resolves to the real path: the script would then do nothing, and
// exit 0, as if no marker were left.
function startedHere() {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (startedHere()) {
  const { lines, code } = main(process.argv.slice(2));
  for (const line of lines) console.log(line);
  process.exitCode = code;
}
