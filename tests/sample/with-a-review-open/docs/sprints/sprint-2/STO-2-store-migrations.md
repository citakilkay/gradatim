# STO-2 · The store's versioned migrations, with a way back

Parent: [sprint 2](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | the MVP |
| Depends on | — |
| Takes | — |

## Goal

A new version of Shelf changes the device store's schema without losing a reader's books, and a rolled-back release still opens the store (D13).

## Scope

**In**
- Each schema change as a numbered migration, run once, in order.
- A release that is rolled back opens a store of a newer version without writing to it.
- Tests that migrate a store with books from each earlier version.

**Out**
- Backup and restore of the store: STO-3.

## Acceptance criteria

- [x] A store of each earlier version opens after the migrations, with every book and shelf.
- [x] An older build opens a newer store read-only, and says so.

## Questions for the brainstorm

1. **What does an older build do with a newer store?** Proposed: open it read-only and say that an update is needed, since a write could lose fields it doesn't know.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md)'s Data: the migrations.

## Log

| Date | Event |
|---|---|
| 2026-11-16 | Written by the new sprint step. |
| 2026-11-26 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
