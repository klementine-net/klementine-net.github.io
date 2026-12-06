<script lang="ts">
	import Warning from 'phosphor-svelte/lib/Warning';
	import { marked } from 'marked';
	import { currentLibrary, home } from '#lib/nav.ts';

	/**
	 * Notice: a library's one warning, on the pages people arrive at and install from (the
	 * manifest's `notice`: early development). Ink on paper like the rest (DESIGN.md): the sign
	 * and the outline say that it is a warning, no colour does. Shows nothing for a library that
	 * has none.
	 */
	const library = $derived(currentLibrary());
	const notice = $derived(library?.manifest.notice);
	// The text's links are written from the library's home, so they hold on every page.
	const text = $derived(
		library && notice
			? (marked.parseInline(notice.text, { async: false }) as string).replace(
					/href="(?!https?:|#|\/)([^"]*)"/g,
					(_, below) => `href="${home(library, below)}"`
				)
			: ''
	);
</script>

{#if notice}
	<aside class="notice" aria-label={notice.title}>
		<Warning aria-hidden="true" weight="fill" class="sign" />
		<div>
			<p class="title">{notice.title}</p>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- the library's own manifest -->
			<p>{@html text}</p>
		</div>
	</aside>
{/if}

<style>
	.notice {
		display: flex;
		gap: 0.75rem;
		max-width: var(--site-column);
		padding: 0.875rem 1rem;
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-md);
		font-size: 0.9375rem;
		line-height: 1.5;
		color: var(--ink);
	}
	/* The sign sits on the title's line. */
	.notice :global(.sign) {
		flex: none;
		width: 1.125rem;
		height: 1.125rem;
		margin-top: 0.1875rem;
	}
	/* Its paragraphs are its own wherever a library puts it: a page's prose styles (the home
	   page's sections set a margin, a line height and a colour on every p) do not reach in, or
	   the title would slip below the sign. */
	.notice p {
		margin: 0;
		line-height: inherit;
		color: inherit;
	}
	.notice .title {
		font-weight: 600;
	}
	.notice p + p {
		margin-top: 0.125rem;
		color: var(--ink2);
	}
	.notice :global(a) {
		color: inherit;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.2em;
		text-decoration-color: var(--line-strong);
	}
	.notice :global(a:hover) {
		text-decoration-color: currentColor;
	}
</style>
