<script lang="ts">
	import { page } from '$app/state';
	import { href, langFromPath } from '#lib/i18n.js';

	const lang = $derived(langFromPath(page.url.pathname));
</script>

<svelte:head><title>{page.status} – CEA-AEC</title></svelte:head>

<section class="container-page py-28 text-center">
	<p class="eyebrow">{page.status}</p>
	<h1 class="mt-3 text-4xl">
		{lang === 'fr' ? 'Page introuvable' : 'Page not found'}
	</h1>
	<a href={href(lang, 'home')} class="btn-primary mt-8">
		{lang === 'fr' ? 'Retour à l’accueil' : 'Back to home'}
	</a>
</section>
