# BOK-4 · ISBN-10 from ISBN-13

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `in-progress` |
| Story | M3 |
| Depends on | BOK-3 |
| Takes | — |
| Design | [the design](../../plans/BOK-4-isbn-10-from-isbn-13-design.md) |

## Goal

A pure function gives the ISBN-10 of a `978` ISBN-13 that BOK-3 normalised, so that a lookup can try an older edition's number (M3).

## Scope

**In**
- `isbn10Of` in `src/lib/isbn.ts`: the ISBN-10 of a valid `978` ISBN-13, with its mod-11 check digit, `X` for 10; null for a `979` ISBN-13 or an invalid input.

**Out**
- The lookup that tries it: LKP-1.

## Acceptance criteria

- [ ] A valid `978` ISBN-13 gives its ISBN-10, an `X` check digit included.
- [ ] A `979` ISBN-13 or an invalid input gives null.

## Questions for the brainstorm

None: the design settles it.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): BOK's seams, if the lookup's input changes.

## Log

| Date | Event |
|---|---|
| 2026-12-07 | Written by the design task step, through "add a task": new work, an older edition's ISBN-10 for a lookup, 0.25 dev-days. |
| 2026-12-07 | Designed by the design task step: [the design](../../plans/BOK-4-isbn-10-from-isbn-13-design.md). One part; test first under the light bar; days unchanged. |
| 2026-12-07 | Build started by the build task step, on branch `bok-4-isbn-10-from-isbn-13`, made from BOK-3's branch, since BOK-3's pull request waits for its review. |
| 2026-12-07 | Step 1: `isbn10Of` in `src/lib/isbn.ts` gives a `978` ISBN-13's ISBN-10, shown by its cases in `src/lib/isbn.test.ts`, which failed first and then passed with `npm test`. |
| 2026-12-07 | Built by the build task step, on branch `bok-4-isbn-10-from-isbn-13`. The close is next. |
