<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import { content } from '#lib/content.js';
	import type { Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].privacy);
</script>

<PageHero title={c.title} />

<article
	class="prose prose-lg container-page max-w-3xl py-16 prose-headings:font-display prose-headings:text-wine-900 sm:py-20"
>
	{#each c.sections as section, i (i)}
		{#if section.heading}<h2>{section.heading}</h2>{/if}
		{#each section.body as para, j (j)}<p>{para}</p>{/each}
	{/each}
</article>
