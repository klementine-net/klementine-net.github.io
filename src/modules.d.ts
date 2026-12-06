/*
 * The modules a page can import that are no files: what the site makes for it when it is
 * built (vite.config.js, `docsData`). No import or export at the top of this file, or these
 * would not be declarations of whole modules.
 */

declare module '*.md' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
	export const metadata: Record<string, unknown>;
}

// A file's source as highlighted HTML: `import code from './fill.ts?highlight'`.
declare module '*?highlight' {
	const html: string;
	export default html;
}

// The API reference read from the source of the library the importing page belongs to.
declare module '#api' {
	import type { ApiEntry } from '#docs';
	const api: Record<string, ApiEntry>;
	export default api;
}
