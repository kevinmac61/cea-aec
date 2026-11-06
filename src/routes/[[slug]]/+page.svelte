<script lang="ts">
	import About from '#lib/components/pages/About.svelte';
	import Contact from '#lib/components/pages/Contact.svelte';
	import Employers from '#lib/components/pages/Employers.svelte';
	import Home from '#lib/components/pages/Home.svelte';
	import JobSeekers from '#lib/components/pages/JobSeekers.svelte';
	import Privacy from '#lib/components/pages/Privacy.svelte';
	import { content } from '#lib/content.js';
	import { absoluteUrl, siteUrl, ui } from '#lib/i18n.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const views = { home: Home, employers: Employers, jobSeekers: JobSeekers, about: About, contact: Contact, privacy: Privacy };
	const View = $derived(views[data.key]);
	const meta = $derived(content[data.lang][data.key]);
	const title = $derived(data.key === 'home' ? meta.title : `${meta.title} – CEA-AEC`);
	const url = $derived(absoluteUrl(data.lang, data.key));
	const image = $derived(`${siteUrl}/og/share-${data.lang}.jpg`);
	const siteName = $derived(ui[data.lang].siteName);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={meta.description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:image" content={image} />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={siteName} />
	<meta property="og:locale" content={data.lang === 'fr' ? 'fr_CA' : 'en_CA'} />
	<meta property="og:locale:alternate" content={data.lang === 'fr' ? 'en_CA' : 'fr_CA'} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={meta.description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={siteName} />
</svelte:head>

<View lang={data.lang} />
