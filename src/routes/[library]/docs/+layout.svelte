<script lang="ts">
	import type { Snippet } from 'svelte';
	import DocNav from '#lib/components/doc-nav.svelte';

	/* The frame of a documentation page: the list of the library's pages beside it. */
	let { data, children }: { data: import('./$types').LayoutData; children: Snippet } = $props();
</script>

<div
	class="mx-auto grid max-w-(--site-max) px-(--site-margin) pt-8 pb-24 md:grid-cols-[var(--site-sidebar)_minmax(0,1fr)] md:gap-(--site-gap) md:px-8 md:pt-12"
>
	<aside class="hidden md:block">
		<div class="sticky top-[calc(var(--site-header)+3rem)]">
			<DocNav library={data.library} />
		</div>
	</aside>
	<main class="min-w-0">
		{@render children()}
	</main>
</div>
