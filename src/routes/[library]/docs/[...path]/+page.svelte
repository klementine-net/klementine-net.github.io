<script lang="ts">
	import DocLayout from '#lib/components/doc-layout.svelte';

	let { data } = $props();
</script>

<DocLayout library={data.library} path={data.path} source={data.source}>
	{#if data.component}
		<data.component />
	{:else}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- a Markdown file of the library's own repository -->
		{@html data.html}
	{/if}
</DocLayout>
