# Shelf · The MVP

*The concept step's MVP, written on 2026-12-04. It rests on D1, D2, D4, D5, D6, D7 and D8 ([the decisions](decisions/README.md)). A story keeps its id, also when it moves.*

The MVP is one reader's shelves on one device, offline, with no account. It shows whether adding a book by its ISBN and sorting it onto named shelves is worth using, before the work on accounts, sync and the yearly count.

**Done when** a reader adds a book by its ISBN, sees its title, author and cover filled in, sorts it onto a shelf they named, and does all of it offline too.

**Out, and why:**
- The count of books finished this year: [phase 1](PHASE-1.md), since the user moved it out of the MVP. M8 records the finished dates it will count.
- Signing in, and syncing shelves across devices: [phase 1](PHASE-1.md), since one device is enough to show whether the idea works, and sync is the plan's largest and riskiest story (D3, D9).
- The step's own proposals: [phase 2](PHASE-2.md), since none goes in the MVP.

### M1 · App shell and book store on the device

Status: `planned` · Estimate: 2 dev-days · Depends on: — · Decisions: D4, D5

A reader opens Shelf in a browser, and their books and shelves are kept on the device and survive a reload. Done when a book saved on the device is still there after the browser is closed and opened again.

### M2 · Add a book by its ISBN

Status: `planned` · Estimate: 1 dev-days · Depends on: M1 · Decisions: D4

A reader types an ISBN, and the book is saved at once, before any lookup, online or offline. Done when an ISBN typed offline shows as a book right away, and an invalid ISBN is refused with a message.

### M3 · Title and author from Open Library

Status: `planned` · Estimate: 1.5 dev-days · Depends on: M2 · Decisions: D1, D2, D8

Shelf looks the ISBN up in Open Library's ISBN API, and each author's name in its Authors API, and fills them into the saved book. Done when a book added online shows its title and author within a few seconds.

### M5 · Type the title and author by hand

Status: `planned` · Estimate: 0.5 dev-days · Depends on: M3 · Decisions: D4

Where Open Library has no record for the ISBN, the reader types the title and author. Done when an ISBN Open Library doesn't know asks for the title and author, and the book shows them.

### M4 · Retry the lookup when back online

Status: `planned` · Estimate: 1 dev-days · Depends on: M3 · Decisions: D4

A book added offline, or while Open Library is down, is filled in once the device is back online and Open Library answers. Done when a book added offline gets its title, author and cover after the device reconnects, with no step from the reader.

### M6 · Covers stored on the device

Status: `planned` · Estimate: 1.25 dev-days · Depends on: M3 · Decisions: D2, D6

Shelf fetches each book's cover by its cover ID and stores the image on the device, so covers show offline; with no cover, or if Open Library says no to storing them, it shows a placeholder. Done when a book's cover still shows with the device offline.

### M7 · Shelves the reader names

Status: `planned` · Estimate: 2 dev-days · Depends on: M1, M2 · Decisions: D5

A new reader starts with Reading, To read and Finished, can rename them, add their own and move a book between them; each book sits on exactly one shelf. Done when a reader renames a shelf, adds one, and moves a book onto it.

### M8 · A finished date for each finished book

Status: `planned` · Estimate: 1 dev-days · Depends on: M7 · Decisions: D5, D7

The Finished shelf is marked as such: moving a book onto it records today's date, the reader can edit it, and moving the book off it clears it. Done when a book moved to Finished shows a date the reader can change, and loses it when moved away.

### M9 · Works offline, and installs as an app

Status: `planned` · Estimate: 1.25 dev-days · Depends on: M1 · Decisions: none, from the idea

Shelf opens and works with no connection, and the reader can install it on their device's home screen. Done when Shelf, opened once online, opens and adds a book with the device in flight mode.

## Change log

| Date | Change |
|---|---|
| 2026-12-04 | Written by the concept step: M1 to M9 |
