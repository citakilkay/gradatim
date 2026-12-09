# BOK-4 · The ISBN field

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `in-progress` |
| Story | M3 |
| Depends on | BOK-3 |
| Takes | — |
| Design | [the design](../../plans/BOK-4-the-isbn-field-design.md) |

## Goal

The home page has an ISBN field that shows, as the reader types, the ISBN-13 their input stands for, or that it isn't an ISBN, so a slip shows before a book is added (M3).

## Scope

**In**
- `formatIsbn13` in `src/lib/isbn.ts`: the ISBN-13 of a valid ISBN-10 or ISBN-13, with a hyphen after its prefix and before its check digit; null for an input that isn't an ISBN.
- The field on the home page, `src/routes/+page.svelte`, which shows it as the reader types.

**Out**
- Saving the book on a shelf: BOK-1.

## Acceptance criteria

- [ ] A valid ISBN-10 or ISBN-13, typed with or without hyphens and spaces, shows as its ISBN-13 with a hyphen after its prefix and before its check digit, such as `978-030640615-7`.
- [ ] An input that isn't an ISBN shows "Not an ISBN".

## Questions for the brainstorm

None: the design settles it.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): BOK's seams, if the field's helper becomes one that other modules use.

## Log

| Date | Event |
|---|---|
| 2026-12-08 | Written by the new sprint step, through "add a task": the ISBN field on the home page, ahead of BOK-1, 0.25 dev-days. |
| 2026-12-08 | Designed by the design task step: [the design](../../plans/BOK-4-the-isbn-field-design.md). Two steps: `formatIsbn13` test first under the light bar, and the field shown in a browser; days unchanged. |
| 2026-12-08 | Build started by the build task step, on branch `bok-4-the-isbn-field`. |
| 2026-12-08 | Step 1: `formatIsbn13` in `src/lib/isbn.ts`, shown by its cases in `src/lib/isbn.test.ts`, which failed first and then passed with `npm test`. |
| 2026-12-08 | Step 2: the ISBN field on the home page, in `src/routes/+page.svelte`, which shows `formatIsbn13`'s result as the reader types; `npm test` passes. The browser look is next. |
