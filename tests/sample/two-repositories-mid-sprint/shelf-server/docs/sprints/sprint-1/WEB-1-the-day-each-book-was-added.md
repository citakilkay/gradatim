# WEB-1 · The day each book was added

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `to-do` |
| Story | M2 |
| Depends on | — |
| Takes | — |
| Design | [the design](../../plans/WEB-1-the-day-each-book-was-added-design.md) |

## Goal

Each book that the server lists at `/books` carries the day it was added, and the phone page shows that day below the book's shelf (M2).

## Scope

**In**
- In `shelf-server`: a book is made by `newBook(title, today)` in `src/books.js`, with the day it was added, `addedOn`, as `YYYY-MM-DD`, and `/books` lists it.
- In `shelf-web`: `src/list.js` shows the day below the shelf, where a book has one.

**Out**
- The day on the server's own page: a later task, once the page is split out as the architecture's WEB module says.
- Saving the books: M1.

## Acceptance criteria

- [ ] A book added on a day lists that day as `addedOn`, in `YYYY-MM-DD`, at `/books`.
- [ ] The phone page shows a book's day below its shelf, and a book with no day as before.

## Questions for the brainstorm

1. **Whose clock gives the day?** Proposed: the server's, passed in as today's date, as the architecture's seams say.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): the data's shape, which gains `addedOn`.

## Log

| Date | Event |
|---|---|
| 2026-12-06 | Written by the new sprint step: the day each book was added, 0.5 dev-days. |
| 2026-12-06 | Designed by the design task step: [the design](../../plans/WEB-1-the-day-each-book-was-added-design.md). Two steps, one in each repository; days unchanged. |
