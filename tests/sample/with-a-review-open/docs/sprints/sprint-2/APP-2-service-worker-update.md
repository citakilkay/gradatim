# APP-2 · Service worker serves the new shell offline after an update

Parent: [sprint 2](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | M1 |
| Depends on | — |
| Takes | — |

## Goal

After an update, a reader who opens Shelf with the network off gets the new shell, not the old files and then none (M1). It is the fix for release 0.1.0, rolled back on 2026-11-15.

## Scope

**In**
- The service worker's update: the new files are cached before the old cache goes.
- A browser test that visits twice, updates, goes offline, and loads the shell.

**Out**
- A staging project to try a release on: OPS-2.

## Acceptance criteria

- [x] With the network off, the shell loads after the second visit and after an update: a Playwright test.
- [x] The old cache is deleted only once the new one is whole.

## Questions for the brainstorm

1. **When does the old cache go?** Proposed: on the new worker's activation, once every file of the new shell is cached.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): the release check's offline step.

## Log

| Date | Event |
|---|---|
| 2026-11-16 | Written by the new sprint step. |
| 2026-11-18 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
