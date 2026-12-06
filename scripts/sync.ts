/*
 * Pulls every library's docs into content/, where the site is built from:
 *
 *   content/<name>/docs/        the library's docs folder, as it is in its repository
 *   content/<name>/demo/        its demo app (the manifest's `demo.app`)
 *   content/<name>/generated/   what is made from its sources: the API reference, the pages
 *                               that are a Markdown file of the repository, where it came from
 *
 *   node scripts/sync.ts            # from a checkout beside this one where there is one,
 *                                   # from GitHub otherwise
 *   node scripts/sync.ts --github   # always from GitHub, at the ref in libraries.json
 *   node scripts/sync.ts <name> …   # only these libraries (the others leave content/)
 *
 * The files are copied, never linked: a page compiled inside a library's own checkout would
 * find the library in that checkout, and the site shows the one that is on npm.
 */

import { execFileSync } from 'node:child_process';
import {
	cpSync,
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	rmSync,
	symlinkSync,
	writeFileSync
} from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { readApi } from './lib/api.ts';
import { readManifest, type Manifest } from './lib/manifest.ts';
import { markdownPage } from './lib/markdown.ts';

const site = resolve(import.meta.dirname, '..');
const content = join(site, 'content');

export interface Library {
	/** The library's name, and its address on the site. */
	name: string;
	/** Its repository on GitHub: `owner/name`. */
	repository: string;
	/** The tag, branch or commit the docs are taken from when they come from GitHub. */
	ref: string;
}

/** Where a library's files were taken from, kept beside them for the site and the tests. */
export interface Origin {
	from: 'checkout' | 'github';
	ref: string;
	/** Whether the docs folder is the repository's own, or the one proposed for it here. */
	docs: 'repository' | 'proposed';
	/** The version of the package in the repository, and the one the site has installed. */
	version: string;
	installed: string;
}

const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

export function registry(): Library[] {
	return readJson(join(site, 'libraries.json'));
}

/** The library's checkout on this machine, if there is one. */
export function checkout(library: Library): string | undefined {
	const local = join(site, 'libraries.local.json');
	const named: Record<string, string> = existsSync(local) ? readJson(local) : {};
	const folder = resolve(site, named[library.name] ?? `../${basename(library.repository)}`);
	return existsSync(join(folder, 'package.json')) ? folder : undefined;
}

/**
 * The repository at its ref, fetched as an archive into .cache/ (kept for a tag or a commit).
 * `archives` is where the archives are: GitHub's, unless a test serves its own.
 */
