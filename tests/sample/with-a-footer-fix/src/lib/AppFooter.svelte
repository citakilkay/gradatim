<script lang="ts">
	import { appTitle } from './app-title';
	import { appVersion } from './app-version';
	import { reportProblemUrl } from './report-problem';
</script>

<footer>
	<span>{appTitle()} {appVersion()}</span>
	·
	<a href={reportProblemUrl} rel="noopener noreferrer" target="_blank"
		>Report a problem<span class="visually-hidden"> (opens in a new tab)</span></a
	>
</footer>

<style>
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
