import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import { libraries } from '#lib/libraries.ts';

/*
 * A page of a library's documentation. It is a file of the library's docs folder (Markdown, or
 * Svelte), or a Markdown file of its repository shown as it stands (the manifest's `from`),
 * which scripts/sync.ts has made into HTML.
 */
const written = import.meta.glob<Component>('/content/*/docs/pages/**/*.{md,svelte}', {
	import: 'default'
});
const made = import.meta.glob<string>('/content/*/generated/pages/**/*.html', {
	query: '?raw',
	import: 'default'
});

export const entries = () =>
	libraries.flatMap(({ manifest, pages }) =>
		pages.map(({ path }) => ({ library: manifest.name, path }))
	);

export async function load({ params, parent }) {
	const { library } = await parent();
	const path = params.path.replace(/\/$/, '');
	const page = library.pages.find((each) => each.path === path);
	if (!page) error(404, 'Not found');
	const folder = `/content/${library.manifest.name}`;
	const stem = path || 'index';
	if (page.from) {
		return {
			path,
			source: page.from,
			html: await made[`${folder}/generated/pages/${stem}.html`]()
		};
	}
	const file = ['md', 'svelte']
		.map((ending) => `${folder}/docs/pages/${stem}.${ending}`)
		.find((each) => each in written);
	if (!file) error(404, 'Not found');
	// Where the page is changed: its file in the library's repository.
	return { path, source: file.slice(folder.length + 1), component: await written[file]() };
}
