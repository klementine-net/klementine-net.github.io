<script lang="ts">
	import '@fontsource/instrument-sans/400.css';
	import '@fontsource/instrument-sans/500.css';
	import '@fontsource/instrument-sans/600.css';
	import '@fontsource/jetbrains-mono/400.css';
	import '../app.css';
	import type { Snippet } from 'svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import { currentLibrary, home, href } from '#lib/nav.ts';

	/* The frame of every page: the header, and the icon of the library the page belongs to. */
	let { children }: { children: Snippet } = $props();

	const library = $derived(currentLibrary());
	const icon = $derived(
		library?.manifest.icon
			? home(library, library.manifest.icon.replace(/^static\//, ''))
			: href('/favicon.svg')
	);
</script>

<svelte:head>
	<link rel="icon" href={icon} type="image/svg+xml" />
</svelte:head>

<SiteHeader />

{@render children()}
