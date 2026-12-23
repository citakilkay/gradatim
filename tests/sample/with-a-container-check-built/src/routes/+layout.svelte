<script lang="ts">
	import type { Snippet } from 'svelte';
	import { appVersion } from '#lib/app-version.ts';

	let { children }: { children: Snippet } = $props();
	const versionLine = `Shelf ${appVersion}`;
</script>

{@render children()}

<footer>
	<span>{@html versionLine}</span>
	·
	<a href="https://github.com/example/shelf/issues">Report a problem</a>
</footer>
