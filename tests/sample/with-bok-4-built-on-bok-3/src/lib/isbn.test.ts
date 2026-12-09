import { describe, expect, it } from 'vitest';
import { isbn10Of, normaliseIsbn } from './isbn';

describe('normaliseIsbn', () => {
	it('keeps a valid ISBN-13, with or without hyphens and spaces', () => {
		expect(normaliseIsbn('9780306406157')).toBe('9780306406157');
		expect(normaliseIsbn('978-0-306-40615-7')).toBe('9780306406157');
		expect(normaliseIsbn(' 978 0 306 40615 7 ')).toBe('9780306406157');
	});

	it('normalises a valid ISBN-10 to ISBN-13, a check digit X included', () => {
		expect(normaliseIsbn('0-306-40615-2')).toBe('9780306406157');
		expect(normaliseIsbn('080442957X')).toBe('9780804429573');
		expect(normaliseIsbn('080442957x')).toBe('9780804429573');
	});

	it('rejects wrong lengths, letters and bad check digits', () => {
		for (const input of ['', '12345', '97803064061570', '978030640615A', '9780306406158', '0306406153', 'X306406152'])
			expect(normaliseIsbn(input)).toBeNull();
	});
});

describe('isbn10Of', () => {
	it('gives the ISBN-10 of a 978 ISBN-13, a check digit X included', () => {
		expect(isbn10Of('9780306406157')).toBe('0306406152');
		expect(isbn10Of('978-0-8044-2957-3')).toBe('080442957X');
	});

	it('gives null for a 979 ISBN-13 or an invalid input', () => {
		for (const input of ['9791034304189', '9780306406158', '', 'X306406152']) expect(isbn10Of(input)).toBeNull();
	});
});
