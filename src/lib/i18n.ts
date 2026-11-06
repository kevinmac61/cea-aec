import { resolve } from '$app/paths';

export type Lang = 'en' | 'fr';
export type PageKey = 'home' | 'employers' | 'jobSeekers' | 'about' | 'contact' | 'privacy';

// Slugs match the original WordPress site so existing links and search results keep working.
export const slugs: Record<Lang, Record<PageKey, string>> = {
	en: {
		home: '',
		employers: 'employers',
		jobSeekers: 'program',
		about: 'about',
		contact: 'contact',
		privacy: 'privacy-policy'
	},
	fr: {
		home: 'accueil',
		employers: 'employeurs',
		jobSeekers: 'clientele',
		about: 'apropos',
		contact: 'contactez',
		privacy: 'politique-de-confidentialite'
	}
};

export function href(lang: Lang, key: PageKey) {
	const path = resolve('/[[slug]]', { slug: slugs[lang][key] || undefined });
	return path.endsWith('/') ? path : `${path}/`;
}

export const siteUrl = 'https://cea-aec.ca';

/** Full production URL of a page, for canonical, hreflang, social and sitemap use. */
export function absoluteUrl(lang: Lang, key: PageKey) {
	const slug = slugs[lang][key];
	return `${siteUrl}/${slug ? `${slug}/` : ''}`;
}

export function lookup(slug: string): { lang: Lang; key: PageKey } | undefined {
	for (const lang of ['en', 'fr'] as const) {
		for (const [key, value] of Object.entries(slugs[lang])) {
			if (value === slug) return { lang, key: key as PageKey };
		}
	}
}

export function langFromPath(pathname: string): Lang {
	const slug = pathname.split('/')[1] ?? '';
	return lookup(slug)?.lang ?? 'en';
}

export const nav: PageKey[] = ['home', 'employers', 'jobSeekers', 'about', 'contact'];

export const ui = {
	en: {
		siteName: 'Community Employment Agency',
		parent: 'A division of METS Inc.',
		otherLang: 'Français',
		otherLangCode: 'fr',
		menu: 'Menu',
		close: 'Close menu',
		skip: 'Skip to content',
		pages: {
			home: 'Home',
			employers: 'Employers',
			jobSeekers: 'Job Seekers',
			about: 'About',
			contact: 'Contact',
			privacy: 'Privacy Policy'
		},
		footerBlurb:
			'Supported employment services in the southeast region of New Brunswick, offered in both official languages.',
		callUs: 'Call us',
		emailUs: 'Email us',
		visitUs: 'Visit us',
		phone: 'Telephone',
		fax: 'Fax',
		email: 'Email',
		address: ['290 Main St., Suite B2-1', 'Moncton, NB  E1C 1B9'],
		rights: 'Community Employment Agency',
		designCredit: 'Website By',
		noCost: 'No cost to employers or job seekers'
	},
	fr: {
		siteName: 'Agence d’Emploi Communautaire',
		parent: 'Une division de METS, Inc.',
		otherLang: 'English',
		otherLangCode: 'en',
		menu: 'Menu',
		close: 'Fermer le menu',
		skip: 'Aller au contenu',
		pages: {
			home: 'Accueil',
			employers: 'Employeurs',
			jobSeekers: 'Clientèle',
			about: 'À propos',
			contact: 'Contactez',
			privacy: 'Politique de confidentialité'
		},
		footerBlurb:
			'Services d’emploi assisté dans la région du sud-est du Nouveau-Brunswick, offerts dans les deux langues officielles.',
		callUs: 'Appelez-nous',
		emailUs: 'Écrivez-nous',
		visitUs: 'Visitez-nous',
		phone: 'Téléphone',
		fax: 'Fax',
		email: 'Courriel',
		address: ['290 rue Main, suite B2-1', 'Moncton (N.-B.)  E1C 1B9'],
		rights: 'Agence d’Emploi Communautaire',
		designCredit: 'Site Web par',
		noCost: 'Gratuit pour les employeurs et les chercheurs d’emploi'
	}
} satisfies Record<Lang, unknown>;

export const contact = {
	phone: '(506) 858-3639',
	phoneHref: 'tel:+15068583639',
	fax: '(506) 858-3620',
	email: 'manager.cea@metsinc.ca'
};
