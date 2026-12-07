/** ISBN check and normalisation for Shelf (BOK-3): pure functions, with no I/O. */

/** The separators a reader may type inside an ISBN. */
const SEPARATORS = /[- ]/;
/** Ten characters of an ISBN-10: digits, and X for a check digit of 10. */
const ISBN10 = /^[\dX]{10}$/;
/** Thirteen digits of an ISBN-13. */
const ISBN13 = /^\d{13}$/g;

/** A typed ISBN with its hyphens and spaces taken out. */
export function stripSeparators(input: string): string {
	return input.trim().replace(SEPARATORS, '');
}

/** The value of an ISBN-10 character: a digit's own, and 10 for X. */
function valueOf(char: string): number {
	return char === 'X' ? 10 : Number(char);
}

/** Whether ten characters make a valid ISBN-10, by its mod-11 check. */
export function isValidIsbn10(isbn: string): boolean {
	if (!ISBN10.test(isbn)) return false;
	let sum = 0;
	for (let i = 0; i < 10; i++) sum += valueOf(isbn[i]) * (10 - i);
	return sum % 11 === 0;
}

/** The check digit that follows twelve digits of an ISBN-13. */
function checkDigit13(twelve: string): number {
	let sum = 0;
	for (let i = 0; i < 12; i++) sum += Number(twelve[i]) * (i % 2 === 0 ? 1 : 3);
	return 10 - (sum % 10);
}

/** Whether thirteen digits make a valid ISBN-13, by its mod-10 check. */
export function isValidIsbn13(isbn: string): boolean {
	if (!ISBN13.test(isbn)) return false;
	return checkDigit13(isbn.slice(0, 12)) === Number(isbn[12]);
}

/** A valid ISBN-10 as its ISBN-13: the prefix 978, its first nine digits, and a new check digit. */
export function toIsbn13(isbn10: string): string {
	const twelve = `978${isbn10.slice(0, 9)}`;
	return `${twelve}${checkDigit13(twelve)}`;
}

/** What Shelf keeps for a typed ISBN: its 13-digit ISBN-13, or null when the text is no ISBN. */
export function normaliseIsbn(input: string): string | null {
	const isbn = stripSeparators(input);
	if (isbn.length === 13) return isValidIsbn13(isbn) ? isbn : null;
	if (ISBN10.test(isbn)) return toIsbn13(isbn);
	return null;
}
