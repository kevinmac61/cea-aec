import { absoluteUrl, slugs, type PageKey } from '#lib/i18n.js';

export const prerender = true;

const entry = (key: PageKey, lang: 'en' | 'fr') => `	<url>
		<loc>${absoluteUrl(lang, key)}</loc>
		<xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl('en', key)}" />
		<xhtml:link rel="alternate" hreflang="fr" href="${absoluteUrl('fr', key)}" />
		<xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl('en', key)}" />
	</url>`;

export function GET() {
	const keys = Object.keys(slugs.en) as PageKey[];
	const urls = keys.flatMap((key) => [entry(key, 'en'), entry(key, 'fr')]).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
		{ headers: { 'content-type': 'application/xml' } }
	);
}
