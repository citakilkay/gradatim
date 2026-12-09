# SHF-3 · Deleting a shelf with books

Parent: [sprint 1](README.md)

| | |
|---|---|
| Status | `to-do` |
| Story | M2 |
| Depends on | SHF-1 |
| Takes | — |

## Goal

A reader who deletes a shelf that holds books picks the shelf they move to, so that no book goes with it (M2).

## Scope

**In**
- Deleting a shelf that holds books: the reader picks another shelf, and its books move there before it goes.

**Out**
- Moving one book between shelves: SHF-2.

## Acceptance criteria

- [ ] Deleting a shelf that holds books asks for the shelf they move to, and each of its books shows there afterwards.

## Questions for the brainstorm

1. **Can a shelf with books be deleted with its books?** M2 leaves it open. Proposed: no; its books always move first.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md): the data, if deleting a shelf changes a book's row.

## Log

| Date | Event |
|---|---|
| 2026-12-08 | Written by the new sprint step, through "add a task": the books of a shelf the reader deletes, 0.25 dev-days. |
