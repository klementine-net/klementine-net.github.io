<script lang="ts">
	import type { Library } from '#lib/libraries.ts';
	import { docsPath, here, href } from '#lib/nav.ts';

	/**
	 * DocNav: a library's pages, grouped, in reading order (its manifest's `navigation`). The
	 * page you are on is marked for the eye (ink, weight) and for a screen reader (aria-current).
	 */
	let { library }: { library: Library } = $props();

	// `here()` is from the site's root; the links are whole addresses.
	const current = $derived(href(here()));
</script>

<nav aria-label="Documentation" class="flex flex-col gap-8">
	{#each library.manifest.navigation as section (section.title)}
		<div>
			<h2 class="mb-2 text-label text-ink3">{section.title}</h2>
			<ul class="flex flex-col gap-0.5">
				{#each section.pages as item (item.path)}
					{@const to = docsPath(library, item.path)}
					<li>
						<a
							href={to}
							aria-current={to === current ? 'page' : undefined}
							class="-mx-2 block rounded-sm px-2 py-1.5 text-[0.9375rem] leading-5 text-ink2 hover:text-ink aria-[current=page]:bg-recess aria-[current=page]:font-semibold aria-[current=page]:text-ink"
						>
							{item.title}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>
