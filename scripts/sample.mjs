// The sample project, Shelf, in tests/sample/: the names that a host or git reads, which end in ".sample" there, and
// the reader of its README's table of states. scripts/check.mjs and the scenario runner read the sample through this
// file, so that the two read it alike.

// Names that a host or git reads in a folder. Under tests/sample/ each ends in ".sample", so that
// none is read while someone works in this repository; the runner takes the suffix off.
export const HOST_READ_NAMES = [
  'AGENTS.md', 'AGENTS.override.md', 'CLAUDE.md', 'CLAUDE.local.md', 'GEMINI.md', '.cursorrules',
  '.gitignore', '.gitattributes', '.gitmodules', '.env', '.mcp.json', 'mcp_config.json', 'opencode.json', 'opencode.jsonc',
  '.claude', '.agents', '.agent', '_agents', '_agent', '.codex', '.cursor', '.opencode', '.github', '.vscode',
];

// A Git cell's "aside on the base": the layer goes on the repository's base, main or the one "yes, on <base>" names (PRQ-3).
export const THE_BASE = 'the base';

export const cellText = (cell) => cell.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/`/g, '').trim();
// A cell may hold an escaped pipe, "\|", as the run log's cells do.
export const cellsOf = (line) => line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim());
export const isRule = (cells) => cells.every((cell) => /^:?-+:?$/.test(cell));

// The sample's README: its states, with the state below each, the files each removes and whether
// it has git.
export function parseSample(text) {
  const states = new Map();
  let section = '';
  let header = null;
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (/^##\s/.test(line)) {
      section = line.replace(/^##\s+/, '').trim();
      header = null;
      continue;
    }
    if (!/^\s*\|/.test(line)) {
      header = null;
      continue;
    }
    const cells = cellsOf(line);
    if (!header) {
      header = cells.map(cellText);
      continue;
    }
    if (isRule(cells)) continue;
    const row = Object.fromEntries(header.map((name, i) => [name, cells[i] ?? '']));
    const spans = (cell) => [...(cell ?? '').matchAll(/`([^`]+)`/g)].map((m) => m[1]);
    if (section === 'The states') {
      // "`existing`, in `shelf-server/`": the state below, and the folder that it and every state below it lie in (INI-2).
      const from = /^([a-z0-9-]+), in ([\w.-]+?)\/?$/.exec(cellText(row.From ?? ''));
      // "yes, in `shelf-server/` and `shelf-web/`": a repository in each folder, and none at the top (INI-2).
      const repos = /^yes, in (.+)$/i.exec(cellText(row.Git ?? ''))?.[1].split(/,\s*|\s+and\s+/).map((name) => name.trim().replace(/\/+$/, '')).filter(Boolean) ?? null;
      states.set(cellText(row.State ?? ''), {
        from: from ? from[1] : cellText(row.From ?? ''),
        under: from ? from[2] : null,
        removes: spans(row.Removes),
        git: /^(?:yes|aside on)\b/i.test(cellText(row.Git ?? '')),
        // "aside on `<branch>`", or "aside on the base": above a scenario's Branch row's state, the layer is committed on
        // that branch, made at HEAD's commit where it is missing, and HEAD comes back to its branch; elsewhere it is
        // committed in place, as a "yes" layer is (PRQ-3).
        aside: /^aside on the base$/i.test(cellText(row.Git ?? '')) ? THE_BASE : /^aside on ([\w./-]+)$/i.exec(cellText(row.Git ?? ''))?.[1] ?? null,
        // "open": the layer is laid on the branch HEAD is on and left uncommitted, as a step's open writes are, so it
        // tops its chain (MTH-9).
        open: /^open$/i.test(cellText(row.Git ?? '')),
        // "yes, on `master`": the repository's base, where it isn't main, as in a project in progress.
        base: /^yes, on ([\w./-]+)$/i.exec(cellText(row.Git ?? ''))?.[1] ?? null,
        repos,
        gitCell: cellText(row.Git ?? ''),
        lineNo: index + 1,
      });
    }
  }
  return { states };
}
