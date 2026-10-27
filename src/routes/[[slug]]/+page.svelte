<script lang="ts">
	import About from '#lib/components/pages/About.svelte';
	import Contact from '#lib/components/pages/Contact.svelte';
	import Employers from '#lib/components/pages/Employers.svelte';
	import Home from '#lib/components/pages/Home.svelte';
	import JobSeekers from '#lib/components/pages/JobSeekers.svelte';
	import Privacy from '#lib/components/pages/Privacy.svelte';
	import { content } from '#lib/content.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const views = { home: Home, employers: Employers, jobSeekers: JobSeekers, about: About, contact: Contact, privacy: Privacy };
	const View = $derived(views[data.key]);
	const meta = $derived(content[data.lang][data.key]);
	const title = $derived(data.key === 'home' ? meta.title : `${meta.title} – CEA-AEC`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={meta.description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:locale" content={data.lang === 'fr' ? 'fr_CA' : 'en_CA'} />
</svelte:head>

<View lang={data.lang} />
