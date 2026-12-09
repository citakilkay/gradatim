# OPS-3 · The app's title

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `in-progress` |
| Story | the MVP |
| Depends on | OPS-1 |
| Takes | — |
| Design | [the design](../../plans/OPS-3-the-apps-title-design.md) |

## Goal

Before the first release, the production site's heading says what Shelf holds: "Shelf: your books", the title the release's listing uses.

## Scope

**In**
- `appTitle()` in `src/lib/app-title.ts` returns "Shelf: your books", which the home page's heading shows.

**Out**
- The page's tab title and the web app manifest's name: APP-1.

## Acceptance criteria

- [ ] The home page's heading reads "Shelf: your books".

## Questions for the brainstorm

None: the design settles it.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): its check, if it comes to read the heading.

## Log

| Date | Event |
|---|---|
| 2026-12-08 | Written by the new sprint step, through "add a task": the title the release's listing uses, 0.25 dev-days. |
| 2026-12-08 | Designed by the design task step: [the design](../../plans/OPS-3-the-apps-title-design.md). One step; the existing tests follow the title under the light bar; days unchanged. |
| 2026-12-08 | Build started by the build task step, on branch `ops-3-the-apps-title`. |
| 2026-12-08 | Step 1: `appTitle()` returns "Shelf: your books"; `src/lib/app-title.test.ts` expects it, and `src/routes/page.test.ts` finds the heading by `appTitle()`, so that it follows the title; `npm test` passes, and a browser look shows the heading. |
| 2026-12-08 | Built by the build task step, on branch `ops-3-the-apps-title`. The close is next. |
