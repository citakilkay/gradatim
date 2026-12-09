<script lang="ts">
	import { appTitle } from '#lib/app-title.ts';
	import { formatIsbn13 } from '#lib/isbn.ts';

	let isbn = $state('');
	const shown = $derived(formatIsbn13(isbn));
</script>

<h1>{appTitle()}</h1>

<label>
	ISBN
	<input bind:value={isbn} inputmode="numeric" autocomplete="off" />
</label>
{#if isbn.trim()}
	<p>{shown ?? 'Not an ISBN'}</p>
{/if}
