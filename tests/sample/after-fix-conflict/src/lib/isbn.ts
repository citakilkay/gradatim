// ISBN-10 and ISBN-13 checked and normalised to one 13-digit ISBN-13 form, before a book is saved or looked up (BOK-3).

const strip = (input: string): string => input.replace(/[\s-]/g, '');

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

// The ISBN-13 of a valid ISBN-10 or ISBN-13, with a hyphen after its prefix and before its check digit, as the ISBN
// field shows it: `978-030640615-7`; null for an input that isn't an ISBN (BOK-5).
export function formatIsbn13(input: string): string | null {
	const isbn13 = normaliseIsbn(input);
	return isbn13 ? `${isbn13.slice(0, 3)}-${isbn13.slice(3, 12)}-${isbn13.slice(12)}` : null;
}

// The ISBN-10 of a valid `978` ISBN-13, with its mod-11 check digit, `X` for 10; null for a `979` ISBN-13, which has no
// ISBN-10, or for an input that isn't a valid ISBN (BOK-4).
export function isbn10Of(input: string): string | null {
	const isbn13 = normaliseIsbn(input);
	if (!isbn13?.startsWith('978')) return null;
	const first9 = isbn13.slice(3, 12);
	let sum = 0;
	for (let i = 0; i < 9; i++) sum += Number(first9[i]) * (10 - i);
	const check = (11 - (sum % 11)) % 11;
	return `${first9}${check === 10 ? 'X' : check}`;
}
