# OPS-4 · A release in steps, with a canary

Parent: [sprint 3](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | phase 1 |
| Depends on | OPS-3 |
| Takes | — |

## Goal

A release reaches a small share of visits first, and all of them only while the error count stays flat (D12).

## Scope

**In**
- A canary deployment that takes a share of production's visits.
- The rule that widens it or rolls it back, from OPS-3's error count.
- The runbook's release in three steps: staging, the canary, production.

**Out**
- A choice of who gets the canary: every visit has the same chance.

## Acceptance criteria

- [x] A release whose error count rises on the canary is rolled back before it reaches every visit.
- [x] The runbook gives the three steps and the numbers that decide.

## Questions for the brainstorm

1. **How large is the canary, and for how long?** Proposed: a tenth of the visits for an hour, since Shelf's traffic is small.

## Documents to check on close

- [The runbook](../../RUNBOOK.md): the release and the rollback.

## Log

| Date | Event |
|---|---|
| 2026-12-01 | Written by the new sprint step. |
| 2026-12-09 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
