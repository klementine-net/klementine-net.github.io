import type { Component } from 'svelte';
import { libraries } from '#lib/libraries.ts';

// A library's home page: the parts its manifest names, from its own docs folder.
const parts = import.meta.glob<Component>(
	['/content/*/docs/**/*.{md,svelte}', '!/content/*/docs/pages/**'],
	{ import: 'default' }
);

export const entries = () => libraries.map(({ manifest }) => ({ library: manifest.name }));

export async function load({ parent }) {
	const { library } = await parent();
	const { name, home } = library.manifest;
	const part = (file: string | undefined) =>
		file ? parts[`/content/${name}/docs/${file}`]() : undefined;
	return { example: await part(home?.example), sections: await part(home?.sections) };
}
