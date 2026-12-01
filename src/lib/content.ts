// Page text lives in src/content/{en,fr}/*.json so the client can edit it in Pages CMS
// (see .pages.yml). This file only types it and gathers it up.
import enAbout from '../content/en/about.json';
import enContact from '../content/en/contact.json';
import enEmployers from '../content/en/employers.json';
import enHome from '../content/en/home.json';
import enJobSeekers from '../content/en/job-seekers.json';
import enPrivacy from '../content/en/privacy.json';
import frAbout from '../content/fr/about.json';
import frContact from '../content/fr/contact.json';
import frEmployers from '../content/fr/employers.json';
import frHome from '../content/fr/home.json';
import frJobSeekers from '../content/fr/job-seekers.json';
import frPrivacy from '../content/fr/privacy.json';
import type { Lang } from './i18n.js';

type Item = { title: string; text: string };
type Person = { name: string; role: string; /** Path under /src/lib/assets/img/team/, as written by Pages CMS. */
	photo: string; bio: string[] };

export type Content = {
	home: {
		title: string;
		description: string;
		headline: string;
		headlineAccent: string;
		intro: string;
		ctaEmployers: string;
		ctaJobSeekers: string;
		benefitsHeading: string;
		benefitsLead: string;
		body: string[];
		highlights: Item[];
		paths: { employers: Item; jobSeekers: Item; cta: string };
		closing: string;
		closingCta: string;
	};
	employers: {
		title: string;
		description: string;
		lead: string;
		intro: string[];
		benefitsHeading: string;
		benefitsLead?: string;
		benefitsSub?: string;
		benefits: string[];
		training: { heading: string; body: string[] };
		followUp: { heading: string; body: string[]; listLead: string; list: string[] };
		cta: string;
	};
	jobSeekers: {
		title: string;
		description: string;
		lead: string;
		form: { label: string; file: string };
		who: { heading: string; body: string; criteria: string[] };
		location: { heading: string; body: string; counties: string[] };
		services: { heading: string; lead: string; items: Item[] };
		cta: string;
	};
	about: {
		title: string;
		description: string;
		heading: string;
		body: string[];
		stats: { value: string; label: string }[];
		avenue: { heading: string; body: string; linkLead: string };
		teamHeading: string;
		team: Person[];
		funding: string;
		members: string;
		division: string;
	};
	contact: {
		title: string;
		description: string;
		lead: string;
		form: {
			name: string;
			email: string;
			subject: string;
			message: string;
			required: string;
			submit: string;
			sending: string;
			note: string;
			success: string;
			error: string;
		};
		officeHeading: string;
	};
	privacy: { title: string; description: string; sections: { heading?: string; body: string[] }[] };
};

const en: Content = {
	home: enHome,
	employers: enEmployers,
	jobSeekers: enJobSeekers,
	about: enAbout,
	contact: enContact,
	privacy: enPrivacy
};

const fr: Content = {
	home: frHome,
	employers: frEmployers,
	jobSeekers: frJobSeekers,
	about: frAbout,
	contact: frContact,
	privacy: frPrivacy
};

export const content: Record<Lang, Content> = { en, fr };
