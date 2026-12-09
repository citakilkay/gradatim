import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import { appTitle } from '#lib/app-title.ts';
import Page from './+page.svelte';

describe('the home page', () => {
	it("shows the app's name as its heading", () => {
		render(Page);
		expect(screen.getByRole('heading', { level: 1, name: appTitle() })).toBeInTheDocument();
	});
});
