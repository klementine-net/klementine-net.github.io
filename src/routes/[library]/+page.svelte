<script lang="ts">
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import { titleOf } from '#lib/libraries.ts';
	import { docsPath, home } from '#lib/nav.ts';

	/*
	 * A library's home: what it is in one sentence, a live example to see that it works, and the
	 * way in. Below, the sections of its own home file, two to a row. All of it is the library's
	 * (its manifest's `home`); the layout is the site's.
	 */
	let { data } = $props();

	const library = $derived(data.library);
	const manifest = $derived(library.manifest);
	const parts = $derived(manifest.home);
</script>

<svelte:head>
	<title>{titleOf(manifest)}</title>
	<meta name="description" content={manifest.description} />
</svelte:head>

<main>
	<section class="mx-auto max-w-(--site-max) px-(--site-margin) pt-12 md:px-8 md:pt-20">
		<h1
			class="max-w-[16ch] text-[2.5rem] leading-[2.75rem] font-semibold tracking-[-0.04em] md:text-[3.5rem] md:leading-[3.75rem]"
		>
			{manifest.tagline}
		</h1>
		<p class="mt-5 max-w-[36rem] text-title text-ink2 md:text-[1.1875rem] md:leading-7">
			{parts?.lead ?? manifest.description}
		</p>
		<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
			<a href={docsPath(library, parts?.start ?? '')} class="button" data-kind="primary">
				Get started
			</a>
			{#if manifest.demo}
				<a href={home(library, 'demo/')} class="way-on">
					Open the full demo<ArrowRight aria-hidden="true" />
				</a>
			{/if}
		</div>
	</section>

	{#if data.example}
		<section aria-label="Try it" class="mx-auto mt-10 max-w-(--site-max) md:mt-14 md:px-8">
			<data.example />
			{#if parts?.caption}
				<p class="mt-3 px-(--site-margin) text-label font-normal text-ink3 md:px-0">
					{parts.caption}
				</p>
			{/if}
		</section>
	{/if}

	{#if data.sections}
		<div class="home-sections mx-auto max-w-(--site-max) px-(--site-margin) pt-20 md:px-8">
			<data.sections />
		</div>
	{/if}

	<footer class="mx-auto mt-24 max-w-(--site-max) px-(--site-margin) md:px-8">
		<p class="border-t border-(--line) py-8 text-label font-normal text-ink3">
			{manifest.name}{manifest.license ? `, ${manifest.license} licensed` : ''}.
			<a href={manifest.repository} class="underline underline-offset-2">Source on GitHub</a>.
			Visits to these pages are counted without cookies.
		</p>
	</footer>
</main>

<style>
	/* The way on: a link that looks like one. */
	.way-on,
	.home-sections :global(p.more a) {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font-size: 0.9375rem;
		font-weight: 600;
		color: var(--ink);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
		text-decoration-color: var(--line-strong);
	}
	.way-on:hover,
	.home-sections :global(p.more a:hover) {
		text-decoration-color: currentColor;
	}
	.way-on :global(svg) {
		width: 0.875rem;
		height: 0.875rem;
	}
	/* In a section the arrow is drawn, since its link is plain Markdown. */
	.home-sections :global(p.more a)::after {
		content: '';
		width: 0.875rem;
		height: 0.875rem;
		background: currentColor;
		mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath d='M221.66 133.66l-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32Z'/%3E%3C/svg%3E")
			center / contain no-repeat;
	}

	/* The library's sections (scripts/lib/rehype.ts): two to a row, the first across the row. */
	.home-sections {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 3.5rem;
	}
	.home-sections :global(section) {
		min-width: 0;
	}
	@media (min-width: 48rem) {
		.home-sections {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 4rem 3rem;
		}
		.home-sections :global(section.wide) {
			grid-column: span 2;
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 3rem;
		}
		/* The code beside a section starts on the line of its first paragraph. */
		.home-sections :global(.beside-code) {
			margin-top: 2.75rem;
		}
	}
	.home-sections :global(h2) {
		font-size: var(--type-headline);
		line-height: var(--type-headline-leading);
		font-weight: 600;
		letter-spacing: -0.02em;
	}
	.home-sections :global(p),
	.home-sections :global(ul) {
		margin-top: 0.75rem;
		line-height: 1.625;
		color: var(--ink2);
	}
	.home-sections :global(ul) {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	.home-sections :global(p.more) {
		margin-top: 1rem;
	}
	.home-sections :global(aside) {
		margin-top: 1rem;
	}
	.home-sections :global(pre.shiki) {
		margin: 1.25rem 0 0;
	}
	.home-sections :global(.beside-code pre.shiki) {
		margin-top: 1.25rem;
	}
	.home-sections :global(:not(pre) > code) {
		font-family: var(--font-mono);
		font-size: 0.875em;
	}
	@media (min-width: 48rem) {
		.home-sections :global(.beside-code pre.shiki) {
			margin-top: 0;
		}
	}
</style>
