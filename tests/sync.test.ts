import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
	cpSync,
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	realpathSync,
	writeFileSync
} from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { ApiEntry } from '../scripts/lib/api.ts';
import { fetched, pull, type Library } from '../scripts/sync.ts';

/*
 * scripts/sync.ts on a made-up library (tests/fixtures/library), pulled into a folder of the
 * test's own: nothing of the site's content/ is touched, and nothing leaves the machine.
 */

const fixture = join(import.meta.dirname, 'fixtures/library');
const library: Library = { name: 'fixture', repository: 'example/fixture', ref: 'v1.0.0' };
const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
const installed: string = readJson(
	join(import.meta.dirname, '../node_modules/marked/package.json')
).version;

/** A copy of the fixture to change, with the version of its package set. */
function repository(version = installed): string {
	const root = mkdtempSync(join(tmpdir(), 'docs-fixture-'));
	cpSync(fixture, root, { recursive: true });
	const file = join(root, 'package.json');
	writeFileSync(file, JSON.stringify({ ...readJson(file), version }));
	// As a checkout that was worked in has it: something installed inside the demo app.
	mkdirSync(join(root, 'examples/app/node_modules/junk'), { recursive: true });
	writeFileSync(join(root, 'examples/app/node_modules/junk/index.js'), '');
	return root;
}

const into = () => mkdtempSync(join(tmpdir(), 'docs-content-'));

test('a library is pulled: its docs, its demo app without what was installed in it, and where it came from', () => {
	const content = into();
	const origin = pull(library, repository(), { from: 'github', strict: true, into: content });
	assert.deepEqual(origin, {
		from: 'github',
		ref: 'v1.0.0',
		docs: 'repository',
		version: installed,
		installed
	});
	const at = (file: string) => join(content, 'fixture', file);
	for (const file of ['docs/docs.json', 'docs/pages/index.md', 'docs/static/favicon.svg']) {
		assert.ok(existsSync(at(file)), `${file} was not pulled`);
	}
	assert.ok(existsSync(at('demo/index.html')));
	assert.ok(existsSync(at('demo/src/ui/index.ts')));
	assert.equal(existsSync(at('demo/node_modules')), false, 'what was installed came along');
	assert.equal(existsSync(at('demo/vite.config.ts')), false, 'the demo’s own config came along');
	assert.deepEqual(readJson(at('generated/origin.json')), origin);
	// The examples find the demo app by its package name.
	assert.equal(realpathSync(join(content, 'node_modules/fixture-app')), realpathSync(at('demo')));
});

test('the API is read from the source: public members, under their sections, with their comments', () => {
	const content = into();
	pull(library, repository(), { from: 'github', strict: true, into: content });
	const api: Record<string, ApiEntry> = readJson(join(content, 'fixture/generated/api.json'));
	const thing = api.Thing;
	assert.ok(thing.kind === 'class');
	assert.deepEqual(
		thing.groups.map((group) => [group.title, group.members.map((member) => member.name)]),
		[
			['State', ['name']],
			['Reading', ['say']],
			['Writing', ['rename']]
		]
	);
	const say = thing.groups[1].members[0];
	assert.deepEqual(say.doc, ['Says the name.', 'A second paragraph, with a &lt;tag&gt;.']);
	assert.match(say.signature, /^<pre class="shiki/);
	assert.match(say.signature.replace(/<[^>]+>/g, ''), /^say\(loud = false\): string$/);
	assert.deepEqual(thing.groups[0].members[0].doc, [
		'The thing’s name, as <code>text</code>.'.replace('’', "'")
	]);
	// Without sections, one group with no title.
	const flat = api.Flat;
	assert.ok(flat.kind === 'class');
	assert.deepEqual(
		flat.groups.map((group) => group.title),
		['']
	);
	assert.deepEqual(api.components, {
		kind: 'components',
		components: [{ name: 'Box', doc: ['a box around what it is given.'] }]
	});
});

test('a page that is a Markdown file of the repository: no title of its own, links to GitHub, tables that scroll', () => {
	const content = into();
	pull(library, repository(), { from: 'github', strict: true, into: content });
	const html = readFileSync(join(content, 'fixture/generated/pages/features.html'), 'utf8');
	assert.doesNotMatch(html, /<h1/);
	assert.match(html, /href="https:\/\/github\.com\/example\/fixture\/blob\/main\/src\/thing\.ts"/);
	assert.match(html, /href="https:\/\/example\.com"/);
	assert.match(html, /<div class="table-scroll"><table>/);
});

test('a repository at another version than the installed package is refused when it goes out, and only said from a checkout', () => {
	const root = repository('99.0.0');
	assert.throws(
		() => pull(library, root, { from: 'github', strict: true, into: into() }),
		/the repository is at 99\.0\.0, the site has .+ installed/
	);
	const origin = pull(library, root, { from: 'checkout', strict: false, into: into() });
	assert.equal(origin.version, '99.0.0');
});

test('a manifest that names what is not there is refused, and says what is missing', () => {
	const root = repository();
	const file = join(root, 'docs/docs.json');
	const manifest = readJson(file);
	manifest.navigation[0].pages.push({ path: 'gone', title: 'Gone', summary: 'Not there.' });
	manifest.dependencies = ['not-a-package-anyone-installed'];
	writeFileSync(file, JSON.stringify(manifest));
	assert.throws(
		() => pull(library, root, { from: 'github', strict: true, into: into() }),
		(error: Error) =>
			/the page "Gone": pages\/gone\.md is not there/.test(error.message) &&
			/not-a-package-anyone-installed is not installed in the site/.test(error.message)
	);
});

test('a manifest that does not follow the standard is refused', () => {
	const root = repository();
	const file = join(root, 'docs/docs.json');
	writeFileSync(file, JSON.stringify({ ...readJson(file), colour: 'red' }));
	assert.throws(
		() => pull(library, root, { from: 'github', strict: true, into: into() }),
		/does not follow the standard/
	);
});

test('a repository is fetched as an archive at its ref, and a ref that is not there says so', async () => {
	// The archive as GitHub makes it: one folder, named after the repository and the ref.
	const made = mkdtempSync(join(tmpdir(), 'docs-archive-'));
	cpSync(fixture, join(made, 'fixture-1.0.0'), { recursive: true });
	execFileSync('tar', ['-czf', join(made, 'archive.tar.gz'), '-C', made, 'fixture-1.0.0']);
	const asked: string[] = [];
	const server = createServer((request, response) => {
		asked.push(request.url ?? '');
		if (request.url === '/example/fixture/tar.gz/v1.0.0') {
			response.end(readFileSync(join(made, 'archive.tar.gz')));
		} else {
			response.statusCode = 404;
			response.end();
		}
	});
	await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
	const address = server.address();
	assert.ok(address && typeof address === 'object');
	const archives = `http://127.0.0.1:${address.port}`;
	const cache = mkdtempSync(join(tmpdir(), 'docs-cache-'));
	try {
		const root = await fetched(library, archives, cache);
		assert.ok(existsSync(join(root, 'docs/docs.json')));
		assert.ok(existsSync(join(root, 'src/thing.ts')));
		// A tag does not change: the second time it is taken from the cache.
		await fetched(library, archives, cache);
		assert.deepEqual(asked, ['/example/fixture/tar.gz/v1.0.0']);
		await assert.rejects(
			() => fetched({ ...library, ref: 'v9.9.9' }, archives, cache),
			/tar\.gz\/v9\.9\.9 answered 404/
		);
	} finally {
		server.close();
	}
});
