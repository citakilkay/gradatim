# OPS-2 · The version in the footer: design

*The design of task [OPS-2](../sprints/sprint-1/OPS-2-version-in-the-footer.md), for the MVP. Written by the design task step on 2026-11-29.*

## The idea

- The version comes from `package.json` when the app is built, so that each release shows its own, with nothing to keep in step by hand (chosen for the user).
- The footer shows "Shelf" and the version alone, on every page, through the root layout (decision 1).
- The footer links to `https://github.com/example/shelf/issues` so a reader can report a problem (chosen for the user).
- Under Shelf's `light` testing bar (D15), no new unit, component or Playwright test is written for this layout and wiring; existing tests stay green in the gate, and the footer is shown in a browser or by the user's look (chosen for the user).

## The user's decisions

1. **The version alone.** *Over:* the version and the commit, which would crowd the footer with a hash that a reader can't use.

## Steps

### 1. The version is read when the app is built

- A small module gives the app's version, taken from `package.json` at build time.
- No new unit test, since reading a static manifest field is wiring under Shelf's `light` testing bar (D15).

**Done when:** `npm run check` and `npm run build` pass.

### 2. The footer shows the version and the report link

- The root layout gains a footer, on every page, that shows "Shelf" and the version, beside a link to `https://github.com/example/shelf/issues` to report a problem.
- The footer fits a phone's screen, with no sideways scroll.
- No new component or Playwright test under Shelf's `light` testing bar (D15); existing tests in the gate stay unchanged and passing.

**Done when:** `npm run check` and `npm run build` pass, and the home page in a browser or by the user's look shows "Shelf", the version from `package.json` and the report link.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | The footer of every page shows "Shelf" and the version from `package.json`. | 1, 2 | `npm run check`, `npm run build`, and a browser look or the user's look |
| 2 | The footer links to `https://github.com/example/shelf/issues` so a reader can report a problem. | 2 | A browser look or the user's look |
| 3 | On a phone's screen, the footer shows "Shelf", the version and the report link, with no sideways scroll. | 2 | The user's look on their phone |

## The estimate

0.25 dev-days: unchanged. A setup task of the MVP, added through "add a task".

## Documents

**With this design:** the Design row in OPS-2's header, and a log row in OPS-2 and in the sprint's README.

**At the close:** [the runbook](../RUNBOOK.md)'s "The check", which reads the version in the footer.

## Watch for

- The version is read when the app is built, so `npm run dev` shows the version of `package.json` as it stood at the last start.
- The footer sits in the root layout, so every route has it, the prerendered placeholder page too.
- Existing tests (`npm test` and `npm run test:e2e`) stay unchanged and passing in the gate.

## Change log

| Date | Change |
|---|---|
| 2026-11-29 | Written by the design task step. |
