# Shelf · The releases

*One entry for each release, newest last, and a dated note under one that is rolled back. Written by the release step.*

## 0.1.0 · 2026-11-15

- **Holds:** OPS-1, STO-1, APP-1, SHF-1, BOK-1, LKP-1, BOK-2 and SHF-2, from [sprint 1](sprints/sprint-1/README.md).
- **Commit:** `3e8c1f4` on `main`.
- **How:** the step ran `npm run deploy` to the production project on Cloudflare Pages, as [the runbook](RUNBOOK.md) says.
- **The check:** the site opened at the production address; a second visit with the network off didn't load the shell; adding a book by hand and moving it to another shelf weren't reached.
- **Result:** failed: after the second visit, the shell didn't load with the network off.

> **Rolled back, 2026-11-15.** The fault is in APP-1's service worker, which served the old files after the second visit, and then none. Production went back to the holding page, as the runbook's rollback says, and the holding page opened. The fix opens the next sprint.

## 0.2.0 · 2026-11-30

- **Holds:** OPS-1, STO-1, APP-1, SHF-1, BOK-1, LKP-1, BOK-2 and SHF-2, from [sprint 1](sprints/sprint-1/README.md), which 0.1.0 held; APP-2, OPS-2, STO-2 and OPS-3, from [sprint 2](sprints/sprint-2/README.md).
- **Commit:** `a41d7e9` on `main`.
- **How:** the step deployed to the staging project, ran the check there, then ran `npm run deploy` to the production project on Cloudflare Pages, as [the runbook](RUNBOOK.md) says.
- **The check:** at the production address, the site opened; a second visit with the network off loaded the shell, and so did one after an update; a book added by hand moved to another shelf; the error count stayed at zero for an hour.
- **Result:** shipped.

## 0.3.0 · 2026-12-14

- **Holds:** STO-3, OPS-4 and STO-4, from [sprint 3](sprints/sprint-3/README.md).
- **Commit:** `7c02b5d` on `main`.
- **How:** the step deployed to staging, then to the canary, then to production, as [the runbook](RUNBOOK.md) says.
- **The check:** at the production address, the site opened and loaded offline; a backup made before the release restored after it; the canary's error count stayed flat for an hour before production took the release.
- **Result:** shipped.

## 0.4.0 · 2026-12-20

- **Holds:** OPS-5, from [sprint 4](sprints/sprint-4/README.md).
- **Commit:** `e95f3a2` on `main`.
- **How:** the step deployed to staging, then to the canary, then to production, as [the runbook](RUNBOOK.md) says.
- **The check:** at the production address, the site opened and loaded offline; the shell was under its budget; the canary's error count stayed flat for an hour before production took the release.
- **Result:** shipped.
