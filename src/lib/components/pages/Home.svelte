<script lang="ts">
	import heroTeam from '#lib/assets/img/hero-team.jpg?enhanced';
	import warehouse from '#lib/assets/img/warehouse.jpg?enhanced';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { content } from '#lib/content.js';
	import { href, ui, type Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].home);
</script>

<section class="relative overflow-hidden">
	<div
		class="pointer-events-none absolute top-0 right-0 h-full w-1/2 bg-sand max-lg:hidden"
		aria-hidden="true"
	></div>
	<div class="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
		<div>
			<p class="eyebrow">{c.eyebrow}</p>
			<h1 class="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem]">{c.headline}</h1>
			<p class="mt-6 max-w-xl text-lg text-ink/80">{c.intro}</p>
			<div class="mt-9 flex flex-wrap gap-3">
				<a href={href(lang, 'employers')} class="btn-primary">{c.ctaEmployers}<Icon name="arrow" /></a>
				<a href={href(lang, 'jobSeekers')} class="btn border-2 border-wine-700 text-wine-800 hover:bg-wine-50">
					{c.ctaJobSeekers}
				</a>
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-lg min-w-0">
			<div
				class="absolute -top-6 -left-6 size-28 rotate-45 rounded-2xl border-2 border-gold-400"
				aria-hidden="true"
			></div>
			<enhanced:img
				src={heroTeam}
				alt=""
				class="relative aspect-[4/3.4] w-full rounded-[2rem] object-cover object-[30%_center] shadow-2xl shadow-wine-900/20"
				fetchpriority="high"
			/>
			<div
				class="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl shadow-wine-900/10 sm:-left-8"
			>
				<span class="grid size-10 place-items-center rounded-full bg-gold-200 text-wine-800">
					<Icon name="check" />
				</span>
				<span class="max-w-52 text-sm leading-snug font-bold text-wine-900">{ui[lang].noCost}</span>
			</div>
		</div>
	</div>
</section>

<section class="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
	<div class="relative min-w-0">
		<enhanced:img
			src={warehouse}
			alt=""
			class="aspect-square w-full max-w-md rounded-[2rem] object-cover shadow-xl shadow-wine-900/10"
		/>
	</div>
	<div class="min-w-0 self-center">
		<h2 class="text-3xl sm:text-4xl">{c.benefitsHeading}</h2>
		<p class="mt-3 font-display text-xl text-wine-600">{c.benefitsLead}</p>
		<div class="mt-6 space-y-4 text-ink/85">
			{#each c.body as para, i (i)}<p>{para}</p>{/each}
		</div>
		<ul class="mt-10 grid gap-4 sm:grid-cols-3">
			{#each c.highlights as item (item.title)}
				<li class="rounded-2xl border border-wine-100 bg-white p-5">
					<p class="font-display text-lg font-semibold text-wine-800">{item.title}</p>
					<p class="mt-1 text-sm leading-relaxed text-ink/75">{item.text}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="bg-sand py-20 sm:py-24">
	<div class="container-page grid gap-6 md:grid-cols-2">
		{#each [{ key: 'employers', item: c.paths.employers }, { key: 'jobSeekers', item: c.paths.jobSeekers }] as const as path (path.key)}
			<a
				href={href(lang, path.key)}
				class="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-wine-100 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-wine-900/10 sm:p-10"
			>
				<span
					class="absolute -top-10 -right-10 size-32 rotate-45 rounded-2xl bg-wine-50 transition-colors group-hover:bg-gold-200"
					aria-hidden="true"
				></span>
				<h2 class="relative text-3xl">{path.item.title}</h2>
				<p class="relative mt-3 max-w-md text-ink/80">{path.item.text}</p>
				<span class="relative mt-8 inline-flex items-center gap-2 font-bold text-wine-700">
					{c.paths.cta}
					<Icon name="arrow" class="size-5 transition-transform group-hover:translate-x-1" />
				</span>
			</a>
		{/each}
	</div>
</section>

<CtaBand {lang} text={c.closing} cta={c.closingCta} />
