<script lang="ts">
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { content } from '#lib/content.js';
	import { href, ui, type Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].home);
</script>

<section class="relative flex min-h-[80vh] items-center overflow-hidden bg-wine-950">
	<!-- Mirrored so the subject stands on the right, clear of the text. -->
	<enhanced:img
		src="../../assets/img/hero-warehouse.jpg?w=2560;1600;1024"
		alt=""
		sizes="100vw"
		class="absolute inset-0 size-full -scale-x-100 object-cover object-top opacity-90"
		fetchpriority="high"
	/>
	<div
		class="absolute inset-0 bg-gradient-to-r from-wine-950 via-wine-950/85 to-wine-950/60 lg:from-25% lg:via-wine-950/70 lg:via-50% lg:to-transparent lg:to-80%"
		aria-hidden="true"
	></div>

	<div class="container-page relative py-20">
		<div class="max-w-xl">
			<p class="text-sm font-bold tracking-[0.14em] text-gold-300 uppercase">{c.eyebrow}</p>
			<h1 class="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
				{c.headline}
				<span class="text-gold-300">{c.headlineAccent}</span>
			</h1>
			<p class="mt-8 text-lg leading-relaxed text-white/85 sm:text-xl">{c.intro}</p>
			<div class="mt-10 flex flex-wrap gap-4">
				<a
					href={href(lang, 'employers')}
					class="btn-gold px-8 py-4 shadow-lg shadow-gold-400/20 transition-transform hover:scale-105"
				>
					{c.ctaEmployers}<Icon name="arrow" />
				</a>
				<a
					href={href(lang, 'jobSeekers')}
					class="btn border border-white/20 bg-white/10 px-8 py-4 text-white backdrop-blur-md hover:bg-white/20"
				>
					{c.ctaJobSeekers}
				</a>
			</div>
			<p class="mt-8 flex items-center gap-2 text-sm font-bold text-white/85">
				<Icon name="check" class="size-5 shrink-0 text-gold-300" />{ui[lang].noCost}
			</p>
		</div>
	</div>
</section>

<section class="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
	<div class="relative min-w-0">
		<enhanced:img
			src="../../assets/img/warehouse-team.jpg?w=1400;700"
			alt=""
			sizes="(max-width: 500px) 150vw, 672px"
			class="aspect-square w-full max-w-md rounded-[2rem] object-cover object-[20%_center] shadow-xl shadow-wine-900/10"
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
