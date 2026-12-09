# APP-2 · The app's name: design

*The design of task [APP-2](../sprints/sprint-1/APP-2-the-apps-name.md), for M1. Written by the design task step on 2026-12-07.*

## The idea

- Today the home page's heading reads "Shelf"; after this task it reads "Bookshelf", the name the team chose for the first release (decision 1).
- `appTitle()` in `src/lib/app-title.ts` stays the one place the name lives, so the heading follows it with no other change (chosen for the user).
- The name is copy, so under Shelf's `light` testing bar (D16) no new test is written: the existing title test expects the new name, and the page's test finds the heading by `appTitle()`, so that it follows the name from now on (chosen for the user).

## The user's decisions

1. **Bookshelf as the app's name.** *Over:* keeping "Shelf", which says less of what the app holds.

## Steps

### 1. The new name

- `appTitle()` returns "Bookshelf".
- `src/lib/app-title.test.ts` expects it, and `src/routes/page.test.ts` finds the heading by `appTitle()`.

**Done when:** `npm test`, `npm run check` and `npm run build` pass, and a browser look at `npm run preview` shows the heading "Bookshelf".

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | The home page's heading reads "Bookshelf". | 1 | `src/lib/app-title.test.ts` and `src/routes/page.test.ts` by `npm test`, and a browser look |

## The estimate

0.25 dev-days: unchanged. A small task on the app shell, for story M1.

## Documents

**With this design:** the Design row and a log row in APP-2's file.

**At the close:** none: the name lives in the code alone.

## Watch for

- The page's tab title in `src/app.html` still reads "Shelf": APP-1 names the tab and the web app manifest together.
- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.

## Change log

| Date | Change |
|---|---|
| 2026-12-07 | Written by the design task step. |
