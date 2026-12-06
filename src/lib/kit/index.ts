/*
 * The parts a library's page may use: `import { Notice, Runner, Api } from '#docs'`. With the
 * site's theme (the colours and type of src/app.css), this is everything a docs folder knows
 * of the site. STANDARD.md lists it; a change here is a change for every library.
 */

export { default as Api } from './api.svelte';
export { default as Notice } from './notice.svelte';
export { default as Runner } from './runner.svelte';
export type { ApiEntry, ApiGroup, ApiMember } from '../../../scripts/lib/api.ts';
