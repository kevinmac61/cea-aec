import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { langFromPath } from '#lib/i18n.js';

const enForm = '/docs/CEA-Referral-form-English.pdf';
const frForm = '/docs/AEC-Formulaire-demande-de-service.pdf';

// URLs from the old WordPress site that have no direct equivalent on this one.
const legacyRedirects: Record<string, string> = {
	'/inclusive-employers': '/employers/',
	'/employeurs-inclusifs': '/employeurs/',
	'/wp-content/uploads/2026/09/CEA-Referral-form-English.pdf': enForm,
	'/wp-content/uploads/2022/11/CEA-Referral-English.pdf': enForm,
	'/wp-content/uploads/2026/09/AEC-Formulaire-demande-de-service.pdf': frForm,
	'/wp-content/uploads/2022/11/AEC-references-Francais.pdf': frForm
};

export const handle: Handle = ({ event, resolve }) => {
	const target = legacyRedirects[event.url.pathname.replace(/\/$/, '')];
	if (target) redirect(301, target);

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', langFromPath(event.url.pathname))
	});
};
