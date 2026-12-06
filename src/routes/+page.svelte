<script lang="ts">
	import { libraries } from '#lib/libraries.ts';
	import { docsPath, home } from '#lib/nav.ts';
	import { SITE } from '#lib/site.ts';

	/*
	 * The first page: every library, each as its own manifest describes it, with the ways into
	 * it. A list and nothing else: the libraries are what a reader came for, so the page's own
	 * title is no larger than any page's (DESIGN.md).
	 */
	const link =
		'underline decoration-(--line-strong) decoration-1 underline-offset-[0.2em] hover:decoration-current';
	// A way in, with room around it for a finger.
	const way = `-my-3 inline-block py-3 ${link}`;
</script>

<svelte:head>
	<title>Documentation · {SITE.name}</title>
	<meta name="description" content="Documentation for {SITE.name}'s open-source libraries." />
</svelte:head>

<main class="mx-auto max-w-(--site-max) px-(--site-margin) pt-8 pb-24 md:px-8 md:pt-12">
	<h1 class="text-display">Documentation</h1>
	<p class="mt-3 text-title font-normal text-ink2">
		For the open-source libraries of <a href={SITE.home} class={link}>{SITE.name}</a>.
	</p>

	{#if libraries.length === 0}
		<p class="mt-10 max-w-(--site-column) leading-[1.625] text-ink2">
			No library is listed here yet.
		</p>
	{:else}
		<ul class="mt-10 max-w-(--site-column) border-t border-(--line-strong)">
			{#each libraries as library (library.manifest.name)}
				{@const { manifest, origin } = library}
				<li class="border-b border-(--line) py-7">
					<h2 class="text-headline">
						<a href={home(library)} class={link}>{manifest.name}</a>
					</h2>
					<p class="mt-2 leading-[1.625] text-ink2">{manifest.description}</p>
					<p class="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-3 text-[0.9375rem] leading-5">
						<a href={docsPath(library, '')} class={way}>Docs</a>
						{#if manifest.demo}
							<a href={home(library, 'demo/')} class={way}>Demo</a>
						{/if}
						<a href={manifest.repository} class={way}>GitHub</a>
						<!-- What its pages document and its examples run: the version on npm. -->
						<span class="font-mono text-label font-normal text-ink3">
							{manifest.package}
							{origin.installed}
						</span>
					</p>
				</li>
			{/each}
		</ul>
	{/if}

	<p class="mt-16 text-label font-normal text-ink3">
		Visits to these pages are counted without cookies.
	</p>
</main>
