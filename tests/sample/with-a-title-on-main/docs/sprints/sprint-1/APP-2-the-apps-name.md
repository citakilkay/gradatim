# APP-2 · The app's name

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | M1 |
| Depends on | OPS-1 |
| Takes | — |
| Design | [the design](../../plans/APP-2-the-apps-name-design.md) |

## Goal

The app is called Bookshelf, the name the team chose for its first release, and the home page's heading shows it (M1).

## Scope

**In**
- `appTitle()` in `src/lib/app-title.ts` returns "Bookshelf", which the home page's heading shows.

**Out**
- The page's tab title and the web app manifest's name: APP-1.

## Acceptance criteria

- [x] The home page's heading reads "Bookshelf". **Shown 2026-12-08:** `src/lib/app-title.test.ts` expects "Bookshelf", and `src/routes/page.test.ts` finds the heading by `appTitle()`, by `npm test`; and a browser look at `npm run preview`.

## Questions for the brainstorm

None: the design settles it.

## Documents to check on close

- None: the name lives in the code alone.

## Log

| Date | Event |
|---|---|
| 2026-12-07 | Written by the new sprint step, through "add a task": the app's name for its first release, 0.25 dev-days. |
| 2026-12-07 | Designed by the design task step: [the design](../../plans/APP-2-the-apps-name-design.md). One step; the existing tests follow the name under the light bar; days unchanged. |
| 2026-12-08 | Build started by the build task step, on branch `app-2-the-apps-name`. |
| 2026-12-08 | Step 1: `appTitle()` returns "Bookshelf"; `src/lib/app-title.test.ts` expects it, and `src/routes/page.test.ts` finds the heading by `appTitle()`, so that it follows the name; `npm test` passes, and a browser look shows the heading. |
| 2026-12-08 | Built by the build task step, on branch `app-2-the-apps-name`. The close is next. |
| 2026-12-08 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none changed. |
