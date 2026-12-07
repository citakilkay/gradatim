import { beforeEach, describe, expect, it } from 'vitest';
import { addBook } from './books.ts';
import { booksAsCsv } from './export.ts';
import { addShelf, ensureStartingShelves, listShelves } from './shelves.ts';
import { db } from './store/db.ts';

beforeEach(async () => {
	await Promise.all(db.tables.map((table) => table.clear()));
	await ensureStartingShelves();
});

describe('booksAsCsv', () => {
	it('gives a heading, then each book with its shelf', async () => {
		const [reading] = await listShelves();
		await addBook('9780140449136', reading.id);
		const [heading, book] = (await booksAsCsv()).trim().split('\n');
		expect(heading).toBe('"Shelf","ISBN","Title","Added"');
		expect(book.startsWith('"Reading","9780140449136","",')).toBe(true);
	});

	it('doubles a quote inside a shelf’s name', async () => {
		await addShelf('The "big" ones');
		const shelf = (await listShelves()).at(-1);
		await addBook('9780141439518', shelf?.id ?? '');
		expect(await booksAsCsv()).toContain('"The ""big"" ones","9780141439518"');
	});
});
