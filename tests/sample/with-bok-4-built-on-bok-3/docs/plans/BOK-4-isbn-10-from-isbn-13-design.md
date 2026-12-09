# BOK-4 · ISBN-10 from ISBN-13: design

*The design of task [BOK-4](../sprints/sprint-1/BOK-4-isbn-10-from-isbn-13.md), for M3. Written by the design task step on 2026-12-07.*

## The idea

- `isbn10Of` in `src/lib/isbn.ts`, beside BOK-3's `normaliseIsbn`, gives the ISBN-10 of a valid `978` ISBN-13: its nine digits after `978`, with a new mod-11 check digit, `X` for 10 (chosen for the user).
- A `979` ISBN-13 has no ISBN-10, so it gives null, as an invalid input does (chosen for the user).
- A check digit is logic with edge cases that can break unseen, so under Shelf's `light` testing bar (D16) the step is built test first with Vitest (chosen for the user).

## The user's decisions

1. **A task of its own for the ISBN-10.** *Over:* folding it into BOK-3, whose pull request waits for its review.

## Steps

### 1. The ISBN-10 of a `978` ISBN-13

- Add `isbn10Of` to `src/lib/isbn.ts`, which reuses BOK-3's checks to refuse an invalid ISBN-13.
- Add its cases to `src/lib/isbn.test.ts`: a `978` ISBN-13 with a digit check and one with `X`, a `979` ISBN-13, and an invalid input.

**Done when:** the new cases in `src/lib/isbn.test.ts` are seen to fail first, then `npm test`, `npm run check` and `npm run build` pass.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | A valid `978` ISBN-13 gives its ISBN-10, an `X` check digit included. | 1 | Vitest cases in `src/lib/isbn.test.ts`, seen to fail first then passing |
| 2 | A `979` ISBN-13 or an invalid input gives null. | 1 | Vitest cases in `src/lib/isbn.test.ts`, seen to fail first then passing |

## The estimate

0.25 dev-days: unchanged. A small pure-logic task on BOK-3's module, for story M3.

## Documents

**With this design:** the Design row and a log row in BOK-4's file.

**At the close:** [the architecture](../ARCHITECTURE.md)'s seams, if the lookup's input changes.

## Watch for

- BOK-3's `normaliseIsbn` is on BOK-3's branch until its pull request is merged, so this task's branch starts from BOK-3's.
- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.

## Change log

| Date | Change |
|---|---|
| 2026-12-07 | Written by the design task step. |
