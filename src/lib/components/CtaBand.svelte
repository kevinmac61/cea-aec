<script lang="ts">
	import { contact, href, type Lang } from '#lib/i18n.js';
	import Icon from './Icon.svelte';

	let { lang, text, cta }: { lang: Lang; text: string; cta: string } = $props();
</script>

<section class="container-page py-20">
	<div
		class="relative overflow-hidden rounded-3xl bg-wine-900 px-8 py-12 text-white sm:px-14 sm:py-16"
	>
		<div
			class="pointer-events-none absolute -top-20 -right-20 size-72 rotate-45 rounded-3xl border border-gold-400/30"
			aria-hidden="true"
		></div>
		<div class="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
			<p class="max-w-xl font-display text-2xl leading-snug text-white sm:text-3xl">{text}</p>
			<div class="flex flex-wrap gap-3">
				<a href={href(lang, 'contact')} class="btn-gold">{cta}<Icon name="arrow" /></a>
				<a href={contact.phoneHref} class="btn-ghost text-white"><Icon name="phone" />{contact.phone}</a>
			</div>
		</div>
	</div>
</section>
