<script lang="ts">
	import caseLogo from '#lib/assets/img/case-logo.png?enhanced';
		import govCanada from '#lib/assets/img/gov-canada.jpg?enhanced';
	import govNb from '#lib/assets/img/gov-nb.png?enhanced';
		import metsLogo from '#lib/assets/img/mets-logo.jpg?enhanced';
	import PageHero from '#lib/components/PageHero.svelte';
	import { content } from '#lib/content.js';
	import type { Lang } from '#lib/i18n.js';
	import type { Picture } from '@sveltejs/enhanced-img';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].about);
	// Team photos are uploaded through Pages CMS into this folder; content stores the path.
	const photos: Record<string, Picture> = import.meta.glob(
		'/src/lib/assets/img/team/*.{jpg,jpeg,png,webp,avif}',
		{ eager: true, import: 'default', query: { enhanced: true } }
	);
</script>

<PageHero eyebrow={c.title} title={c.heading} lead={c.body[0]} />

<section class="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
	<div class="space-y-5 text-lg text-ink/85">
		{#each c.body.slice(1) as para, i (i)}<p>{para}</p>{/each}
	</div>
	<dl class="grid grid-cols-2 gap-4 self-start">
		{#each c.stats as stat (stat.value)}
			<div class="rounded-2xl bg-white p-5 ring-1 ring-wine-100">
				<dt class="text-sm leading-snug text-ink/70">{stat.label}</dt>
				<dd class="order-first font-display text-3xl font-semibold text-wine-700">{stat.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<section class="container-page pb-16 sm:pb-24">
	<div class="rounded-3xl border border-wine-100 bg-white p-8 sm:p-10">
		<h2 class="text-2xl sm:text-3xl">{c.avenue.heading}</h2>
		<p class="mt-4 max-w-3xl text-lg text-ink/85">{c.avenue.body}</p>
		<p class="mt-4 text-lg text-ink/85">
			{c.avenue.linkLead}
			<a href="https://avenuenb.com" target="_blank" rel="noopener" class="font-bold text-wine-700 underline underline-offset-4 hover:text-wine-900">avenuenb.com</a>.
		</p>
	</div>
</section>

<section class="bg-sand py-16 sm:py-24">
	<div class="container-page">
		<h2 class="text-3xl sm:text-4xl">{c.teamHeading}</h2>
		<ul class="mt-10 grid gap-6 lg:grid-cols-3">
			{#each c.team as person (person.name)}
				<li class="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-wine-100">
					<div class="flex items-center gap-4">
						{#if photos[person.photo]}
							<enhanced:img
								src={photos[person.photo]}
								alt={person.name}
								class="size-20 shrink-0 rounded-2xl object-cover object-top ring-4 ring-wine-50"
							/>
						{/if}
						<div>
							<h3 class="text-xl">{person.name}</h3>
							<p class="text-sm font-bold text-wine-600">{person.role}</p>
						</div>
					</div>
					<div class="mt-5 space-y-3 text-[0.95rem] text-ink/80">
						{#each person.bio as para, i (i)}<p>{para}</p>{/each}
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="container-page py-16 sm:py-20">
	<div class="grid gap-10 rounded-3xl border border-wine-100 bg-white p-8 sm:p-10 lg:grid-cols-[2fr_1fr_1fr] lg:items-center [&>*]:min-w-0">
		<div>
			<div class="flex flex-wrap items-center gap-6">
				<enhanced:img src={govCanada} alt="Government of Canada" class="h-14 w-auto max-w-full object-contain" />
				<enhanced:img src={govNb} alt="New Brunswick" class="h-10 w-auto max-w-full object-contain" />
			</div>
			<p class="mt-4 text-sm text-ink/75">{c.funding}</p>
		</div>
		<div>
			<span class="inline-block rounded-xl bg-wine-900 px-3 py-2"><enhanced:img src={caseLogo} alt="CASE" class="h-14 w-auto" /></span>
			<p class="mt-3 text-sm text-ink/75">{c.members}</p>
		</div>
		<div>
			<enhanced:img src={metsLogo} alt="METS Inc." class="h-16 w-auto" />
			<p class="mt-3 text-sm text-ink/75">{c.division}</p>
		</div>
	</div>
</section>
