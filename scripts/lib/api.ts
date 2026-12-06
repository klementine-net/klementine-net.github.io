/*
 * The API reference of a library, read from its source: the public members of a class with
 * their documentation comments, and the components an entry file exports with the comment at
 * the top of each. So a reference cannot drift from the code: it is the code.
 *
 * What to read is declared in the library's manifest (`api`, see STANDARD.md).
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import ts from 'typescript';
import { highlight } from './highlight.ts';
import type { ApiSource } from './manifest.ts';

export interface ApiMember {
	name: string;
	/** The signature, highlighted. */
	signature: string;
	/** The documentation comment, as paragraphs of HTML (`code` in backticks marked up). */
	doc: string[];
}

export interface ApiGroup {
	/** The section the members stand in; empty when the class is not divided into sections. */
	title: string;
	members: ApiMember[];
}

export type ApiEntry =
	| { kind: 'class'; name: string; groups: ApiGroup[] }
	| { kind: 'components'; components: { name: string; doc: string[] }[] };

/** Plain text as HTML, with what is in backticks as code. */
function inline(text: string): string {
	const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
}

/** A comment's text as paragraphs, without the `*` and without `@example` and on. */
function paragraphs(comment: string, lead?: RegExp): string[] {
	return comment
		.split('\n')
		.map((line) => line.replace(/^\s*\* ?/, ''))
		.join('\n')
		.split(/\n\s*@\w+/)[0]
		.trim()
		.split(/\n\s*\n/)
		.map((paragraph) => {
			const text = paragraph.replace(/\s*\n\s*/g, ' ').trim();
			return inline(lead ? text.replace(lead, '') : text);
		})
		.filter(Boolean);
}

/** The documentation comment right above `node`. */
function docOf(node: ts.Node, text: string): string[] {
	const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [];
	const doc = ranges
		.map((range) => text.slice(range.pos, range.end))
		.filter((comment) => comment.startsWith('/**'))
		.at(-1);
	return doc ? paragraphs(doc.replace(/^\/\*\*/, '').replace(/\*\/$/, '')) : [];
}

/** The section a member opens: a `// ── Name ──` comment above it. */
function sectionOf(node: ts.Node, text: string): string | undefined {
	const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [];
	for (const range of ranges) {
		const match = /\/\/ ── ([^─]+?) ─/.exec(text.slice(range.pos, range.end));
		if (match) return match[1].trim();
	}
	return undefined;
}

function isPublic(member: ts.ClassElement): boolean {
	if (!member.name || ts.isPrivateIdentifier(member.name)) return false;
	if (ts.isConstructorDeclaration(member)) return false;
	const flags = ts.getCombinedModifierFlags(member as ts.Declaration);
	return !(flags & ts.ModifierFlags.Private) && !(flags & ts.ModifierFlags.Protected);
}

/**
 * The public members of `className` in `file`. With `sections`, they are grouped by the
 * `// ── Name ──` comments in the class; the members before the first one stand under
 * `firstSection`.
 */
function classMembers(
	file: string,
	className: string,
	sections: boolean,
	firstSection: string
): ApiGroup[] {
	const text = readFileSync(file, 'utf8');
	const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
	const declaration = source.statements.find(
		(statement): statement is ts.ClassDeclaration =>
			ts.isClassDeclaration(statement) && statement.name?.text === className
	);
	if (!declaration) throw new Error(`No class ${className} in ${file}`);
	const groups: ApiGroup[] = [];
	let group: ApiGroup = { title: sections ? firstSection : '', members: [] };
	groups.push(group);
	for (const member of declaration.members) {
		const section = sectionOf(member, text);
		if (section && sections) {
			group = { title: section, members: [] };
			groups.push(group);
		}
		if (!isPublic(member)) continue;
		const name = member.name!.getText(source);
		const start = member.getStart(source);
		let end = member.end;
		if ((ts.isMethodDeclaration(member) || ts.isGetAccessor(member)) && member.body)
			end = member.body.getStart(source);
		const signature = text
			.slice(start, end)
			.replace(/\s*\n\s*/g, ' ')
			.replace(/\(\s+/g, '(')
			.replace(/\s+\)/g, ')')
			.replace(/,\s*\)/g, ')')
			.replace(/[;{\s]+$/, '')
			.replace(/^(?:override |abstract )+/, '');
		group.members.push({ name, signature: highlight(signature, 'ts'), doc: docOf(member, text) });
	}
	return groups.filter((each) => each.members.length > 0);
}

/** The components `file` (an entry of the package) exports, each with the comment at its top. */
function components(file: string): { name: string; doc: string[] }[] {
	const index = readFileSync(file, 'utf8');
	const exported = [
		...index.matchAll(/export \{ default as (\w+) \} from '(\.\/[\w./-]+\.svelte)'/g)
	];
	if (exported.length === 0) throw new Error(`No components are exported from ${file}`);
	return exported.map(([, name, path]) => {
		const text = readFileSync(resolve(dirname(file), path), 'utf8');
		const comment = /\/\*\*([\s\S]*?)\*\//.exec(text)?.[1] ?? '';
		// A component's comment starts with its own name ("Grid: the surface …").
		return { name, doc: paragraphs(comment, /^\w+: /) };
	});
}

/** Everything a manifest's `api` declares, by its `id`, read from the repository at `root`. */
export function readApi(root: string, sources: ApiSource[]): Record<string, ApiEntry> {
	const api: Record<string, ApiEntry> = {};
	for (const source of sources) {
		const file = resolve(root, source.file);
		api[source.id] =
			'class' in source
				? {
						kind: 'class',
						name: source.class,
						groups: classMembers(
							file,
							source.class,
							source.sections ?? false,
							source.firstSection ?? ''
						)
					}
				: { kind: 'components', components: components(file) };
	}
	return api;
}
