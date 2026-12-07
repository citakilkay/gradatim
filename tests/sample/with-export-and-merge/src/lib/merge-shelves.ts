import { db } from './store/db';
import { change, present, softDelete } from './store/rows';

/**
 * Merges one shelf into another: every book of the first moves onto the second, and the emptied shelf is
 * deleted softly. The Finished shelf is never merged away, and a shelf isn't merged into itself.
 */
export async function mergeShelves(fromId: string, intoId: string): Promise<boolean> {
	return db.transaction('rw', db.shelves, db.books, async () => {
		const from = await db.shelves.get(fromId);
		const into = await db.shelves.get(intoId);
		if (!from || !into || from.deleted || into.deleted || from.isFinished || fromId === intoId) return false;
		const books = await present(db.books)
			.filter((book) => book.shelfId === fromId)
			.toArray();
		for (const book of books) await change(db.books, book.id, { shelfId: intoId });
		await softDelete(db.shelves, fromId);
		return true;
	});
}
