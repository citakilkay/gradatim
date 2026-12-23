# OPS-5 · Load tests and a performance budget

Parent: [sprint 4](README.md)

| | |
|---|---|
| Status | `completed` |
| Story | phase 1 |
| Depends on | OPS-4 |
| Takes | — |

## Goal

Shelf's first load stays fast as it grows: a budget for the shell's size and its time to load, held by the gate, and a load test of the hosting (D12).

## Scope

**In**
- A budget for the shell's bytes and its time to first use on a mid-range phone, checked in the gate.
- A load test against staging, at ten times today's visits.
- The fixes the first run called for: the fonts and the lookup client load late.

**Out**
- The server that phase 1 brings: its own load test comes with P1.2.

## Acceptance criteria

- [x] The gate fails a build whose shell is over the budget.
- [x] Staging holds ten times today's visits with no error and the same time to load.
- [x] The shell is under the budget on a mid-range phone.

## Questions for the brainstorm

1. **What is the budget?** Proposed: 150 KB for the shell and two seconds to first use on a mid-range phone, on a slow connection.

## Documents to check on close

- [The commands](../../agents/commands.md): the budget's check in the gate.
- [The runbook](../../RUNBOOK.md): the load test before a large release.

## Log

| Date | Event |
|---|---|
| 2026-12-15 | Written by the new sprint step. |
| 2026-12-20 | Closed by the close task step: `completed`, every criterion shown. Review: no finding. Documents: none. |
