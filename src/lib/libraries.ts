/*
 * The libraries the site shows, each as its own manifest says (docs/docs.json in its
 * repository, pulled into content/ by scripts/sync.ts), in the order of libraries.json.
 */

import registry from '../../libraries.json';
import type { DocPage, Manifest } from '../../scripts/lib/manifest.ts';
import type { Origin } from '../../scripts/sync.ts';

export type { DocPage, DocSection, Manifest } from '../../scripts/lib/manifest.ts';

export interface Library {
	manifest: Manifest;
	/** Where its files were pulled from. */
	origin: Origin;
	/** Its pages in reading order. */
	pages: DocPage[];
}

const manifests = import.meta.glob<Manifest>('/content/*/docs/docs.json', {
	eager: true,
	import: 'default'
});
const origins = import.meta.glob<Origin>('/content/*/generated/origin.json', {
	eager: true,
	import: 'default'
});

export const libraries: Library[] = registry.flatMap(({ name }) => {
	const manifest = manifests[`/content/${name}/docs/docs.json`];
	if (!manifest) return [];
	return [
		{
			manifest,
			origin: origins[`/content/${name}/generated/origin.json`],
			pages: manifest.navigation.flatMap((section) => section.pages)
		}
	];
});

export const libraryNamed = (name: string | undefined) =>
	libraries.find((library) => library.manifest.name === name);

/** A library's page title, as a browser shows it: "svelte-sheet: a spreadsheet for Svelte". */
export const titleOf = ({ name, tagline }: Manifest) =>
	`${name}: ${tagline.charAt(0).toLowerCase()}${tagline.slice(1).replace(/\.$/, '')}`;
