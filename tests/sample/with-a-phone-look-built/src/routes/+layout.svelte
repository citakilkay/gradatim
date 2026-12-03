<script lang="ts">
	import type { Snippet } from 'svelte';
	import { appVersion } from '#lib/version.ts';

	let { children }: { children: Snippet } = $props();
</script>

{@render children()}

<footer>
	<span>{@html `Shelf ${appVersion}`}</span>
	<a href="https://github.com/example/shelf/issues">Report a problem</a>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1rem;
		max-width: 100%;
		box-sizing: border-box;
		padding: 1rem;
		font-size: 0.875rem;
	}
</style>
