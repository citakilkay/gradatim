# BOK-3 · ISBN check and normalisation

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | M3 |
| Depends on | OPS-1 |
| Takes | — |
| Design | [the design](../../plans/BOK-3-isbn-check-and-normalisation-design.md) |

## Goal

A pure module validates and normalises ISBN-10 and ISBN-13 inputs before a book is saved or looked up, so invalid ISBNs are rejected and stored ISBNs share one 13-digit ISBN-13 form (M3).

## Scope

**In**
- `src/lib/isbn.ts`: strip hyphens and spaces, validate ISBN-10 (including check digit `X`) and ISBN-13 check digits, normalise valid ISBN-10 values to 13-digit ISBN-13, and reject wrong lengths, non-ISBN letters and bad check digits.

**Out**
- The add-book view and IndexedDB writes: BOK-1.

## Acceptance criteria

- [x] Valid ISBN-10 (including check digit `X`) and ISBN-13 inputs with or without hyphens and spaces are accepted, and ISBN-10 inputs are normalised to 13-digit ISBN-13. **Shown 2026-12-07:** `src/lib/isbn.test.ts` failed first with no module, then passed: hyphens, spaces, an ISBN-13 kept, and ISBN-10s with a digit and an `X` as their check normalised, by `npm test`.
- [x] Inputs with wrong lengths, non-ISBN letters or bad check digits are rejected. **Shown 2026-12-07:** the same test rejects seven inputs, among them an empty one, 14 digits, a letter and a wrong check digit in each form, by `npm test`.

## Questions for the brainstorm

1. **Is an ISBN-10 stored as typed or normalised to ISBN-13?** Proposed: normalised to 13-digit ISBN-13 with hyphens and spaces stripped.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): BOK's seams and testing notes, if the ISBN interface adds a shared seam.

## Log

| Date | Event |
|---|---|
| 2026-11-29 | Written by the new sprint step, through "add a task": pure ISBN check and normalisation ahead of BOK-1, 0.25 dev-days. |
| 2026-11-29 | Designed by the design task step: [the design](../../plans/BOK-3-isbn-check-and-normalisation-design.md). ISBN-10 normalised to ISBN-13; test first under the light bar; days unchanged. |
| 2026-12-07 | Build started by the build task step, on branch `bok-3-isbn-check-and-normalisation`. |
| 2026-12-07 | Step 1: `src/lib/isbn.ts` strips hyphens and spaces, checks ISBN-10 and ISBN-13 check digits and normalises ISBN-10 to ISBN-13, shown by `src/lib/isbn.test.ts`, which failed first and then passed with `npm test`. |
| 2026-12-07 | Built by the build task step, on branch `bok-3-isbn-check-and-normalisation`. The close is next. |
| 2026-12-07 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none changed; BOK-1 imports `normaliseIsbn` from `#lib/isbn`. |
