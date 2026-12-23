# OPS-2 · The version in the footer

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `in-progress` |
| Story | the MVP |
| Depends on | OPS-1 |
| Takes | — |
| Design | [the design](../../plans/OPS-2-version-in-the-footer-design.md) |

## Goal

Every page of Shelf shows the app's version in its footer, beside a link to report a problem, so that a reader, and the runbook's check, can tell which release is running.

## Scope

**In**
- The version from `package.json`, read when the app is built, in a footer on every page.
- The commit the app was built from, as a short hash beside the version.
- A link in the footer to `https://github.com/example/shelf/issues` so a reader can report a problem.
- The report link opens in a new tab, so that a reader keeps their place in Shelf.

**Out**
- The service worker's cache name, which follows the version: APP-1.

## Acceptance criteria

- [ ] The footer of every page shows "Shelf" and the version from `package.json`.
- [ ] The footer links to `https://github.com/example/shelf/issues` so a reader can report a problem.

## Questions for the brainstorm

1. **Does the footer show the commit too?** The runbook's check reads the version in the footer. Proposed: the version alone.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): its check, which reads the version in the footer.

## Log

| Date | Event |
|---|---|
| 2026-11-29 | Written by the new sprint step, through "add a task": the footer that the runbook's check reads. |
| 2026-11-29 | Designed by the design task step: [the design](../../plans/OPS-2-version-in-the-footer-design.md). The version alone; light testing bar, no new tests; days unchanged. |
| 2026-11-29 | Build started by the build task step, on `main`, with no branch of its own. |
| 2026-11-29 | Step 1: `src/lib/app-version.ts`, the version taken from `package.json` at build time, by a named import so no other field reaches the bundle, shown by `npm run check` (0 errors) and `npm run build` (done). |
| 2026-11-29 | Step 2: the footer in `src/routes/+layout.svelte`, "Shelf 0.0.1 · Report a problem", linking to `https://github.com/example/shelf/issues`, shown by `npm run check`, `npm test` (2 passed), `npm run test:e2e` (1 passed), `npm run build`, and a throwaway headless Chromium look at `npm run preview`'s home page, which saw the footer visible with that text and that link. |
| 2026-11-29 | What shows each criterion, for the close: 1. the footer in the root layout, seen in a headless Chromium look at `npm run preview`'s home page as "Shelf 0.0.1 · Report a problem", and in the prerendered `build/index.html`; `npm run check`, `npm test`, `npm run test:e2e` and `npm run build` pass · 2. the same look read the footer link's href as `https://github.com/example/shelf/issues` |
| 2026-11-29 | Built by the build task step, on `main`, with no branch of its own. The close is next. |
