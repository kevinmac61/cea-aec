<script lang="ts">
	import { asset } from '$app/paths';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import { content } from '#lib/content.js';
	import { ui, type Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].jobSeekers);
</script>

<PageHero eyebrow={ui[lang].noCost} title={c.title} lead={c.lead} />

<section class="container-page -mt-8 relative z-10">
	<a
		href={asset(c.form.file as Parameters<typeof asset>[0])}
		download
		class="group flex flex-col gap-4 rounded-3xl bg-gold-300 p-6 shadow-xl shadow-wine-900/10 transition hover:bg-gold-200 sm:flex-row sm:items-center sm:justify-between sm:p-8"
	>
		<span class="flex items-center gap-4">
			<span class="grid size-12 shrink-0 place-items-center rounded-full bg-wine-800 text-white">
				<Icon name="download" />
			</span>
			<span class="font-display text-xl font-semibold text-wine-950 sm:text-2xl">{c.form.label}</span>
		</span>
		<span class="text-sm font-bold text-wine-900">PDF</span>
	</a>
</section>

<section class="container-page grid gap-6 py-16 sm:py-20 lg:grid-cols-2">
	<article class="rounded-3xl bg-white p-8 ring-1 ring-wine-100 sm:p-10">
		<h2 class="text-3xl">{c.who.heading}</h2>
		<p class="mt-4 text-ink/85">{c.who.body}</p>
		{#if c.who.criteria.length}
			<ul class="mt-5 space-y-2">
				{#each c.who.criteria as item (item)}
					<li class="flex items-center gap-3 font-bold text-wine-900">
						<Icon name="check" class="size-5 text-wine-600" />{item}
					</li>
				{/each}
			</ul>
		{/if}
	</article>
	<article class="rounded-3xl bg-white p-8 ring-1 ring-wine-100 sm:p-10">
		<h2 class="text-3xl">{c.location.heading}</h2>
		<p class="mt-4 text-ink/85">{c.location.body}</p>
		<ul class="mt-6 flex flex-wrap gap-2">
			{#each c.location.counties as county (county)}
				<li class="flex items-center gap-2 rounded-full bg-wine-50 px-4 py-2 font-bold text-wine-800">
					<Icon name="pin" class="size-4" />{county}
				</li>
			{/each}
		</ul>
	</article>
</section>

<section class="bg-sand py-16 sm:py-24">
	<div class="container-page">
		<h2 class="text-3xl sm:text-4xl">{c.services.heading}</h2>
		<ol class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each c.services.items as item, i (item.title)}
				<li class="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-wine-100">
					<span class="font-display text-4xl text-gold-400" aria-hidden="true">
						{String(i + 1).padStart(2, '0')}
					</span>
					<h3 class="mt-3 text-xl">{item.title}</h3>
					<p class="mt-2 text-ink/80">{item.text}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<CtaBand {lang} text={content[lang].home.closing} cta={c.cta} />
