# SHF-4 · Move a book between shelves

Parent: [sprint 3](README.md)

| | |
|---|---|
| Status | `to-do` |
| Story | M7 |
| Depends on | — |
| Takes | — |
| Design | [the design](../../plans/SHF-4-move-a-book-design.md) |

## Goal

A reader moves a book to another of their shelves, and a book moved onto the Finished shelf keeps the date it was finished (M7).

## Scope

**In**
- `src/lib/store/db.ts` and `src/lib/books.ts`: a book's place on its shelf, kept for the books already on a device, and the move itself, with the finished date set and cleared.
- The home page: a control on each book that moves it to another shelf.

**Out**
- Removing a book from the page, and editing the finished date: SHF-2's work, for M7's other half and M8.

## Acceptance criteria

- [ ] A book moved to another shelf shows there, last, and no longer on the shelf it left.
- [ ] A book moved onto the Finished shelf has the date it was finished, and a book moved off it has none.
- [ ] The books already on a device keep their order on each shelf after the update, and nothing else about them changes.

## Questions for the brainstorm

1. **Where does a moved book go on its new shelf?** Proposed: last, so that each shelf keeps the order its reader made.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): the device store's schema and its versions, and BOK's seams.

## Log

| Date | Event |
|---|---|
| 2026-11-13 | Written by the new sprint step. |
| 2026-11-13 | Designed by the design task step: [the design](../../plans/SHF-4-move-a-book-design.md). A moved book goes last on its new shelf; criterion 3 added; days unchanged. |
