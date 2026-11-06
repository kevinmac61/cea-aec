<script lang="ts">
	import { contact, href, nav, ui, type Lang } from '#lib/i18n.js';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let { lang }: { lang: Lang } = $props();
	const t = $derived(ui[lang]);
	const year = new Date().getFullYear();
</script>

<footer class="bg-wine-950 text-wine-100">
	<div class="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
		<div class="max-w-sm">
			<Logo {lang} inverse />
			<p class="mt-5 text-wine-200">{t.footerBlurb}</p>
		</div>

		<nav aria-label="Footer">
			<ul class="space-y-2">
				{#each nav as key (key)}
					<li><a href={href(lang, key)} class="hover:text-white hover:underline">{t.pages[key]}</a></li>
				{/each}
			</ul>
		</nav>

		<address class="space-y-3 not-italic">
			<p class="flex gap-3">
				<Icon name="pin" class="mt-1 size-5 shrink-0 text-gold-400" />
				<span>{t.address[0]}<br />{t.address[1]}</span>
			</p>
			<p class="flex gap-3">
				<Icon name="phone" class="mt-1 size-5 shrink-0 text-gold-400" />
				<a href={contact.phoneHref} class="hover:text-white hover:underline">{contact.phone}</a>
			</p>
			<p class="flex gap-3">
				<Icon name="fax" class="mt-1 size-5 shrink-0 text-gold-400" />
				<span>{t.fax} {contact.fax}</span>
			</p>
			<p class="flex gap-3">
				<Icon name="mail" class="mt-1 size-5 shrink-0 text-gold-400" />
				<a href="mailto:{contact.email}" class="break-all hover:text-white hover:underline">{contact.email}</a>
			</p>
		</address>
	</div>

	<div class="border-t border-white/10">
		<div
			class="container-page flex flex-col gap-2 py-6 text-sm text-wine-300 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="space-y-1">
				<p>© {year} {t.rights}</p>
				<p>
					{t.designCredit}
					<a href="https://wiseravenmedia.com" class="hover:text-white hover:underline">Wise Raven Media</a>
				</p>
			</div>
			<p class="flex gap-4">
				<a href={href('en', 'privacy')} lang="en" class="hover:text-white hover:underline">{ui.en.pages.privacy}</a>
				<a href={href('fr', 'privacy')} lang="fr" class="hover:text-white hover:underline">{ui.fr.pages.privacy}</a>
			</p>
		</div>
	</div>
</footer>
