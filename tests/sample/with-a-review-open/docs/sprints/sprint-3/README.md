# Sprint 3

Parent: [the architecture](../../ARCHITECTURE.md)

| | |
|---|---|
| Status | `closed 2026-12-14` |
| Opened | 2026-12-01 |
| Goal | A reader's books survive a lost device or a bad release: the store can be backed up and restored, and a release goes out in steps. |
| Capacity | 17 of about 10 to 15 dev-days |

## Scope

The sprint prepares phase 1, across two modules: the device store (`STO`) and hosting and release (`OPS`). The account and the sync of phase 1 move a reader's books off one device for the first time, so the store gets its backup and its rows are checked first. It holds 17 dev-days, 2 over the band of 10 to 15, since the three tasks belong together and none splits well.

- STO-3, OPS-4 and STO-4 are setup tasks for phase 1, since their modules name no story.

## Board

| Task | Title | Story | Depends on | Days | Status |
|---|---|---|---|---|---|
| [STO-3](STO-3-backup-and-restore.md) | Backup and restore of the device store | phase 1 | STO-2 | 6 | `completed` |
| [OPS-4](OPS-4-release-in-steps.md) | A release in steps, with a canary | phase 1 | OPS-3 | 5.5 | `completed` |
| [STO-4](STO-4-sync-ready-rows.md) | The store's rows checked against the shape sync needs | phase 1 | STO-3 | 5.5 | `completed` |

## Log

| Date | Event |
|---|---|
| 2026-12-01 | Opened by the new sprint step: STO-3, OPS-4, STO-4, 17 dev-days |
| 2026-12-14 | Closed by the close sprint step: STO-3, OPS-4, STO-4 `completed`. Delivered: no story, since the three are setup tasks. Check: the gate passed on the sprint's final state, and a backup made on staging restored on a second device. Taught: nothing new. |
