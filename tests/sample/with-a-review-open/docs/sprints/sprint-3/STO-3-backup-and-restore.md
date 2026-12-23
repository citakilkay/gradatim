# STO-3 · Backup and restore of the device store

Parent: [sprint 3](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | phase 1 |
| Depends on | STO-2 |
| Takes | — |

## Goal

A reader saves every shelf and book to one file, and gets them back from it on any device, before any account exists (D13).

## Scope

**In**
- An export of the whole store to one file, with its schema version.
- An import that migrates an older file, and asks before it replaces what the device holds.
- Tests that export, wipe and import a store with books on every shelf.

**Out**
- Syncing across devices: P1.3.

## Acceptance criteria

- [x] A store exported, wiped and imported holds every shelf and book as before.
- [x] A file from an earlier schema version imports after its migrations.
- [x] An import asks before it replaces a store that holds books.

## Questions for the brainstorm

1. **Replace or merge on import?** Proposed: replace, after a question, since a merge needs the rules that P1.3 will bring.

## Documents to check on close

- [The architecture](../../ARCHITECTURE.md)'s Data: the export's format.

## Log

| Date | Event |
|---|---|
| 2026-12-01 | Written by the new sprint step. |
| 2026-12-05 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
