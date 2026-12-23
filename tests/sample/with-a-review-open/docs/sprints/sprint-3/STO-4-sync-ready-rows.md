# STO-4 · The store's rows checked against the shape sync needs

Parent: [sprint 3](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | phase 1 |
| Depends on | STO-3 |
| Takes | — |

## Goal

Every row the store writes carries what phase 1's sync will need, so that P1.3 changes no row a reader already has (D9, D11, D13).

## Scope

**In**
- An id that no two devices can both make, a changed-at time and a deleted mark on every row, checked at each write.
- A migration that fills them in for rows written before.
- Tests that write, change and delete rows on two stores and compare them.

**Out**
- The server, the sign-in and the sync itself: P1.2 and P1.3.

## Acceptance criteria

- [x] No write leaves a row without its id, its changed-at time or its deleted mark.
- [x] Rows written by 0.2.0 gain them in a migration, with nothing lost.

## Questions for the brainstorm

1. **Which id?** Proposed: a UUID made on the device, since a counter would clash across devices.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md)'s Data: the row fields.

## Log

| Date | Event |
|---|---|
| 2026-12-01 | Written by the new sprint step. |
| 2026-12-14 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
