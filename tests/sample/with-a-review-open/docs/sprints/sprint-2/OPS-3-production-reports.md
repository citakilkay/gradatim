# OPS-3 · Error reports and uptime checks in production

Parent: [sprint 2](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | the MVP |
| Depends on | OPS-2 |
| Takes | — |

## Goal

A fault in production shows within minutes, without a reader having to report it: errors in the app are counted, and the address is checked from outside (D12).

## Scope

**In**
- A count of the app's uncaught errors by version, with no book data and nothing that names a reader.
- An uptime check of the production address, and of the shell loading.
- The runbook's part on reading both after a release.

**Out**
- Alerts to a phone: left until Shelf has more than one maintainer.

## Acceptance criteria

- [x] An error thrown in staging shows in the count, by version, within five minutes.
- [x] The uptime check fails when production serves the holding page.
- [x] No report holds a book's title, an ISBN or anything of the reader's.

## Questions for the brainstorm

1. **What may a report hold?** Proposed: the version, the route and the error's name alone, since D3 keeps a reader's books private.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): after a release.

## Log

| Date | Event |
|---|---|
| 2026-11-16 | Written by the new sprint step. |
| 2026-11-30 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
