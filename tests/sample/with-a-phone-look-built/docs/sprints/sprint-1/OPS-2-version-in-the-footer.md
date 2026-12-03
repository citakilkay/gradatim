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
- A link in the footer to `https://github.com/example/shelf/issues` so a reader can report a problem.

**Out**
- The service worker's cache name, which follows the version: APP-1.

## Acceptance criteria

- [ ] The footer of every page shows "Shelf" and the version from `package.json`.
- [ ] The footer links to `https://github.com/example/shelf/issues` so a reader can report a problem.
- [ ] On a phone's screen, the footer shows "Shelf", the version and the report link, with no sideways scroll.

## Questions for the brainstorm

1. **Does the footer show the commit too?** The runbook's check reads the version in the footer. Proposed: the version alone.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): its check, which reads the version in the footer.

## Log

| Date | Event |
|---|---|
| 2026-11-29 | Written by the new sprint step, through "add a task": the footer that the runbook's check reads. |
| 2026-11-29 | Designed by the design task step: [the design](../../plans/OPS-2-version-in-the-footer-design.md). The version alone; light testing bar, no new tests; days unchanged. |
| 2026-12-03 | Build started by the build task step, on `main`, with no branch of its own. |
| 2026-12-03 | Step 1: `src/lib/version.ts` gives the version, which `vite.config.ts` reads from `package.json` at build time through Vite's `define`, declared in `src/app.d.ts`; shown by `npm run check` (0 errors) and `npm run build` (done). |
| 2026-12-03 | Step 2: the root layout's footer shows "Shelf 0.0.1" and a "Report a problem" link to `https://github.com/example/shelf/issues`, wrapping on narrow screens; shown by the gate (`npm run check`, `npm test` 2 passed, `npm run test:e2e` 1 passed, `npm run build`) and the production preview in headless Chromium, on `/` and a 404 page, on a desktop and an emulated phone with touch at 412 and 320 px wide, footer visible, no sideways scroll. |
| 2026-12-03 | What shows each criterion, for the close: 1. the production preview in headless Chromium shows "Shelf 0.0.1" in the footer on `/` and on a 404 page, the version in `package.json`, and `build/index.html` holds the same footer · 2. the footer's "Report a problem" link points to `https://github.com/example/shelf/issues` on both pages · 3. on an emulated Pixel 7 with touch, at 412 and 320 px wide, the footer shows "Shelf 0.0.1" and the link, visible, with the page's scroll width equal to the screen's |
| 2026-12-03 | Built by the build task step, on `main`, with no branch of its own. The close is next. |
