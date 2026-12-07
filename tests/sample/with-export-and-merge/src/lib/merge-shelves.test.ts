import { beforeEach, describe, expect, it } from 'vitest';
import { addBook, listBooks } from './books';
import { mergeShelves } from './merge-shelves';
import { ensureStartingShelves, listShelves } from './shelves';
import { db } from './store/db';

beforeEach(async () => {
	await Promise.all(db.tables.map((table) => table.clear()));
	await ensureStartingShelves();
});

describe('mergeShelves', () => {
	it('moves a shelf’s books onto another, and deletes the emptied shelf', async () => {
		const [reading, toRead] = await listShelves();
		await addBook('9780140449136', toRead.id);
		expect(await mergeShelves(toRead.id, reading.id)).toBe(true);
		expect((await listBooks(reading.id)).map((book) => book.isbn)).toEqual(['9780140449136']);
		expect((await listShelves()).map((shelf) => shelf.name)).toEqual(['Reading', 'Finished']);
	});

	it('never merges the Finished shelf away, or a shelf into itself', async () => {
		const [reading, , finished] = await listShelves();
		expect(await mergeShelves(finished.id, reading.id)).toBe(false);
		expect(await mergeShelves(reading.id, reading.id)).toBe(false);
	});
});
