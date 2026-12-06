import { svelteApp } from './eslint.config.base.js';

export default [
	...svelteApp(import.meta.dirname),
	{
		// Every internal link goes through `href()` in nav.ts, which calls resolve(); the rule
		// only sees resolve() written in the attribute itself.
		rules: { 'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }] }
	},
	{
		// The docs folders proposed for the libraries are type-checked as the copies the site
		// builds from (content/, by `pnpm check`); here they are linted without types.
		files: ['proposed/**/*.svelte'],
		languageOptions: { parserOptions: { projectService: false } }
	}
];
