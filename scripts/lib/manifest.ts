/*
 * A library's manifest (docs/docs.json): its shape, and the check against the schema the site
 * publishes (static/schema/docs.schema.json, served at /schema/docs.schema.json).
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Ajv } from 'ajv';

export interface DocPage {
	path: string;
	title: string;
	summary: string;
	from?: string;
}

export interface DocSection {
	title: string;
	pages: DocPage[];
}

export type ApiSource =
	| { id: string; class: string; file: string; sections?: boolean; firstSection?: string }
	| { id: string; components: true; file: string };

export interface Manifest {
	standard: 1;
	name: string;
	tagline: string;
	description: string;
	package: string;
	repository: string;
	branch?: string;
	license?: string;
	icon?: string;
	notice?: { title: string; text: string };
	home?: { lead: string; start?: string; example?: string; caption?: string; sections?: string };
	navigation: DocSection[];
	api?: ApiSource[];
	demo?: { app: string };
	dependencies?: string[];
}

const schema = JSON.parse(
	readFileSync(join(import.meta.dirname, '../../static/schema/docs.schema.json'), 'utf8')
);
const validate = new Ajv({ allErrors: true }).compile(schema);

/** What is wrong with `manifest`, one line per fault; empty when it follows the standard. */
export function faults(manifest: unknown): string[] {
	if (validate(manifest)) {
		const paths = (manifest as Manifest).navigation.flatMap((section) =>
			section.pages.map((page) => page.path)
		);
		const twice = paths.filter((path, at) => paths.indexOf(path) !== at);
		return twice.map((path) => `navigation: the path "${path}" is there twice`);
	}
	return (validate.errors ?? []).map(
		(error) => `${error.instancePath || '(the manifest)'}: ${error.message}`
	);
}

/** The manifest in `docs`, or an error that says what is wrong with it. */
export function readManifest(docs: string): Manifest {
	const file = join(docs, 'docs.json');
	const manifest = JSON.parse(readFileSync(file, 'utf8'));
	const wrong = faults(manifest);
	if (wrong.length > 0)
		throw new Error(`${file} does not follow the standard:\n  ${wrong.join('\n  ')}`);
	return manifest as Manifest;
}
