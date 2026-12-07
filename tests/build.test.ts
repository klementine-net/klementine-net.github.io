import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import type { Manifest } from '../scripts/lib/manifest.ts';
import { registry } from '../scripts/sync.ts';

/*
 * The built site, read as files (run `pnpm build` first; no browser). Above all: every address
 * of the sites it replaces is still there. tests/fixtures/live-sites.json is the list of the
 * files those three sites serve, as their branches had them on the day it says.
 */

const site = join(import.meta.dirname, '..');
const build = join(site, 'build');
if (!existsSync(join(build, 'index.html'))) throw new Error('build/ is missing: run `pnpm build`.');

const readJson = (file: string) => JSON.parse(readFileSync(file, 'utf8'));
const live: { sites: { base: string; repository: string; files: string[] }[] } = readJson(
	join(import.meta.dirname, 'fixtures/live-sites.json')
);

/**
 * The addresses of the old sites that the one site does not have, each with the reason. A
 * file of an old site that is neither in the build nor named here fails the test.
 */
export const CHANGED: { of: 'library' | 'front'; file: RegExp; why: string }[] = [
	{
		of: 'library',
		file: /^_app\/immutable\//,
		why: 'the hashed scripts and styles of one build: they get a new name with every build, as they did before, and only the pages of that build ask for them'
	},
	{
		of: 'library',
		file: /^demo\/assets\//,
		why: 'the same for a demo: the hashed files of one build of it'
	},
	{
		of: 'library',
		file: /^_app\/version\.json$/,
		why: 'one site has one version file, at /_app/version.json'
	},
	{
		of: 'library',
		file: /^404\.html$/,
		why: 'one site has one page for an address with no page, /404.html; below a library it shows that library’s way back'
	},
	{ of: 'library', file: /^\.nojekyll$/, why: 'one site has one, at /.nojekyll' },
	{
		of: 'library',
		file: /^docs\/[\w-]+\/__data\.json$/,
		why: 'the data of a page that was read on a server when the old site was built; a page now takes it by an import, so none is written. Only the old site’s own script asked for these files'
	},
	{
		of: 'front',
		file: /^README\.md$/,
		why: 'the README of the front page’s repository, which was served only because it lay beside the page'
	}
];

/** Every page of the built site: its file below `build`, and its HTML. Demos are apps of their own. */
function pages(dir = build): [file: string, html: string][] {
	return readdirSync(dir).flatMap((name): [string, string][] => {
		const file = join(dir, name);
		if (statSync(file).isDirectory()) return name === 'demo' || name === '_app' ? [] : pages(file);
		// 404.html is an empty shell: the page for an address with no page is drawn in the browser.
		if (!name.endsWith('.html') || name === '404.html') return [];
		return [[relative(build, file), readFileSync(file, 'utf8')]];
	});
}

const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

test('every address of the sites this one replaces is in the build, or is named with its reason', () => {
	const missing: string[] = [];
	const changed = new Map<string, number>();
	let kept = 0;
	for (const { base, files } of live.sites) {
		for (const file of files) {
			const reason = CHANGED.find(
				(each) => each.of === (base ? 'library' : 'front') && each.file.test(file)
			);
			// (A hashed file can be there all the same: a font has the name its bytes give it.)
			if (reason) changed.set(reason.why, (changed.get(reason.why) ?? 0) + 1);
			else if (existsSync(join(build, base, file))) kept++;
			else missing.push(`${base}/${file}`);
		}
	}
	assert.deepEqual(missing, [], 'addresses of the live sites that the build does not have');
	// Every page a person can have a link to is kept: the homes, the docs pages, the demos, the
	// pictures and icons, the front page and its CNAME. svelte-draw: home + 9 pages + demo + 2
	// files; svelte-sheet: the same with 10 pages; the front page's 4.
	assert.equal(kept, 31);
	// Each reason is used, so the list above names nothing that is not so.
	assert.equal(changed.size, CHANGED.length);
});

test('every page of the old sites is a page of the new one at the same address, with the same title', () => {
	for (const { name } of registry()) {
		const manifest: Manifest = readJson(join(site, 'content', name, 'docs/docs.json'));
		const titles = manifest.navigation.flatMap((section) => section.pages);
		// A library whose old site this one replaces keeps every page that site had, and lists no
		// other; a library that had none has the pages its manifest lists.
		const old = live.sites.find((each) => each.base === `/${name}`);
		if (old) {
			const before = old.files.filter((file) => /^docs\/(?:[\w-]+\/)?index\.html$/.test(file));
			assert.equal(titles.length, before.length, `${name}: as many pages as its old site had`);
		}
		for (const page of titles) {
			const file = join(build, name, 'docs', page.path, 'index.html');
			assert.ok(existsSync(file), `${name}: /docs/${page.path}/ is not built`);
			const html = readFileSync(file, 'utf8');
			assert.ok(html.includes(`<title>${page.title} · ${name}</title>`), `${file}: its title`);
			assert.ok(html.includes(`<h1>${page.title}</h1>`), `${file}: its heading`);
		}
		assert.ok(existsSync(join(build, name, 'demo/index.html')), `${name}: no demo`);
	}
});

