import { error } from '@sveltejs/kit';
import { lookup, slugs } from '#lib/i18n.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	Object.values(slugs).flatMap((pages) => Object.values(pages).map((slug) => ({ slug })));

export const load: PageLoad = ({ params }) => {
	const match = lookup(params.slug ?? '');
	if (!match) error(404, 'Not found');
	return match;
};
