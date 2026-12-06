<script lang="ts">
	import CaretUpDown from 'phosphor-svelte/lib/CaretUpDown';
	import Check from 'phosphor-svelte/lib/Check';
	import List from 'phosphor-svelte/lib/List';
	import { afterNavigate } from '$app/navigation';
	import { Dialog, DropdownMenu } from 'bits-ui';
	import { libraries } from '#lib/libraries.ts';
	import { currentLibrary, docsPath, here, home, href } from '#lib/nav.ts';
	import { SITE } from '#lib/site.ts';
	import DocNav from './doc-nav.svelte';

	/**
	 * SiteHeader: on a library's pages its name (its home), the key to the other libraries, and
	 * its three places, Docs, Demo and GitHub. On the list of libraries, the site's own name. On
	 * a phone the places and the pages are on a sheet behind Menu; the key stays where it is, the
	 * one way to another library at every width.
	 */
	let menu = $state(false);
	// Whatever took the reader to another page, the menu has done its job.
	afterNavigate(() => (menu = false));

	const library = $derived(currentLibrary());
	const inDocs = $derived(library ? here().startsWith(`/${library.manifest.name}/docs/`) : false);
	const name = 'text-[0.9375rem] leading-5 font-semibold tracking-[-0.01em]';
	const place =
		'text-[0.9375rem] leading-5 text-ink2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:font-semibold';
</script>

<header
	class="sticky top-0 z-20 h-(--site-header) bg-(--paper-veil) backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-paper"
>
	<div
		class="mx-auto flex h-full max-w-(--site-max) items-center justify-between px-(--site-margin) md:px-8"
	>
		{#if library}
			<div class="flex items-center gap-2">
				<a href={home(library)} class={name}>{library.manifest.name}</a>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger
						class="button"
						data-kind="key"
						data-shape="square"
						title="Libraries"
					>
						<CaretUpDown aria-hidden="true" /><span class="sr-only">Libraries</span>
					</DropdownMenu.Trigger>
					<DropdownMenu.Portal>
						<DropdownMenu.Content class="menu" align="start" sideOffset={8}>
							{#each libraries as other (other.manifest.name)}
								{@const current = other === library}
								<DropdownMenu.Item class="menu-item">
									{#snippet child({ props })}
										<a {...props} href={home(other)} aria-current={current ? 'true' : undefined}>
											<span class="menu-mark">
												{#if current}<Check aria-hidden="true" weight="bold" />{/if}
											</span>
											<span>
												<span class="menu-name">{other.manifest.name}</span>
												<span class="menu-note">{other.manifest.tagline}</span>
											</span>
										</a>
									{/snippet}
								</DropdownMenu.Item>
							{/each}
							<DropdownMenu.Separator class="menu-rule" />
							<DropdownMenu.Item class="menu-item">
								{#snippet child({ props })}
									<a {...props} href={href('/')}>
										<span class="menu-mark"></span>
										<span class="menu-name">All libraries</span>
									</a>
								{/snippet}
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Portal>
				</DropdownMenu.Root>
			</div>
			<nav aria-label="Site" class="hidden items-center gap-7 md:flex">
				<a href={docsPath(library, '')} class={place} aria-current={inDocs ? 'page' : undefined}>
					Docs
				</a>
				{#if library.manifest.demo}
					<a href={home(library, 'demo/')} class={place}>Demo</a>
				{/if}
				<a href={library.manifest.repository} class={place}>GitHub</a>
			</nav>
			<div class="md:hidden">
				<Dialog.Root bind:open={menu}>
					<Dialog.Trigger class="button -mr-3" data-kind="quiet">
						<List aria-hidden="true" />Menu
					</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Overlay class="sheet-veil" />
						<Dialog.Content class="sheet">
							<Dialog.Title class="sheet-title">{library.manifest.name}</Dialog.Title>
							<div class="sheet-body">
								<nav aria-label="Site" class="flex flex-col gap-1">
									<a href={home(library)} class="py-2 text-title">Home</a>
									{#if library.manifest.demo}
										<a href={home(library, 'demo/')} class="py-2 text-title">Demo</a>
									{/if}
									<a href={library.manifest.repository} class="py-2 text-title">GitHub</a>
								</nav>
								<DocNav {library} />
							</div>
						</Dialog.Content>
					</Dialog.Portal>
				</Dialog.Root>
			</div>
		{:else}
			<a href={href('/')} class={name}>{SITE.title}</a>
			<nav aria-label="Site" class="flex items-center gap-7">
				<a href={SITE.github} class={place}>GitHub</a>
			</nav>
		{/if}
	</div>
</header>
