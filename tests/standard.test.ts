import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { faults } from '../scripts/lib/manifest.ts';

/*
 * The standard (STANDARD.md) as the schema enforces it. The libraries' own docs folders are
 * held against it when they are pulled (scripts/sync.ts) and in tests/content.test.ts.
 */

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
