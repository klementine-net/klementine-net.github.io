import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { faults, readManifest } from '../scripts/lib/manifest.ts';
import { pageFile } from '../scripts/sync.ts';

/*
 * The standard (STANDARD.md) as the schema enforces it, and the docs folders proposed for
 * the libraries (proposed/) held against it.
 */

const proposed = join(import.meta.dirname, '../proposed');
const fixture = join(import.meta.dirname, 'fixtures/library/docs');
const good = () => JSON.parse(readFileSync(join(fixture, 'docs.json'), 'utf8'));

test('a manifest that follows the standard has no faults', () => {
	assert.deepEqual(faults(good()), []);
});

test('what the standard does not know is a fault, so a mistyped key cannot pass unseen', () => {
	assert.match(faults({ ...good(), tagLine: 'x' }).join('\n'), /additional properties/);
	const withoutPackage = good();
	delete withoutPackage.package;
	assert.match(faults(withoutPackage).join('\n'), /required property 'package'/);
	assert.match(faults({ ...good(), standard: 2 }).join('\n'), /\/standard/);
});

test('a name is an address: lowercase, and none of the site’s own folders', () => {
	for (const name of ['Svelte-Draw', 'svelte draw', 'schema', 'docs', '_app', '']) {
		assert.notDeepEqual(faults({ ...good(), name }), [], `"${name}" was taken for a name`);
	}
	assert.deepEqual(faults({ ...good(), name: 'svelte-draw' }), []);
});

test('a page’s path has no slashes at its ends, and is there once', () => {
	const withPage = (path: string) => {
		const manifest = good();
		manifest.navigation[0].pages.push({ path, title: 'More', summary: 'More.' });
		return faults(manifest);
	};
	assert.deepEqual(withPage('more'), []);
	assert.deepEqual(withPage('more/deep'), []);
	assert.notDeepEqual(withPage('/more'), []);
	assert.notDeepEqual(withPage('more/'), []);
	assert.match(withPage('guide').join('\n'), /the path "guide" is there twice/);
});

test('the reference is read from a class or from an entry’s components, never from both', () => {
	const withApi = (source: object) => faults({ ...good(), api: [source] });
	assert.deepEqual(withApi({ id: 'A', class: 'A', file: 'a.ts' }), []);
	assert.deepEqual(withApi({ id: 'A', components: true, file: 'a.ts' }), []);
	assert.notDeepEqual(withApi({ id: 'A', class: 'A', components: true, file: 'a.ts' }), []);
	assert.notDeepEqual(withApi({ id: 'A', class: 'A' }), []);
});

test('each proposed docs folder follows the standard, and has a file for every page it lists', () => {
	const names = readdirSync(proposed).filter((name) =>
		existsSync(join(proposed, name, 'docs/docs.json'))
	);
	assert.deepEqual(names, ['svelte-draw', 'svelte-sheet']);
	for (const name of names) {
		const docs = join(proposed, name, 'docs');
		const manifest = readManifest(docs);
		assert.equal(manifest.name, name);
		for (const page of manifest.navigation.flatMap((section) => section.pages)) {
			if (!page.from) assert.ok(pageFile(docs, page.path), `${name}: no file for "${page.title}"`);
		}
		// A docs folder is no package: its files find `#docs` through the site's own package.json.
		assert.equal(existsSync(join(docs, 'package.json')), false);
	}
});
