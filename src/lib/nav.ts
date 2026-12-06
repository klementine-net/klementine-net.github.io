/*
 * Where things are on the site. A library lives at /<name>/, its pages at /<name>/docs/…, its
 * demo at /<name>/demo/: the addresses each library's own site had.
 */

import { resolve } from '$app/paths';
import { page } from '$app/state';
import { libraryNamed, type Library } from './libraries.ts';

/** A link to `path` (from the site's root, like `/svelte-draw/docs/`), wherever the site is served. */
export const href = (path: string) => resolve('/').replace(/\/$/, '') + path;

/** Where the reader is, from the site's root, with a trailing slash: `/svelte-draw/docs/start/`. */
export function here(): string {
	const path = page.url.pathname.slice(resolve('/').length - 1);
	return path.endsWith('/') ? path : `${path}/`;
}

/** The library whose pages the reader is on, if any. */
export const currentLibrary = (): Library | undefined => libraryNamed(page.params.library);

/** A library's home (`''`), or a place below it: `home(library, 'docs/start/')`. */
export const home = (library: Library, below = '') => href(`/${library.manifest.name}/${below}`);

/** The address of a page of the documentation, by the manifest's `path`. */
export const docsPath = (library: Library, path: string) =>
	home(library, path ? `docs/${path}/` : 'docs/');

/** The page at `path` (the manifest's), with the ones before and after it. */
export function locate(library: Library, path: string) {
	const at = library.pages.findIndex((item) => item.path === path);
	return { page: library.pages[at], previous: library.pages[at - 1], next: library.pages[at + 1] };
}
