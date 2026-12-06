import { libraries } from '#lib/libraries.ts';
import { docsPath, home, href } from '#lib/nav.ts';
import { SITE } from '#lib/site.ts';

/*
 * The sitemap search engines are pointed at (static/robots.txt): the list of libraries, and each
 * library's home and pages, from its manifest. The demos stay out: they are apps the pages link
 * to, not pages to be searched for.
 */
export const prerender = true;

export function GET() {
	const paths = [
		href('/'),
		...libraries.flatMap((library) => [
			home(library),
			...library.pages.map(({ path }) => docsPath(library, path))
		])
	];
	const urls = paths.map((path) => `<url><loc>${new URL(path, SITE.url)}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
