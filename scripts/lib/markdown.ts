/*
 * A page that is a Markdown file of the library's repository as it stands (its feature list,
 * a changelog): the file's title is left out, since the page has its own, and a link into the
 * repository goes to GitHub.
 */

import { readFileSync } from 'node:fs';
import { marked } from 'marked';

/** `file` as the HTML of a page's body. `blob` is where the repository's files are on GitHub. */
export function markdownPage(file: string, blob: string): string {
	const markdown = readFileSync(file, 'utf8').replace(/^# .*\n/, '');
	return (
		(marked.parse(markdown, { async: false }) as string)
			.replace(/href="(?!https?:|#|mailto:)([^"]+)"/g, (_, path) => `href="${blob}/${path}"`)
			// A wide table scrolls inside itself.
			.replace(/<table>/g, '<div class="table-scroll"><table>')
			.replace(/<\/table>/g, '</table></div>')
	);
}
