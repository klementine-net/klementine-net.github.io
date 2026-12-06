<script lang="ts">
	import ArrowLeft from 'phosphor-svelte/lib/ArrowLeft';
	import ArrowRight from 'phosphor-svelte/lib/ArrowRight';
	import type { Snippet } from 'svelte';
	import type { Library } from '#lib/libraries.ts';
	import { docsPath, locate } from '#lib/nav.ts';

	/**
	 * DocLayout: one page of a library's documentation: its title and the sentence on what it
	 * is for (both from the manifest), the text, then the way on (the next and previous page)
	 * and where to change it (`source`: the page's file, from the repository's root).
	 */
	let {
		library,
		path,
		source,
		children
	}: { library: Library; path: string; source: string; children?: Snippet } = $props();

	const at = $derived(locate(library, path));
	const { name, repository, branch = 'main' } = $derived(library.manifest);
</script>

<svelte:head>
	<title>{at.page ? `${at.page.title} · ${name}` : name}</title>
	{#if at.page}<meta name="description" content={at.page.summary} />{/if}
</svelte:head>

<article class="prose min-w-0">
	{#if at.page}
		<h1>{at.page.title}</h1>
		<p class="!mt-3 text-title font-normal text-ink2">{at.page.summary}</p>
	{/if}
	<div class="doc-body">
		{@render children?.()}
	</div>
</article>

<footer class="mt-16 max-w-(--site-column) border-t border-(--line) pt-6">
	<nav aria-label="Pages" class="grid grid-cols-2 gap-4">
		{#if at.previous}
			<a href={docsPath(library, at.previous.path)} class="group flex flex-col gap-1">
				<span class="flex items-center gap-1 text-label text-ink3">
					<ArrowLeft aria-hidden="true" class="size-3.5" />Previous
				</span>
				<span class="text-[0.9375rem] font-semibold group-hover:underline">
					{at.previous.title}
				</span>
			</a>
		{:else}
			<span></span>
		{/if}
		{#if at.next}
			<a
				href={docsPath(library, at.next.path)}
				class="group flex flex-col items-end gap-1 text-right"
			>
				<span class="flex items-center gap-1 text-label text-ink3">
					Next<ArrowRight aria-hidden="true" class="size-3.5" />
				</span>
				<span class="text-[0.9375rem] font-semibold group-hover:underline">{at.next.title}</span>
			</a>
		{/if}
	</nav>
	<p class="mt-8 text-label text-ink3">
		<a href="{repository}/edit/{branch}/{source}" class="underline-offset-2 hover:underline">
			Edit this page on GitHub
		</a>
	</p>
</footer>
