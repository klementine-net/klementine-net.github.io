import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { escapeSvelte, mdsvex } from 'mdsvex';
import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, resolve, sep } from 'node:path';
import { defineConfig } from 'vite';
import { highlight, languageOf } from './scripts/lib/highlight.ts';
import { homeSections, scrollTables } from './scripts/lib/rehype.ts';

/*
 * The documentation website of Klementine's libraries: every page prerendered to static files
 * in build/, made to be served from the root of a host (BASE_PATH changes that). The pages of
 * a library are not in this repository: scripts/sync.ts pulls them into content/ first, and
 * scripts/build.ts builds each library's demo app beside them. Pages are Svelte or Markdown
 * (mdsvex). STANDARD.md says what a library's docs folder holds.
 */

const root = import.meta.dirname;
const content = join(root, 'content');

/** The library a file of the docs belongs to: the folder it was pulled into, or proposed from. */
const libraryOf = (/** @type {string | undefined} */ file) =>
	/\/(?:content|proposed)\/([^/]+)\//.exec(file?.replaceAll(sep, '/') ?? '')?.[1];

/*
 * A demo app's own controls are part of a library's docs: its examples import them by the
 * app's package name, as an app in the library's repository would (`<app>/ui`). The app is not
 * on npm: scripts/sync.ts links the copy it pulled into content/node_modules, where the docs'
 * files find it. It ships its sources, which are compiled with the site, never pre-bundled.
 */
const linked = join(content, 'node_modules');
const demoApps = existsSync(linked)
	? readdirSync(linked).flatMap((name) =>
			name.startsWith('@') ? readdirSync(join(linked, name)).map((each) => `${name}/${each}`) : name
		)
	: [];

/**
 * What a library's page gets from the site besides the parts in `#docs`:
 *
 * - `import api from '#api'`: the API reference read from the library's own source, as its
 *   manifest declares it (content/<name>/generated/api.json).
 * - `import code from './file.ts?highlight'`: the file's source as highlighted HTML, for a page
 *   that shows the very code it runs.
 *
 * @returns {import('vite').Plugin}
 */
function docsData() {
	// A made-up module per file, named so that no other plugin takes it for the file itself
	// (a `.svelte` ending would be compiled as a component).
	const HIGHLIGHT = '\0highlight:';
	const ENDING = '.highlight.js';
	return {
		name: 'docs-data',
		enforce: 'pre',
		resolveId(source, importer) {
			if (source === '#api') {
				const name = libraryOf(importer);
				if (!name) throw new Error(`#api is for a library's pages; ${importer} is not one`);
				return join(content, name, 'generated/api.json');
			}
			if (source.endsWith('?highlight') && importer) {
				const file = resolve(dirname(importer), source.slice(0, -'?highlight'.length));
				return HIGHLIGHT + file + ENDING;
			}
		},
		load(id) {
			if (!id.startsWith(HIGHLIGHT)) return;
			const file = id.slice(HIGHLIGHT.length, -ENDING.length);
			this.addWatchFile(file);
			const html = highlight(readFileSync(file, 'utf8'), languageOf(file));
			return `export default ${JSON.stringify(html)};`;
		}
	};
}

/**
 * While developing, a library's static files (docs/static/) are served where the built site
 * has them: /<name>/<file>. scripts/build.ts copies them there.
 *
 * @returns {import('vite').Plugin}
 */
function libraryStatic() {
	return {
		name: 'library-static',
		configureServer(server) {
			server.middlewares.use((request, response, next) => {
				const path = decodeURIComponent((request.url ?? '').split('?')[0]);
				const [, name, ...rest] = path.slice(server.config.base.length - 1).split('/');
				const folder = join(content, name ?? '', 'docs/static');
				const file = normalize(join(folder, ...rest));
				if (!name || rest.length === 0 || !file.startsWith(folder + sep)) return next();
				if (!existsSync(file) || !statSync(file).isFile()) return next();
				if (file.endsWith('.svg')) response.setHeader('Content-Type', 'image/svg+xml');
				createReadStream(file).pipe(response);
			});
		}
	};
}

/** @param {string} code @param {string | null | undefined} lang */
const highlightMarkdown = (code, lang) => `{@html \`${escapeSvelte(highlight(code, lang))}\`}`;

const pages = mdsvex({
	extensions: ['.md'],
	highlight: { highlighter: highlightMarkdown },
	rehypePlugins: [scrollTables]
});
// A home page's sections are laid out two to a row (see scripts/lib/rehype.ts).
const homes = mdsvex({
	extensions: ['.md'],
	highlight: { highlighter: highlightMarkdown },
	rehypePlugins: [scrollTables, homeSections]
});
/** Which Markdown file is a library's home sections: the one its manifest names. */
const isHome = (/** @type {string} */ filename) => {
	const name = libraryOf(filename);
	if (!name) return false;
	const folder = filename.replaceAll(sep, '/').includes('/proposed/')
		? join(root, 'proposed', name, 'docs')
		: join(content, name, 'docs');
	const manifest = join(folder, 'docs.json');
	if (!existsSync(manifest)) return false;
	const sections = JSON.parse(readFileSync(manifest, 'utf8')).home?.sections;
	return Boolean(sections) && resolve(folder, sections) === resolve(filename);
};

export default defineConfig({
	plugins: [
		docsData(),
		libraryStatic(),
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte', '.md'],
			preprocess: [
				{
					name: 'markdown',
					markup: (input) =>
						(isHome(input.filename ?? '') ? homes : pages).markup?.(input) ?? undefined
				}
			],
			compilerOptions: {
				// Runes everywhere except in Markdown (mdsvex writes the older component form) and in
				// what is installed.
				runes: ({ filename }) =>
					filename.endsWith('.md') || filename.split(/[/\\]/).includes('node_modules')
						? undefined
						: true
			},
			// 404.html: what a static host serves for an address that has no page.
			adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html', strict: true }),
			paths: {
				base: /** @type {'' | `/${string}`} */ (process.env.BASE_PATH ?? '')
			},
			prerender: {
				// A library's demo and its static files are put beside the pages by scripts/build.ts,
				// not by the prerenderer.
				handleHttpError: ({ path, message }) => {
					const [name, ...rest] = path.slice((process.env.BASE_PATH ?? '').length + 1).split('/');
					if (rest.join('/') === 'demo/') return;
					if (existsSync(join(content, name, 'docs/static', ...rest))) return;
					throw new Error(message);
				}
			}
		})
	],
	server: { port: 5203, strictPort: true },
	optimizeDeps: {
		exclude: demoApps,
		// The libraries' pages are reached through globs: say that they are entries, so what they
		// import is found before the first page is opened, not on the way (a reload in the middle).
		entries: ['src/**/*.{svelte,ts}', 'content/*/docs/**/*.{svelte,md,ts}']
	},
	ssr: { noExternal: demoApps }
});
