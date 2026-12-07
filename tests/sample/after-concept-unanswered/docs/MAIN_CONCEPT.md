# Shelf · The main concept

*The concept step's main concept, written on 2026-12-04. It rests on D1, D2, D3, D4, D5, D6, D7, D8 and D9 ([the decisions](decisions/README.md)).*

## The idea

Shelf, a small web app where a reader keeps track of their books. A reader adds a book by its ISBN, and Shelf fills in the title, the author and the cover from a public book API. Books sit on shelves the reader names, such as Reading, To read and Finished. The shelves work offline, and catch up when the reader is back online. A reader can see how many books they finished this year.

## What Shelf is

Shelf is for a reader who wants one place for their books, on every device they own and with or without a connection. They type an ISBN, and Shelf fills in the rest. They sort their books onto shelves they name, and see how many they finished this year. It stays small: one reader, their books, their shelves.

- **Lookup from Open Library:** the title, the author and the cover come from Open Library's ISBN API, with the author's name from its Authors API. No other API sits behind it (D1, D2).
- **Adding a book never blocks:** the book is saved as soon as the reader types the ISBN. The lookup fills it in later if the device is offline or Open Library is down, and the reader types the title and author where Open Library has no record (D4).
- **Shelves the reader names:** a reader starts with Reading, To read and Finished, can rename them and add their own, and each book sits on exactly one shelf (D5).
- **Covers offline:** covers are stored on the device, as long as Open Library agrees. If they say no, Shelf shows a placeholder offline (D6).
- **Finished this year:** moving a book to Finished records a date the reader can edit, and the count takes the books finished in the current calendar year (D5, D7).
- **An account, on every device:** the reader signs in, and their shelves sync whenever the device is online. When two devices change the same book, the later change wins (D3, D9).

## What Shelf is not

- Not a paid product: Shelf is free and non-commercial, which keeps it within Open Library's terms (D8).
- Not built on a second book API: there's no fallback to Google Books (D1).
- Not a place where one book sits on several shelves, and "finished" isn't a separate status (D5).
- No screen for resolving sync conflicts: the latest change wins (D9).

## The plan

[The MVP](MVP.md) holds the first usable version, [the roadmap](ROADMAP.md) its milestones, and [phase 1](PHASE-1.md) and [phase 2](PHASE-2.md) what come after it. The overview, `docs/artifacts/01-overview.html`, shows them on one page.

## Change log

| Date | Change |
|---|---|
| 2026-12-04 | Written by the concept step, with the idea moved in from `AGENTS.md` |
