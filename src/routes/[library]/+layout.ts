import { error } from '@sveltejs/kit';
import { libraryNamed } from '#lib/libraries.ts';

// Everything below /<name>/ belongs to the library of that name.
export function load({ params }) {
	const library = libraryNamed(params.library);
	if (!library) error(404, 'Not found');
	return { library };
}
