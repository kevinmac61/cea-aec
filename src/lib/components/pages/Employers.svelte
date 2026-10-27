<script lang="ts">
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import { content } from '#lib/content.js';
	import { ui, type Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].employers);
</script>

<PageHero eyebrow={ui[lang].noCost} title={c.title} lead={c.lead} />

<section class="container-page max-w-4xl py-16 sm:py-20">
	<div class="space-y-5 text-lg text-ink/85">
		{#each c.intro as para, i (i)}<p>{para}</p>{/each}
	</div>
</section>

<section class="bg-sand py-16 sm:py-24">
	<div class="container-page">
		<div class="max-w-2xl">
			<h2 class="text-3xl sm:text-4xl">{c.benefitsHeading}</h2>
			{#if c.benefitsLead}<p class="mt-4 text-lg text-ink/80">{c.benefitsLead}</p>{/if}
			{#if c.benefitsSub}<p class="eyebrow mt-8">{c.benefitsSub}</p>{/if}
		</div>
		<ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each c.benefits as benefit (benefit)}
				{@const [label, rest] = benefit.includes(': ') ? benefit.split(/\s?:\s/, 2) : [null, benefit]}
				<li class="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-wine-100">
					<span class="grid size-9 shrink-0 place-items-center rounded-full bg-wine-700 text-white">
						<Icon name="check" class="size-4" />
					</span>
					<p class="text-ink/85">
						{#if label}<strong class="text-wine-900">{label}{lang === 'fr' ? '\u00a0:' : ':'}</strong>{/if}
						{rest}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-2">
	<article class="rounded-3xl border border-wine-100 bg-white p-8 sm:p-10">
		<p class="font-display text-5xl text-gold-400" aria-hidden="true">01</p>
		<h2 class="mt-2 text-3xl">{c.training.heading}</h2>
		<div class="mt-5 space-y-4 text-ink/85">
			{#each c.training.body as para, i (i)}<p>{para}</p>{/each}
		</div>
	</article>
	<article class="rounded-3xl border border-wine-100 bg-white p-8 sm:p-10">
		<p class="font-display text-5xl text-gold-400" aria-hidden="true">02</p>
		<h2 class="mt-2 text-3xl">{c.followUp.heading}</h2>
		<div class="mt-5 space-y-4 text-ink/85">
			{#each c.followUp.body as para, i (i)}<p>{para}</p>{/each}
			<p class="font-bold text-wine-900">{c.followUp.listLead}</p>
		</div>
		<ul class="mt-4 space-y-2">
			{#each c.followUp.list as item (item)}
				<li class="flex items-start gap-3 rounded-xl bg-wine-50 px-4 py-3">
					<span class="mt-2.5 size-2 shrink-0 rotate-45 bg-wine-600" aria-hidden="true"></span>
					<span class="first-letter:uppercase">{item}</span>
				</li>
			{/each}
		</ul>
	</article>
</section>

<CtaBand {lang} text={content[lang].home.closing} cta={c.cta} />
