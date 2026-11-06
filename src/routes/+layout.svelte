<script lang="ts">
	import '@fontsource/atkinson-hyperlegible-next/400.css';
	import '@fontsource/atkinson-hyperlegible-next/700.css';
	import '@fontsource-variable/fraunces/opsz.css';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import { absoluteUrl, langFromPath, ui } from '#lib/i18n.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const lang = $derived(page.data.lang ?? langFromPath(page.url.pathname));
	const key = $derived(page.data.key ?? 'home');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	{#if page.data.key}
		<link rel="alternate" hreflang="en" href={absoluteUrl('en', page.data.key)} />
		<link rel="alternate" hreflang="fr" href={absoluteUrl('fr', page.data.key)} />
		<link rel="alternate" hreflang="x-default" href={absoluteUrl('en', page.data.key)} />
	{/if}
</svelte:head>

<a
	href="#main"
	class="sr-only z-50 rounded-full bg-wine-800 px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
>
	{ui[lang].skip}
</a>

<div class="flex min-h-dvh flex-col">
	<Header {lang} current={key} />
	<main id="main" class="flex-1">
		{@render children()}
	</main>
	<Footer {lang} />
</div>
