// ISBN-10 and ISBN-13 checked and normalised to one 13-digit ISBN-13 form, before a book is saved or looked up (BOK-3).

// Spaces, and hyphens or dashes of any kind, as an ISBN copied from a web page may hold them.
const strip = (input: string): string => input.replace(/[\s\p{Pd}]/gu, '');

function isbn10Valid(digits: string): boolean {
	if (!/^\d{9}[\dX]$/.test(digits)) return false;
	let sum = 0;
	for (let i = 0; i < 10; i++) sum += (digits[i] === 'X' ? 10 : Number(digits[i])) * (10 - i);
	return sum % 11 === 0;
}

function isbn13CheckDigit(first12: string): number {
	let sum = 0;
	for (let i = 0; i < 12; i++) sum += Number(first12[i]) * (i % 2 === 0 ? 1 : 3);
	return (10 - (sum % 10)) % 10;
}

function isbn13Valid(digits: string): boolean {
	return /^\d{13}$/.test(digits) && isbn13CheckDigit(digits.slice(0, 12)) === Number(digits[12]);
}

// The input as a 13-digit ISBN-13, or null where it isn't a valid ISBN-10 or ISBN-13.
export function normaliseIsbn(input: string): string | null {
	const digits = strip(input).toUpperCase();
	if (digits.length === 13) return isbn13Valid(digits) ? digits : null;
	if (digits.length === 10 && isbn10Valid(digits)) {
		const first12 = `978${digits.slice(0, 9)}`;
		return `${first12}${isbn13CheckDigit(first12)}`;
	}
	return null;
}
