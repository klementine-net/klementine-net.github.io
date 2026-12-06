/*
 * Makes the part of a proposed docs folder (proposed/<name>/docs) that can be made by rule,
 * from the site a library has in its own repository today (<checkout>/site):
 *
 *   site/src/routes/docs/<path>/+page.md   ->  pages/<path>.md      (pages/index.md for the first)
 *   site/src/lib/examples/**               ->  examples/**
 *   site/src/lib/home-*.ts                 ->  examples/home-*.ts
 *   site/static/*                          ->  static/*
 *
 * A Markdown page's only change is where the warning comes from: `<Notice />` of `#docs`. The
 * rest of a docs folder is written by hand (proposed/README.md lists it) and is left alone
 * here. Nothing in the library's checkout is touched.
 *
 *   node scripts/propose.ts
 *
 * This script goes when the libraries carry their docs folders themselves.
 */

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { checkout, registry } from './sync.ts';

const site = resolve(import.meta.dirname, '..');

/** Every file below `folder`, as paths from it. */
function files(folder: string): string[] {
	if (!existsSync(folder)) return [];
	return readdirSync(folder, { recursive: true, withFileTypes: true })
		.filter((entry) => entry.isFile())
		.map((entry) => relative(folder, join(entry.parentPath, entry.name)));
}

for (const library of registry()) {
	const root = checkout(library);
	if (!root || !existsSync(join(root, 'site'))) {
		console.log(`${library.name}: no checkout with a site/ here, nothing made`);
		continue;
	}
	const from = join(root, 'site');
	const docs = join(site, 'proposed', library.name, 'docs');
	let made = 0;
	const write = (file: string, text: string) => {
		mkdirSync(dirname(join(docs, file)), { recursive: true });
		writeFileSync(join(docs, file), text);
		made++;
	};

	const routes = join(from, 'src/routes/docs');
	for (const file of files(routes).filter((each) => each.endsWith('+page.md'))) {
		const path = dirname(file) === '.' ? 'index' : dirname(file);
		const text = readFileSync(join(routes, file), 'utf8')
			.replace(
				/import EarlyNotice from '#lib\/components\/early-notice\.svelte';/,
				"import { Notice } from '#docs';"
			)
			.replaceAll('<EarlyNotice />', '<Notice />');
		write(`pages/${path}.md`, text);
	}
	for (const file of files(join(from, 'src/lib/examples'))) {
		write(`examples/${file}`, readFileSync(join(from, 'src/lib/examples', file), 'utf8'));
	}
	for (const file of files(join(from, 'src/lib')).filter((each) =>
		/^home-[\w-]+\.ts$/.test(each)
	)) {
		write(`examples/${file}`, readFileSync(join(from, 'src/lib', file), 'utf8'));
	}
	for (const file of files(join(from, 'static'))) {
		mkdirSync(dirname(join(docs, 'static', file)), { recursive: true });
		cpSync(join(from, 'static', file), join(docs, 'static', file));
		made++;
	}
	console.log(`${library.name}: ${made} files made in proposed/${library.name}/docs`);
}
