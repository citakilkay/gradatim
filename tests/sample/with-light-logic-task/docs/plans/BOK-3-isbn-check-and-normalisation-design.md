# BOK-3 · ISBN check and normalisation: design

*The design of task [BOK-3](../sprints/sprint-1/BOK-3-isbn-check-and-normalisation.md), for M3. Written by the design task step on 2026-11-29.*

## The idea

- `src/lib/isbn.ts` exports pure functions that strip hyphens and spaces, validate ISBN-10 and ISBN-13 check digits, and normalise valid inputs to canonical 13-digit ISBN-13 strings (chosen for the user).
- Valid ISBN-10 values (including check digit `X` or `x`) are normalised to `978`-prefixed ISBN-13 with recalculated check digits, so stored books and duplicate checks share one format (decision 1).
- Wrong lengths, non-ISBN letters and bad check digits are rejected cleanly (chosen for the user).
- ISBN check digits and normalisation are logic with edge cases that can break unseen, so under Shelf's `light` testing bar (D15) this step is built test first with Vitest unit tests (chosen for the user).

## The user's decisions

1. **Normalise valid ISBN-10 to ISBN-13.** *Over:* keeping ISBN-10 as typed, so duplicate checks and stored rows use one canonical 13-digit form.

## Steps

### 1. Pure ISBN-10 and ISBN-13 check and normalisation

- Add `src/lib/isbn.ts` that strips hyphens and spaces, validates ISBN-10 (mod-11 check digit, accepting `X` or `x` as 10) and ISBN-13 (alternating 1/3 mod-10 check digit), normalises valid ISBN-10 values to 13-digit `978` ISBN-13, and rejects wrong lengths, non-ISBN letters and bad check digits.
- Add Vitest unit tests in `src/lib/isbn.test.ts` covering valid ISBN-10 (including `X`), valid ISBN-13, hyphens and spaces, ISBN-10 to ISBN-13 normalisation, and invalid lengths, letters and bad check digits.

**Done when:** Vitest unit tests in `src/lib/isbn.test.ts` are seen to fail first, then `npm test`, `npm run check` and `npm run build` pass.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | Valid ISBN-10 (including check digit `X`) and ISBN-13 inputs with or without hyphens and spaces are accepted, and ISBN-10 inputs are normalised to 13-digit ISBN-13. | 1 | Vitest unit tests in `src/lib/isbn.test.ts`, seen to fail first then passing |
| 2 | Inputs with wrong lengths, non-ISBN letters or bad check digits are rejected. | 1 | Vitest unit tests in `src/lib/isbn.test.ts`, seen to fail first then passing |

## The estimate

0.25 dev-days: unchanged. A small pure-logic task split ahead of BOK-1 for story M3 (1 dev-day).

## Documents

**With this design:** the Design row in BOK-3's header, and a log row in BOK-3 and in the sprint's README.

**At the close:** [the architecture](../ARCHITECTURE.md)'s seams, if BOK's helper interface changes.

## Watch for

- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.
- Check digit `X` is valid only in the tenth position of an ISBN-10, never inside an ISBN-13 or earlier positions.

## Change log

| Date | Change |
|---|---|
| 2026-11-29 | Written by the design task step. |
