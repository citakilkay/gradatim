import { listBooks } from './books.ts';
import { listShelves } from './shelves.ts';

/** One line of the file: its cells, each in quotes, with a quote inside doubled. */
function line(cells: string[]): string {
	return cells.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',');
}

/** The reader's books as CSV: a heading, then each book with its shelf, shelf by shelf. */
export async function booksAsCsv(): Promise<string> {
	const rows = [line(['Shelf', 'ISBN', 'Title', 'Added'])];
	for (const shelf of await listShelves())
		for (const book of await listBooks(shelf.id))
			rows.push(line([shelf.name, book.isbn, book.title ?? '', new Date(book.addedAt).toISOString().slice(0, 10)]));
	return `${rows.join('\n')}\n`;
}

/** Saves the reader's books as a file, `shelf.csv`, from the browser. */
export async function downloadBooks(): Promise<void> {
	const url = URL.createObjectURL(new Blob([await booksAsCsv()], { type: 'text/csv' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = 'shelf.csv';
	link.click();
	URL.revokeObjectURL(url);
}
