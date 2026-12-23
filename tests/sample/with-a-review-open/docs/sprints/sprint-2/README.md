# Sprint 2

Parent: [the architecture](../../ARCHITECTURE.md)

| | |
|---|---|
| Status | `closed 2026-11-30` |
| Opened | 2026-11-16 |
| Goal | Shelf is back in production after the rollback, on hosting and a store that later releases can trust. |
| Capacity | 16.5 of about 10 to 15 dev-days |

## Scope

The sprint puts the fix for the rolled-back release first, then makes the hosting and the store safe to release on, across three modules: the app shell (`APP`), hosting and release (`OPS`) and the device store (`STO`). It holds 16.5 dev-days, 1.5 over the band of 10 to 15: the user wanted the staging project and the migrations in before any other release, so the sprint stretches.

- APP-2 is the fix for release 0.1.0, rolled back on 2026-11-15: after the second visit, with the network off, the service worker served the old files, and then none. It comes first.
- OPS-2, STO-2 and OPS-3 are setup tasks for the MVP, since their modules name no story. Each is larger than a story would be, since it sets up something whole: a staging project, the store's migrations, and what production reports.

## Board

| Task | Title | Story | Depends on | Days | Status |
|---|---|---|---|---|---|
| [APP-2](APP-2-service-worker-update.md) | Service worker serves the new shell offline after an update | M1 | — | 1 | `completed` |
| [OPS-2](OPS-2-staging-project.md) | A staging project, checked before each release | the MVP | APP-2 | 5 | `completed` |
| [STO-2](STO-2-store-migrations.md) | The store's versioned migrations, with a way back | the MVP | — | 5.5 | `completed` |
| [OPS-3](OPS-3-production-reports.md) | Error reports and uptime checks in production | the MVP | OPS-2 | 5 | `completed` |

## Log

| Date | Event |
|---|---|
| 2026-11-16 | Opened by the new sprint step: APP-2, OPS-2, STO-2, OPS-3, 16.5 dev-days |
| 2026-11-30 | Closed by the close sprint step: APP-2, OPS-2, STO-2, OPS-3 `completed`. Delivered: no story, since M1 was delivered in sprint 1 and the other three are setup tasks. Check: the gate passed on the sprint's final state, and the offline shell loaded after an update, on staging. Taught: a release goes to staging first. |
