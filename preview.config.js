import { defineConfig } from 'vite';

/*
 * `pnpm preview`: the built site (build/, made by `pnpm build`), served the way a static host
 * will serve it. Nothing is compiled here: these are the files as they would go out.
 */
export default defineConfig({
	root: import.meta.dirname,
	// Plain files and folders with an index.html; an address with no page gets 404.html.
	appType: 'mpa',
	base: process.env.BASE_PATH ? `${process.env.BASE_PATH}/` : '/',
	build: { outDir: 'build' },
	preview: { port: 5202, strictPort: true }
});