export async function fetched(
	library: Library,
	archives = 'https://codeload.github.com',
	cache = join(site, '.cache')
): Promise<string> {
	const folder = join(cache, library.name, library.ref.replace(/[^\w.-]/g, '_'));
	const pinned = /^[0-9a-f]{40}$/.test(library.ref) || /^v\d/.test(library.ref);
	if (pinned && existsSync(join(folder, 'package.json'))) return folder;
	const url = `${archives}/${library.repository}/tar.gz/${library.ref}`;
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${url} answered ${response.status}`);
	rmSync(folder, { recursive: true, force: true });
	mkdirSync(folder, { recursive: true });
	const archive = `${folder}.tar.gz`;
	writeFileSync(archive, Buffer.from(await response.arrayBuffer()));
	execFileSync('tar', ['-xzf', archive, '-C', folder, '--strip-components=1']);
	rmSync(archive);
	return folder;
}

/** The version of `name` in the repository at `root`: its package is at the root or in packages/. */
function versionIn(root: string, name: string): string | undefined {
	const folders = [root];
	const packages = join(root, 'packages');
	if (existsSync(packages))
		folders.push(...readdirSync(packages).map((each) => join(packages, each)));
	for (const folder of folders) {
		const file = join(folder, 'package.json');
		if (existsSync(file) && readJson(file).name === name) return readJson(file).version;
	}
	return undefined;
}

/** The version of `name` the site has installed, or undefined when it has not. */
function installed(name: string): string | undefined {
	const file = join(site, 'node_modules', name, 'package.json');
	return existsSync(file) ? readJson(file).version : undefined;
}

/** The file of a page in `docs`: Markdown, or Svelte when it is mostly live parts. */
export function pageFile(docs: string, path: string): string | undefined {
	return ['md', 'svelte']
		.map((ending) => `pages/${path || 'index'}.${ending}`)
		.find((file) => existsSync(join(docs, file)));
}

/** Everything the manifest names is there, and everything the docs import is installed. */
function check(manifest: Manifest, docs: string, root: string) {
	const missing: string[] = [];
	const need = (folder: string, file: string | undefined, what: string) => {
		if (file && !existsSync(join(folder, file))) missing.push(`${what}: ${file} is not there`);
	};
	for (const page of manifest.navigation.flatMap((section) => section.pages)) {
		if (page.from) need(root, page.from, `the page "${page.title}"`);
		else if (!pageFile(docs, page.path))
			missing.push(`the page "${page.title}": pages/${page.path || 'index'}.md is not there`);
	}
	need(docs, manifest.icon, 'icon');
	need(docs, manifest.home?.example, 'home.example');
	need(docs, manifest.home?.sections, 'home.sections');
	for (const source of manifest.api ?? []) need(root, source.file, `api "${source.id}"`);
	if (manifest.demo) need(root, join(manifest.demo.app, 'index.html'), 'demo.app');
	for (const name of [manifest.package, ...(manifest.dependencies ?? [])]) {
		if (!installed(name)) missing.push(`${name} is not installed in the site (package.json)`);
	}
	if (missing.length > 0) throw new Error(`${manifest.name}:\n  ${missing.join('\n  ')}`);
}

/**
 * What of a demo app the site leaves behind: what was installed or built in it, its tests, and
 * its own configuration (the site builds it with its own, see scripts/build.ts).
 */
const LEFT_OUT = new Set([
	'node_modules',
	'dist',
	'tests',
	'.vitest',
	'.svelte-kit',
	'vite.config.ts',
	'vite.config.js',
	'tsconfig.json',
	'eslint.config.js',
	'.prettierrc',
	'.gitignore'
]);

/**
 * Pulls one library from the repository at `root` into <into>/<name>/. With `strict`, a
 * repository whose version is not the installed one is refused; otherwise it is only said.
 */
export function pull(
	library: Library,
	root: string,
	{ from, strict, into = content }: { from: Origin['from']; strict: boolean; into?: string }
): Origin {
	const own = join(root, 'docs');
	const proposed = join(site, 'proposed', library.name, 'docs');
	const docs = existsSync(join(own, 'docs.json')) ? own : proposed;
	if (!existsSync(join(docs, 'docs.json')))
		throw new Error(`${library.name}: no docs/docs.json in ${root}, and none proposed here`);
	const manifest = readManifest(docs);
	if (manifest.name !== library.name)
		throw new Error(`${library.name}: its manifest names it "${manifest.name}"`);
	check(manifest, docs, root);

	// The docs describe one version, and the examples run the one on npm: they must be the same.
	const version = versionIn(root, manifest.package);
	const have = installed(manifest.package)!;
	if (!version) throw new Error(`${library.name}: no package ${manifest.package} in ${root}`);
	if (version !== have) {
		const drift = `${library.name}: the repository is at ${version}, the site has ${have} installed`;
		if (strict) throw new Error(drift);
		console.warn(`  ${drift}`);
	}

	const target = join(into, library.name);
	rmSync(target, { recursive: true, force: true });
	cpSync(docs, join(target, 'docs'), { recursive: true });
	if (manifest.demo) {
		cpSync(join(root, manifest.demo.app), join(target, 'demo'), {
			recursive: true,
			filter: (file) => !LEFT_OUT.has(basename(file))
		});
		// The examples import the demo app's controls by its package name (`<app>/ui`): it is
		// linked where a file of content/ finds it, as a package of a workspace would be.
		const link = join(into, 'node_modules', readJson(join(target, 'demo/package.json')).name);
		mkdirSync(dirname(link), { recursive: true });
		rmSync(link, { recursive: true, force: true });
		symlinkSync(relative(dirname(link), join(target, 'demo')), link);
	}

	const generated = join(target, 'generated');
	mkdirSync(join(generated, 'pages'), { recursive: true });
	writeFileSync(
		join(generated, 'api.json'),
		JSON.stringify(readApi(root, manifest.api ?? []), null, '\t')
	);
	const blob = `${manifest.repository}/blob/${manifest.branch ?? 'main'}`;
	for (const page of manifest.navigation.flatMap((section) => section.pages)) {
		if (!page.from) continue;
		const file = join(generated, 'pages', `${page.path || 'index'}.html`);
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, markdownPage(join(root, page.from), blob));
	}
	const origin: Origin = {
		from,
		ref: library.ref,
		docs: docs === own ? 'repository' : 'proposed',
		version,
		installed: have
	};
	writeFileSync(join(generated, 'origin.json'), JSON.stringify(origin, null, '\t'));
	return origin;
}

/**
 * Pulls every library of libraries.json, or only those named in `only`. With `github`, never
 * from a checkout.
 */
export async function sync({ github = false, only = [] as string[] } = {}) {
	const names = new Set<string>();
	for (const library of registry()) {
		if (only.length > 0 && !only.includes(library.name)) continue;
		const local = github ? undefined : checkout(library);
		const root = local ?? (await fetched(library));
		// A checkout may be ahead of the release while it is worked on; what goes out may not.
		const origin = pull(library, root, { from: local ? 'checkout' : 'github', strict: !local });
		names.add(library.name);
		const where = local ? `the checkout ${root}` : `${library.repository} at ${library.ref}`;
		const whose =
			origin.docs === 'proposed' ? ' (docs: proposed/, the repository has none yet)' : '';
		console.log(`${library.name} ${origin.version}: from ${where}${whose}`);
	}
	// A library that left the list leaves the site (node_modules holds the links to the demo apps).
	for (const name of existsSync(content) ? readdirSync(content) : []) {
		if (!names.has(name) && name !== 'node_modules')
			rmSync(join(content, name), { recursive: true, force: true });
	}
}

if (import.meta.main) {
	const args = process.argv.slice(2);
	await sync({
		github: args.includes('--github'),
		only: args.filter((arg) => !arg.startsWith('--'))
	});
}
