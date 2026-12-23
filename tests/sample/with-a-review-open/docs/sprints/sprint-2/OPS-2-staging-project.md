# OPS-2 · A staging project, checked before each release

Parent: [sprint 2](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | the MVP |
| Depends on | APP-2 |
| Takes | — |

## Goal

A release goes to a staging project on Cloudflare Pages first, where the release check runs, and to production only once it passes (D12).

## Scope

**In**
- A second Pages project, built from `main`, with its own address.
- The release check, run at the staging address, with the offline steps that release 0.1.0 failed.
- The runbook's release in two steps: staging, then production.

**Out**
- Error reports from production: OPS-3.
- A release in steps, with a canary: a later sprint.

## Acceptance criteria

- [x] A push to `main` deploys to staging, and production stays as it was.
- [x] The release check passes at the staging address before production is deployed.
- [x] The runbook names both projects and the order.

## Questions for the brainstorm

1. **One Pages project with two branches, or two projects?** Proposed: two projects, so that staging's settings can differ and a rollback of one never touches the other.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): the release and the rollback.
- [The commands](../../agents/commands.md): the deploy to staging.

## Log

| Date | Event |
|---|---|
| 2026-11-16 | Written by the new sprint step. |
| 2026-11-23 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
