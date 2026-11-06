<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { contact, href, nav, ui, type Lang, type PageKey } from '#lib/i18n.js';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let { lang, current }: { lang: Lang; current: PageKey } = $props();

	const t = $derived(ui[lang]);
	const other = $derived(t.otherLangCode as Lang);
	let open = $state(false);

	afterNavigate(() => (open = false));
</script>

<header class="sticky top-0 z-40 border-b border-wine-100 bg-white">
	<div class="hidden bg-wine-900 text-sm text-wine-100 md:block">
		<div class="container-page flex h-9 items-center justify-between">
			<span>{t.noCost}</span>
			<div class="flex items-center gap-6">
				<a href={contact.phoneHref} class="flex items-center gap-1.5 hover:text-white">
					<Icon name="phone" class="size-4" />{contact.phone}
				</a>
				<a href="mailto:{contact.email}" class="flex items-center gap-1.5 hover:text-white">
					<Icon name="mail" class="size-4" />{contact.email}
				</a>
			</div>
		</div>
	</div>

	<div class="container-page flex h-24 items-center justify-between gap-4">
		<a href={href(lang, 'home')} class="min-w-0 rounded-md">
			<Logo {lang} />
		</a>

		<nav aria-label="Main" class="hidden lg:block">
			<ul class="flex items-center gap-1">
				{#each nav as key (key)}
					<li>
						<a
							href={href(lang, key)}
							aria-current={key === current ? 'page' : undefined}
							class={[
								'rounded-lg px-3 py-2 text-lg font-bold transition-colors hover:bg-wine-50',
								key === current ? 'text-wine-700' : 'text-ink/80 hover:text-wine-700'
							]}
						>
							{t.pages[key]}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="flex shrink-0 items-center gap-1 sm:gap-2">
			<a
				href={href(other, current)}
				hreflang={other}
				lang={other}
				class="flex items-center gap-1.5 rounded-full border border-wine-200 px-4 py-2 text-sm font-bold text-wine-800 hover:bg-wine-50 max-[374px]:px-3"
			>
				<Icon name="globe" class="size-4 max-[374px]:hidden" />
				<span class="max-sm:hidden">{t.otherLang}</span>
				<span class="uppercase sm:hidden" aria-hidden="true">{other}</span>
				<span class="sr-only sm:hidden">{t.otherLang}</span>
			</a>
			<button
				type="button"
				class="rounded-full p-2.5 text-wine-900 hover:bg-wine-50 lg:hidden"
				aria-expanded={open}
				aria-controls="mobile-nav"
				onclick={() => (open = !open)}
			>
				<Icon name={open ? 'close' : 'menu'} class="size-6" />
				<span class="sr-only">{open ? t.close : t.menu}</span>
			</button>
		</div>
	</div>

	{#if open}
		<nav id="mobile-nav" aria-label="Main" class="border-t border-wine-100 bg-white lg:hidden">
			<ul class="container-page flex flex-col py-3">
				{#each nav as key (key)}
					<li>
						<a
							href={href(lang, key)}
							aria-current={key === current ? 'page' : undefined}
							class={[
								'block rounded-lg px-3 py-3 text-lg font-bold',
								key === current ? 'bg-wine-100 text-wine-800' : 'text-ink hover:bg-wine-50'
							]}
						>
							{t.pages[key]}
						</a>
					</li>
				{/each}
				<li class="mt-2 border-t border-wine-100 px-3 pt-4">
					<a href={contact.phoneHref} class="flex items-center gap-2 font-bold text-wine-800">
						<Icon name="phone" />{contact.phone}
					</a>
				</li>
			</ul>
		</nav>
	{/if}
</header>
