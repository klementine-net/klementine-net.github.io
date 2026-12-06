/*
 * Code in ink: one highlighter for everything the site shows as code (Markdown pages, the
 * source of an example, the signatures of the API reference). Tokens take the theme's ink tones
 * through CSS variables (src/lib/code.css), so there is no colour to choose.
 */

import { createCssVariablesTheme, createHighlighter } from 'shiki';

const ink = createCssVariablesTheme({ name: 'ink', variablePrefix: '--code-' });
const highlighter = await createHighlighter({
	themes: [ink],
	langs: ['svelte', 'ts', 'js', 'sh', 'css', 'json', 'html']
});

/** `code` as HTML (`<pre class="shiki">`). A language the highlighter does not know is plain text. */
export function highlight(code: string, lang?: string | null): string {
	const known = lang && highlighter.getLoadedLanguages().includes(lang) ? lang : 'text';
	return highlighter.codeToHtml(code.trimEnd(), { lang: known, theme: 'ink' });
}

/** The language of a file, by its ending. */
export function languageOf(file: string): string {
	return /\.([a-z]+)$/.exec(file)?.[1] ?? 'text';
}
