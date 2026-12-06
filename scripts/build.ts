/*
 * Builds the whole site into build/, one folder of static files for any static host:
 *
 *   /                      the list of libraries
 *   /<name>/               a library's home, /<name>/docs/… its pages
 *   /<name>/demo/          its demo app, built here from its own sources
 *   /<name>/<file>         its static files (docs/static/)
 *   /schema/…              the schema of a library's manifest
 *   /sitemap.xml           every page but the demos, for search engines
 *
 *   node scripts/build.ts            # the docs from checkouts beside this one, or GitHub
 *   node scripts/build.ts --github   # always from GitHub, as a published build is made
 *   node scripts/build.ts <name> …   # only these libraries
 *
 * The site is made to be served from the root of a host; BASE_PATH (like `/docs`) changes that.
 * Every library, in the pages and in the demos alike, is the package installed from npm.
 */

import { svelte } from '@sveltejs/vite-plugin-svelte';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import { registry, sync } from './sync.ts';

const site = resolve(import.meta.dirname, '..');
const out = join(site, 'build');
const base = process.env.BASE_PATH ?? '';

const args = process.argv.slice(2);
await sync({
	github: args.includes('--github'),
	only: args.filter((arg) => !arg.startsWith('--'))
});

// The pages (vite.config.js; SvelteKit prerenders every one into build/).
execFileSync(process.execPath, [join(site, 'node_modules/vite/bin/vite.js'), 'build'], {
	cwd: site,
	stdio: 'inherit'
});

for (const { name } of registry()) {
	const statics = join(site, 'content', name, 'docs/static');
	if (existsSync(statics)) cpSync(statics, join(out, name), { recursive: true });

	// The demo is the library's own example app, built as it stands: its imports of the library
	// find the package the site has installed.
	const demo = join(site, 'content', name, 'demo');
	if (!existsSync(join(demo, 'index.html'))) continue;
	await build({
		configFile: false,
		root: demo,
		base: `${base}/${name}/demo/`,
		logLevel: 'warn',
		plugins: [svelte({ configFile: false, compilerOptions: { runes: true } })],
		build: { outDir: join(out, name, 'demo'), emptyOutDir: true }
	});
}

// No Jekyll on GitHub Pages: the files are served as they are (it would leave out _app/).
writeFileSync(join(out, '.nojekyll'), '');
console.log(`Built the site into ${out}, to be served under ${base || '/'}.`);
