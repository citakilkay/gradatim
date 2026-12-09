# BOK-4 · The ISBN field: design

*The design of task [BOK-4](../sprints/sprint-1/BOK-4-the-isbn-field.md), for M3. Written by the design task step on 2026-12-08.*

## The idea

- Today the home page shows the app's name alone; after this task, it has an ISBN field, and typing `0-306-40615-2` shows `978-030640615-7`, while `12345` shows "Not an ISBN" (decision 1).
- `formatIsbn13` in `src/lib/isbn.ts`, beside BOK-3's `normaliseIsbn`, writes a valid input's ISBN-13 with a hyphen after its `978` or `979` prefix and before its check digit, and gives null for anything else (decision 1).
- An empty field shows nothing, so the page doesn't open on an error (chosen for the user).
- A formatted ISBN is logic with edge cases, so under Shelf's `light` testing bar (D16) step 1 is built test first with Vitest; the field is UI, shown in a browser with no new test (chosen for the user).

## The user's decisions

1. **The ISBN-13 with two hyphens, after its prefix and before its check digit.** *Over:* hyphens between the ISBN's groups, which need the ranges of every registration group, a table that changes.

## Steps

### 1. The ISBN-13 for the field

- Add `formatIsbn13` to `src/lib/isbn.ts`, which reuses BOK-3's `normaliseIsbn` to refuse an input that isn't an ISBN.
- Add its cases to `src/lib/isbn.test.ts`: an ISBN-13, an ISBN-10 with hyphens, and inputs that aren't an ISBN.

**Done when:** the new cases in `src/lib/isbn.test.ts` are seen to fail first, then `npm test` passes.

### 2. The field on the home page

- Add an ISBN field under the heading in `src/routes/+page.svelte`, which shows `formatIsbn13`'s result as the reader types, "Not an ISBN" where it gives null, and nothing while the field is empty.

**Done when:** a browser look at `npm run preview` shows `978-030640615-7` for `0-306-40615-2` and "Not an ISBN" for `12345`, and `npm test`, `npm run check` and `npm run build` pass.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | A valid ISBN-10 or ISBN-13, typed with or without hyphens and spaces, shows as its ISBN-13 with a hyphen after its prefix and before its check digit, such as `978-030640615-7`. | 1, 2 | Vitest cases in `src/lib/isbn.test.ts`, seen to fail first then passing, and a browser look at the field |
| 2 | An input that isn't an ISBN shows "Not an ISBN". | 1, 2 | Vitest cases in `src/lib/isbn.test.ts`, seen to fail first then passing, and a browser look at the field |

## The estimate

0.25 dev-days: unchanged. A small task on BOK-3's module, for story M3.

## Documents

**With this design:** the Design row and a log row in BOK-4's file.

**At the close:** [the architecture](../ARCHITECTURE.md)'s seams, if `formatIsbn13` becomes one that other modules use.

## Watch for

- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.
- The page's test finds the heading by its name, so the field goes under the heading and leaves it as it is.

## Change log

| Date | Change |
|---|---|
| 2026-12-08 | Written by the design task step. |
