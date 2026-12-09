# BOK-3 · ISBN check and normalisation

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `to-do` |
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

- [ ] Valid ISBN-10 (including check digit `X`) and ISBN-13 inputs with or without hyphens and spaces are accepted, and ISBN-10 inputs are normalised to 13-digit ISBN-13.
- [ ] Inputs with wrong lengths, letters other than an ISBN-10's last `X` or `x`, or bad check digits are rejected.

## Questions for the brainstorm

1. **Is an ISBN-10 stored as typed or normalised to ISBN-13?** Proposed: normalised to 13-digit ISBN-13 with hyphens and spaces stripped.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): BOK's seams and testing notes, if the ISBN interface adds a shared seam.

## Log

| Date | Event |
|---|---|
| 2026-11-29 | Written by the new sprint step, through "add a task": pure ISBN check and normalisation ahead of BOK-1, 0.25 dev-days. |
| 2026-11-29 | Designed by the design task step: [the design](../../plans/BOK-3-isbn-check-and-normalisation-design.md). ISBN-10 normalised to ISBN-13; test first under the light bar; days unchanged. |
| 2026-12-07 | Criterion 2 reworded at the team's word, while BOK-3 is open: an ISBN-10's last `X`, in either case, is no letter to reject. |
