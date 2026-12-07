<script lang="ts">
	import { appTitle } from '#lib/app-title.ts';
	import { normaliseIsbn } from '#lib/isbn.ts';

	let typed = $state('');
	const isbn = $derived(normaliseIsbn(typed));
</script>

<h1>{appTitle()}</h1>

<label>
	ISBN
	<input bind:value={typed} inputmode="numeric" autocomplete="off" />
</label>
{#if typed !== ''}
	<p>{isbn ?? 'Not an ISBN'}</p>
{/if}