test('a link inside the site leads to a file that is there', () => {
	let followed = 0;
	for (const [file, html] of pages()) {
		for (const href of hrefs(html)) {
			if (/^(?:[a-z]+:|#)/.test(href)) continue;
			const path = href.split('#')[0];
			const target = join(build, dirname(file), path);
			const found = path.endsWith('/') ? join(target, 'index.html') : target;
			assert.ok(existsSync(found), `${file} links to ${href}, and ${found} is not there`);
			followed++;
		}
	}
	assert.ok(followed > 500, `only ${followed} links were followed`);
});

test('every documentation page says where to change it: its file in the library’s repository', () => {
	for (const { name } of registry()) {
		const manifest: Manifest = readJson(join(site, 'content', name, 'docs/docs.json'));
		const edit = `${manifest.repository}/edit/main/`;
		const docs = pages().filter(([file]) => file.startsWith(`${name}/docs/`));
		assert.equal(docs.length, manifest.navigation.flatMap((section) => section.pages).length);
		for (const [file, html] of docs) {
			const links = hrefs(html).filter((href) => href.startsWith(edit));
			assert.equal(links.length, 1, `${file} has ${links.length} links to edit it`);
			const source = links[0].slice(edit.length);
			// A page of the docs folder, or the file of the repository the page is made from.
			if (source.startsWith('docs/')) {
				assert.ok(
					existsSync(join(site, 'content', name, source)),
					`${file} points at ${source}, which was not pulled`
				);
			} else {
				const page = manifest.navigation
					.flatMap((section) => section.pages)
					.find((each) => each.from === source);
				assert.ok(page, `${file} points at ${source}, which no page is made from`);
			}
		}
	}
});

test('a library’s pages name its own repository and no other library’s', () => {
	const repositories = new Map<string, string>(
		registry().map(({ name }) => [
			name,
			(readJson(join(site, 'content', name, 'docs/docs.json')) as Manifest).repository
		])
	);
	for (const [file, html] of pages()) {
		const name = file.split('/')[0];
		const own = repositories.get(name);
		if (!own) continue;
		assert.ok(hrefs(html).includes(own), `${file} has no link to its repository`);
		for (const [other, repository] of repositories) {
			if (other === name) continue;
			// The header's list of libraries leads to the other library's home, never to its code.
			assert.ok(
				!hrefs(html).some((href) => href.startsWith(repository)),
				`${file} links to the repository of ${other}`
			);
		}
	}
});

test('the front page lists every library, and the schema of a manifest is published', () => {
	const front = readFileSync(join(build, 'index.html'), 'utf8');
	for (const { name } of registry()) {
		const manifest: Manifest = readJson(join(site, 'content', name, 'docs/docs.json'));
		assert.ok(hrefs(front).includes(`./${name}/`), `the front page does not lead to ${name}`);
		assert.ok(
			front.includes(manifest.description.replace(/'/g, '&#39;')),
			`${name}: its description`
		);
	}
	const schema = readJson(join(build, 'schema/docs.schema.json'));
	assert.equal(schema.$id, 'https://docs.klementine.net/schema/docs.schema.json');
	assert.equal(readFileSync(join(build, 'CNAME'), 'utf8'), 'docs.klementine.net');
});

test('the sitemap lists every page but the demos, and robots.txt leads to it', () => {
	const sitemap = readFileSync(join(build, 'sitemap.xml'), 'utf8');
	const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
	const built = pages().map(
		([file]) =>
			`https://docs.klementine.net/${file.replaceAll('\\', '/').replace(/index\.html$/, '')}`
	);
	assert.deepEqual(listed.sort(), built.sort());
	assert.ok(
		readFileSync(join(build, 'robots.txt'), 'utf8').includes(
			'\nSitemap: https://docs.klementine.net/sitemap.xml\n'
		)
	);
});

test('a build made here counts no visits: the counter is the publish step’s', () => {
	for (const [file, html] of pages()) {
		assert.ok(!html.includes('cloudflareinsights'), `${file} has the visit counter`);
	}
});
