# WEB-1 · The day each book was added: design

*The design of task [WEB-1](../sprints/sprint-1/WEB-1-the-day-each-book-was-added.md), for M2. Written by the design task step on 2026-12-06.*

## The idea

- The server gives each new book the day it was added, `addedOn`, as `YYYY-MM-DD`, from today's date passed in, so a test needs no clock (the architecture's seams).
- `/books` lists the day with each book, and the phone page in `shelf-web` shows it below the book's shelf.
- A book with no day, from a server not yet built with this change, shows as before (chosen for the user).
- Each step is a pure function with a `node --test` test, written first, in its own repository.

## The user's decisions

None: the task's one question had a clear answer in the architecture, which passes today's date in.

## Steps

### 1. The day a book was added, in `shelf-server`

- Add `src/books.js`, which exports `newBook(title, today)`, returning `{ title, shelf: 'To read', addedOn: today }`.
- `src/shelf.js` makes each book with `newBook`, passing today's date as `YYYY-MM-DD`, so `/books` lists `addedOn`.
- Add `src/books.test.js`: a book made on a day holds that day and the shelf "To read".

**Done when:** `node --test` in `shelf-server` is seen to fail first, then passes.

### 2. The day on the phone page, in `shelf-web`

- `listItems` in `src/list.js` shows "added" and the day below the shelf, where a book has `addedOn`, and nothing more where it hasn't.
- Add a test to `src/list.test.js` for a book with a day; the tests of a book without one stay as they are.

**Done when:** `node --test` in `shelf-web` is seen to fail first, then passes.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | A book added on a day lists that day as `addedOn`, in `YYYY-MM-DD`, at `/books`. | 1 | `src/books.test.js` in `shelf-server`, seen to fail first, then passing with `node --test` |
| 2 | The phone page shows a book's day below its shelf, and a book with no day as before. | 2 | `src/list.test.js` in `shelf-web`, seen to fail first, then passing with `node --test` |

## The estimate

0.5 dev-days: unchanged. Two small functions with their tests, one in each repository.

## Documents

**With this design:** the Design row in WEB-1's header, and a log row in WEB-1 and in the sprint's README.

**At the close:** [the architecture](../ARCHITECTURE.md)'s data, which gains `addedOn`.

## Watch for

- The work lands in two repositories: `shelf-server` for step 1 and the documents, `shelf-web` for step 2.
- The day is the server's local date, as `finishedOn` is in the architecture's data.

## Change log

| Date | Change |
|---|---|
| 2026-12-06 | Written by the design task step. |
