<script lang="ts">
	import type { ApiEntry } from '../../../scripts/lib/api.ts';

	/**
	 * Api: one entry of a library's API reference, read from its source when the site was built
	 * (`import api from '#api'`, then `<Api of={api.Editor} />`): the members of a class under
	 * their sections, or the components with what each is for.
	 */
	let { of: entry }: { of: ApiEntry } = $props();
</script>

{#if entry.kind === 'class'}
	{#each entry.groups as group, g (g)}
		{#if group.title}<h3>{group.title}</h3>{/if}
		<dl class="reference">
			<!-- A class can have a static and an instance member of one name: keyed by place. -->
			{#each group.members as member, at (at)}
				<div>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- highlighted at build time from the library's source -->
					<dt>{@html member.signature}</dt>
					{#each member.doc as paragraph, i (i)}
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- the library's own doc comments, escaped -->
						<dd>{@html paragraph}</dd>
					{/each}
				</div>
			{/each}
		</dl>
	{/each}
{:else}
	<dl class="reference">
		{#each entry.components as component (component.name)}
			<div>
				<dt id="component-{component.name}"><code>{component.name}</code></dt>
				{#each component.doc as paragraph, i (i)}
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- the library's own doc comments, escaped -->
					<dd>{@html paragraph}</dd>
				{/each}
			</div>
		{/each}
	</dl>
{/if}

<style>
	/* A member: its signature, and under it what it does; members close, sections apart. */
	.reference {
		/* A signature is a line of code, not a block: no recess behind it. */
		--code-background: transparent;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-top: 1rem;
	}
	.reference dt :global(pre.shiki) {
		margin: 0;
		padding: 0;
		background: none;
		font-size: 0.8125rem;
		line-height: 1.5;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}
	.reference dt :global(code) {
		font-family: var(--font-mono);
		font-size: 0.8125rem;
		background: none;
		padding: 0;
	}
	.reference dd {
		margin: 0.25rem 0 0;
		font-size: 0.9375rem;
		line-height: 1.55;
		color: var(--ink2);
	}
	.reference dd + dd {
		margin-top: 0.5rem;
	}
	.reference dd :global(code) {
		font-family: var(--font-mono);
		font-size: 0.8125em;
		color: var(--ink);
	}
</style>
