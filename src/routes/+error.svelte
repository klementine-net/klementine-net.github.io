<script lang="ts">
	import { page } from '$app/state';
	import { currentLibrary, docsPath, home, href } from '#lib/nav.ts';
	import { SITE } from '#lib/site.ts';

	/* A page that does not exist, or one that failed: says which, and where to go instead. */
	const missing = $derived(page.status === 404);
	// An address below a library's keeps its reader with that library.
	const library = $derived(currentLibrary());
</script>

<svelte:head>
	<title>
		{missing ? 'Not found' : 'Something went wrong'} · {library?.manifest.name ?? SITE.title}
	</title>
</svelte:head>

<main class="mx-auto max-w-(--site-max) px-(--site-margin) py-24 md:px-8">
	<h1 class="text-display font-semibold tracking-[-0.035em]">
		{missing ? 'There is no page here.' : 'This page could not be shown.'}
	</h1>
	<p class="mt-4 max-w-[36rem] leading-[1.625] text-ink2">
		{#if library}
			{missing
				? 'The address may have changed. The documentation starts with the introduction.'
				: 'Try loading it again. If it keeps failing, the documentation starts with the introduction.'}
		{:else}
			{missing
				? 'The address may have changed. Every library is on the first page.'
				: 'Try loading it again. If it keeps failing, every library is on the first page.'}
		{/if}
	</p>
	<p class="mt-8 flex gap-6">
		{#if library}
			<a href={docsPath(library, '')} class="font-semibold underline underline-offset-4">
				Introduction
			</a>
			<a href={home(library)} class="font-semibold underline underline-offset-4">Home</a>
		{/if}
		<a href={href('/')} class="font-semibold underline underline-offset-4">All libraries</a>
	</p>
</main>
