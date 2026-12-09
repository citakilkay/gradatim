# OPS-3 · The app's title: design

*The design of task [OPS-3](../sprints/sprint-1/OPS-3-the-apps-title.md), for the MVP. Written by the design task step on 2026-12-08.*

## The idea

- Today the home page's heading reads "Shelf"; after this task it reads "Shelf: your books", the title that the first release's listing uses (decision 1).
- `appTitle()` in `src/lib/app-title.ts` stays the one place the title lives, so the heading follows it with no other change (chosen for the user).
- The title is copy, so under Shelf's `light` testing bar (D16) no new test is written: the existing title test expects the new title, and the page's test finds the heading by `appTitle()`, so that it follows the title from now on (chosen for the user).

## The user's decisions

1. **"Shelf: your books" as the title.** *Over:* "Shelf" alone, which says nothing of what the app holds in a listing.

## Steps

### 1. The new title

- `appTitle()` returns "Shelf: your books".
- `src/lib/app-title.test.ts` expects it, and `src/routes/page.test.ts` finds the heading by `appTitle()`.

**Done when:** `npm test`, `npm run check` and `npm run build` pass, and a browser look at `npm run preview` shows the heading "Shelf: your books".

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | The home page's heading reads "Shelf: your books". | 1 | `src/lib/app-title.test.ts` and `src/routes/page.test.ts` by `npm test`, and a browser look |

## The estimate

0.25 dev-days: unchanged. A small task for the first release, which serves the MVP.

## Documents

**With this design:** the Design row and a log row in OPS-3's file.

**At the close:** [the runbook](../RUNBOOK.md)'s check, if it comes to read the heading.

## Watch for

- The page's tab title in `src/app.html` still reads "Shelf": APP-1 names the tab and the web app manifest together.
- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.

## Change log

| Date | Change |
|---|---|
| 2026-12-08 | Written by the design task step. |
