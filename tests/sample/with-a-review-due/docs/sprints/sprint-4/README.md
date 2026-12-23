# Sprint 4

Parent: [the architecture](../../ARCHITECTURE.md)

| | |
|---|---|
| Status | `closed 2026-12-20` |
| Opened | 2026-12-15 |
| Goal | Shelf holds up when many readers open it at once, before phase 1 brings accounts. |
| Capacity | 8 of about 10 to 15 dev-days |

## Scope

The sprint holds one setup task for phase 1, in hosting and release (`OPS`). It holds 8 dev-days, 2 under the band of 10 to 15: the load tests had to pass before the account's server is chosen, and nothing else was ready to join them.

- OPS-5 is a setup task, since its module names no story. It is larger than a story would be: the tests, the budget and the fixes they called for belong in one piece of work.

## Board

| Task | Title | Story | Depends on | Days | Status |
|---|---|---|---|---|---|
| [OPS-5](OPS-5-load-tests-and-budget.md) | Load tests and a performance budget | phase 1 | OPS-4 | 8 | `completed` |

## Log

| Date | Event |
|---|---|
| 2026-12-15 | Opened by the new sprint step: OPS-5, 8 dev-days |
| 2026-12-20 | Closed by the close sprint step: OPS-5 `completed`. Delivered: no story, since it is a setup task. Check: the gate passed on the sprint's final state, and the load test held its budget on staging. Taught: nothing new. |
