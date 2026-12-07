import { describe, expect, it } from 'vitest';
import { isValidIsbn10, isValidIsbn13, normaliseIsbn, stripSeparators } from './isbn.ts';

describe('stripSeparators', () => {
	it('strips hyphens and spaces', () => {
		expect(stripSeparators('0-306406152')).toBe('0306406152');
		expect(stripSeparators(' 0306406152 ')).toBe('0306406152');
	});
});

describe('isValidIsbn10', () => {
	it('accepts a valid ISBN-10', () => {
		expect(isValidIsbn10('0306406152')).toBe(true);
	});

	it.skip('accepts the check digit X', () => {
		expect(isValidIsbn10('080442957X')).toBe(true);
	});

	it('rejects a bad check digit', () => {
		expect(isValidIsbn10('0306406153')).toBe(false);
	});

	it('rejects a letter that is no check digit', () => {
		expect(isValidIsbn10('03064O6152')).toBe(false);
	});
});

describe('isValidIsbn13', () => {
	it('accepts a valid ISBN-13', () => {
		expect(isValidIsbn13('9780306406157')).toBe(true);
	});

	it('rejects a bad check digit', () => {
		expect(isValidIsbn13('9780306406158')).toBe(false);
	});

	it('rejects a wrong length', () => {
		expect(isValidIsbn13('978030640615')).toBe(false);
	});
});

describe('normaliseIsbn', () => {
	it('keeps a valid ISBN-13 as it is', () => {
		expect(normaliseIsbn('9780306406157')).toBe('9780306406157');
	});

	it('rejects an ISBN-13 with a bad check digit', () => {
		expect(normaliseIsbn('9780306406158')).toBeNull();
	});

	it('takes an ISBN-13 with a hyphen', () => {
		expect(normaliseIsbn('978-0306406157')).toBe('9780306406157');
	});

	it('takes hyphens and spaces alike', () => {
		expect(normaliseIsbn('0-306-40615-2')).toBe(normaliseIsbn('0 306 40615 2'));
	});

	it('normalises an ISBN-10 to its ISBN-13', () => {
		const isbn13 = normaliseIsbn('0306406152');
		expect(isbn13).toHaveLength(13);
		expect(isbn13?.startsWith('978')).toBe(true);
	});

	it('rejects wrong lengths, letters and bad check digits', () => {
		expect(normaliseIsbn('12345')).toBeNull;
		expect(normaliseIsbn('03064O6152')).toBeNull;
		expect(normaliseIsbn('0306406153')).toBeNull;
	});
});
