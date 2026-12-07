# SHF-4 · Move a book between shelves: design

*The design of task [SHF-4](../sprints/sprint-3/SHF-4-move-a-book.md), for M7. Written by the design task step on 2026-11-13.*

## The idea

- A reader moves a book to another shelf from the home page. The move is one function of the books module, which the page calls.
- A moved book goes last on its new shelf, so each shelf keeps the order its reader made. Each book therefore has a place on its shelf, its `position` (decision 1).
- The books already on a device get their place when the store moves to version 2: on each shelf, in the order they were added. The upgrade is no change of the reader's, so it changes nothing else in a row, and `updatedAt` stays as it was: sync compares it (D9, D11) (chosen for the user).
- A move onto the marked Finished shelf records the moment in `finishedAt`, and a move off it clears it (D7). The mark decides, not the shelf's name (D5).

## The user's decisions

1. **A moved book goes last on its new shelf.** *Over:* keeping every shelf in the order its books were added, which puts a moved book in the middle of a shelf.

## Steps

### 1. A book's place on its shelf, kept across the upgrade, and the move

- `src/lib/store/db.ts`: `Book` gains `position: number`, its place on its shelf, from 0. Version 2 of the schema adds the index `[shelfId+position]` to `books`, and leaves version 1 as it is. Its upgrade gives each book its place: on each shelf, the books in the order of `addedAt`, and of `id` where two were added at the same moment, numbered from 0, the removed books counted like the rest. It changes no other field of a row: `updatedAt` stays as it was.
- `src/lib/books.ts`, `addBook`: a new book takes the place after the last on its shelf: one more than the highest `position` there, the removed books counted, and 0 on a shelf with no book.
- `src/lib/books.ts`, `listBooks(shelfId)`: a shelf's books in the order of `position`, without the removed ones.
- `src/lib/books.ts`, `moveBook(id: string, shelfId: string): Promise<MoveBookResult>`, where `MoveBookResult` is `{ ok: true; book: Book } | { ok: false; reason: 'no-book' | 'no-shelf' }`, both exported. In one transaction:
  - `no-book` where no book has that id, or the book is removed; `no-shelf` where no shelf has that id, or the shelf is deleted. Nothing is written.
  - A move to the shelf the book is already on writes nothing, and gives the book as it is.
  - Any other move sets the book's `shelfId`, the place after the last on the new shelf, as `addBook` counts it, and `finishedAt`: this moment, by the store's `now()`, where the new shelf is the marked Finished shelf, and null where it isn't. The change is stamped through the store's `change`. It gives the book as it is stored after the move.
- Vitest unit tests, written first: in `src/lib/store/db.test.ts`, the upgrade of a version 1 database that holds books on two shelves; in `src/lib/books.test.ts`, the place of an added book, the list's order, and each rule of `moveBook`.

**Done when:** the new tests are seen to fail first, then `npm test`, `npm run check` and `npm run build` pass.

### 2. The move on the home page

- Each book on the home page gets a "Move to" control that lists the reader's other shelves, and calls `moveBook`. The home page reads each shelf's books through `listBooks`, so that they show in their places.

**Done when:** `npm run check` and `npm run build` pass, and a look in the browser shows a book moved onto another shelf, last, and onto Finished with its date kept.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | A book moved to another shelf shows there, last, and no longer on the shelf it left. | 1, 2 | Vitest unit tests in `src/lib/books.test.ts`, seen to fail first then passing, and a look in the browser |
| 2 | A book moved onto the Finished shelf has the date it was finished, and a book moved off it has none. | 1 | Vitest unit tests in `src/lib/books.test.ts`, seen to fail first then passing |
| 3 | The books already on a device keep their order on each shelf after the update, and nothing else about them changes. | 1 | A Vitest unit test in `src/lib/store/db.test.ts` that upgrades a version 1 database, seen to fail first then passing |

## The estimate

1 dev-day: unchanged. Step 1 holds most of it, since it keeps data.

## Documents

**With this design:** the Design row in SHF-4's header, criterion 3 added to its criteria as new, and a log row in SHF-4 and in the sprint's README.

**At the close:** [the architecture](../ARCHITECTURE.md)'s device store, for the schema's version 2 and the books' place.

## Watch for

- A database opens under any name, `new ShelfDatabase(name)`, as the store's own test does: keep the constructor's parameter, so that a test can upgrade a version 1 database of its own.
- An upgrade runs once, on a device's own rows, with no reader's change behind it: it must not stamp them.
- Kit 3 imports `src/lib` through `#lib/*` with explicit `.ts` extensions in `package.json`, never `$lib`.

## Change log

| Date | Change |
|---|---|
| 2026-11-13 | Written by the design task step. |
