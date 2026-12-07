import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve, sep } from 'node:path';
import type { Manifest } from '../scripts/lib/manifest.ts';
import { pageFile, registry, type Origin } from '../scripts/sync.ts';

/*
 * What was pulled into content/ (run `pnpm sync` first), held against the two promises of the
 * standard: a library's docs import nothing but what the standard allows, and the library they
 * run is the package installed from npm, never a checkout.
 */

const site = join(import.meta.dirname, '..');
const content = join(site, 'content');
const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

const libraries = registry().map(({ name }) => {
	const folder = join(content, name);
	if (!existsSync(join(folder, 'docs/docs.json')))
		throw new Error(`content/${name} is missing: run \`pnpm sync\` first.`);
	const manifest: Manifest = readJson(join(folder, 'docs/docs.json'));
	const origin: Origin = readJson(join(folder, 'generated/origin.json'));
	const demo: string | undefined = manifest.demo
		? readJson(join(folder, 'demo/package.json')).name
		: undefined;
	return { name, folder, manifest, origin, demo };
});

/** Every file below `folder` with one of the endings, as whole paths. */
function files(folder: string, endings: string[]): string[] {
	return readdirSync(folder, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile() && endings.some((ending) => entry.name.endsWith(ending)))
		.map((entry) => join(entry.parentPath, entry.name));
}

/** What a file imports. Of a page, only its script: the code it shows is words, not imports. */
function imports(file: string): string[] {
	let text = readFileSync(file, 'utf8');
	if (file.endsWith('.css')) {
		return [...text.matchAll(/@import\s+['"]([^'"]+)['"]/g)].map((match) => match[1]);
	}
	if (file.endsWith('.md')) text = text.replace(/^```[\s\S]*?^```/gm, '');
	if (!file.endsWith('.ts')) {
		text = [...text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
	}
	return [
		...text.matchAll(/(?:^|\n)\s*(?:import|export)\s[^'"]*?\sfrom\s+['"]([^'"]+)['"]/g),
		...text.matchAll(/(?:^|\n)\s*import\s+['"]([^'"]+)['"]/g),
		...text.matchAll(/\bimport\(\s*['"]([^'"]+)['"]\s*\)/g)
	].map((match) => match[1]);
}

const isOf = (source: string, name: string) => source === name || source.startsWith(`${name}/`);

test('a library’s docs import only what the standard allows', () => {
	// Counted over every library: one whose pages are plain Markdown imports next to nothing.
	let seen = 0;
	for (const { name, folder, manifest, demo } of libraries) {
		const docs = join(folder, 'docs');
		const packages = [manifest.package, ...(manifest.dependencies ?? []), 'svelte'];
		if (demo) packages.push(demo);
		for (const file of files(docs, ['.md', '.svelte', '.ts', '.css'])) {
			for (const source of imports(file)) {
				seen++;
				const where = `${name}: ${relative(docs, file)} imports ${source}`;
				if (source.startsWith('.')) {
					const target = resolve(dirname(file), source.replace(/\?highlight$/, ''));
					assert.ok(target.startsWith(docs + sep), `${where}, which is outside its docs folder`);
					assert.ok(existsSync(target), `${where}, which is not there`);
				} else {
					assert.ok(
						source === '#docs' || source === '#api' || packages.some((each) => isOf(source, each)),
						`${where}, which the standard does not allow`
					);
				}
			}
		}
	}
	assert.ok(seen >= 20, `only ${seen} imports were read, the reading is broken`);
});

test('a demo app imports the library, what its manifest names, and its own files', () => {
	for (const { name, folder, manifest } of libraries) {
		if (!manifest.demo) continue;
		const app = join(folder, 'demo');
		const packages = [manifest.package, ...(manifest.dependencies ?? []), 'svelte'];
		for (const file of files(join(app, 'src'), ['.svelte', '.ts', '.css'])) {
			for (const source of imports(file)) {
				if (source.startsWith('.')) continue;
				assert.ok(
					packages.some((each) => isOf(source, each)),
					`${name}: demo/${relative(app, file)} imports ${source}, which its manifest does not name`
				);
			}
		}
	}
});

test('the library an example runs is the package installed from npm, in the docs and in the demo', () => {
	for (const { name, folder, manifest, origin } of libraries) {
		for (const from of ['docs/examples', 'demo/src']) {
			if (!existsSync(join(folder, from))) continue;
			const found = createRequire(join(folder, from, 'file.js')).resolve(
				`${manifest.package}/package.json`
			);
			const real = realpathSync(found);
			assert.ok(
				real.startsWith(join(site, 'node_modules/.pnpm') + sep),
				`${name}: ${from} finds ${manifest.package} at ${real}, not in the site's install`
			);
			assert.equal(readJson(real).version, origin.installed);
		}
		assert.equal(origin.version, origin.installed, `${name}: the docs are for another version`);
	}
});

test('a library’s docs folder has a file for every page it lists, and is no package', () => {
	for (const { name, folder, manifest } of libraries) {
		const docs = join(folder, 'docs');
		assert.equal(manifest.name, name);
		for (const page of manifest.navigation.flatMap((section) => section.pages)) {
			if (!page.from) assert.ok(pageFile(docs, page.path), `${name}: no file for "${page.title}"`);
		}
		// A docs folder is no package: its files find `#docs` through the site's own package.json.
		assert.equal(existsSync(join(docs, 'package.json')), false);
	}
});
