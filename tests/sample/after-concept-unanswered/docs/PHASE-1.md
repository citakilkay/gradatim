# Shelf · Phase 1

*The concept step's phase 1, written on 2026-12-04. It rests on D3, D7 and D9 ([the decisions](decisions/README.md)).*

It brings the yearly count and the reader's shelves to every device. It starts once the MVP is done, and ends when a reader signs in on a second device, sees the same shelves there, and sees how many books they finished this year.

### P1.1 · Books finished this year

Status: `planned` · Estimate: 0.5 dev-days · Depends on: M8 · Decisions: D7

A reader sees how many books they finished this calendar year, counted by each book's finished date. Done when the count changes as a book's finished date is moved into or out of this year.

### P1.2 · Sign in to an account

Status: `planned` · Estimate: 2.5 dev-days · Depends on: — · Decisions: D3

A reader signs in to an account, so their shelves are theirs and not just the browser's. Done when a reader signs in, signs out, and signs in again on another browser.

### P1.3 · Sync shelves across devices

Status: `planned` · Estimate: 4 dev-days · Depends on: M7, M8, P1.2 · Decisions: D3, D9

The shelves stay on each device, and sync with the server whenever the device is online; when two devices change the same book, the later change wins. Done when a book moved offline on one device shows on its new shelf on another, after both are back online.

## Change log

| Date | Change |
|---|---|
| 2026-12-04 | Written by the concept step: P1.1 to P1.3, with the yearly count moved out of the MVP at the user's word |
