import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vitest/config';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
	// The version shown in the footer, read from package.json when the app is built.
	define: {
		__APP_VERSION__: JSON.stringify(pkg.version)
	},
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			// Plain files in build/, served by Cloudflare Pages.
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				strict: true
			})
		}),
		// Resolves Svelte's browser build and cleans up after each component test.
		svelteTesting()
	],
	test: {
		environment: 'jsdom',
		// Playwright's tests live in e2e/, out of Vitest's reach.
		include: ['src/**/*.{test,spec}.ts'],
		setupFiles: ['src/vitest-setup.ts']
	}
});
