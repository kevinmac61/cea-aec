<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import { content } from '#lib/content.js';
	import { contact, ui, type Lang } from '#lib/i18n.js';

	let { lang }: { lang: Lang } = $props();
	const c = $derived(content[lang].contact);
	const t = $derived(ui[lang]);
	const mapUrl = 'https://www.google.com/maps/search/?api=1&query=290+Main+St+Moncton+NB+E1C+1B9';

	// Web3Forms access keys are public by design: they only allow sending to the inbox they were issued for.
	const endpoint = 'https://api.web3forms.com/submit';
	const accessKey = 'a74a9a96-c7a9-4fbe-8d45-bce14fbd099f';

	let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');

	// Without JavaScript the form posts straight to Web3Forms; with it, we stay on the page and show the result.
	async function send(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const data = Object.fromEntries(new FormData(form));
		if (!data.subject) data.subject = `Website message from ${data.name}`;
		status = 'sending';
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify(data)
			});
			const json = await res.json();
			if (!res.ok || !json.success) throw new Error(json.message);
			status = 'success';
			form.reset();
		} catch {
			status = 'error';
		}
	}

	const field =
		'mt-2 block w-full rounded-xl border-wine-200 bg-cream px-4 py-3 text-base focus:border-wine-600 focus:ring-wine-600';
</script>

<PageHero title={c.title} lead={c.lead} />

<section class="container-page grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.25fr_1fr]">
	<form
		action={endpoint}
		method="POST"
		onsubmit={send}
		class="rounded-3xl bg-white p-7 ring-1 ring-wine-100 sm:p-10"
	>
		<input type="hidden" name="access_key" value={accessKey} />
		<input type="hidden" name="from_name" value="cea-aec.ca" />
		<!-- Honeypot: Web3Forms drops submissions where this is checked. -->
		<input type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" />
		<div class="grid gap-5 sm:grid-cols-2">
			<label class="block font-bold text-wine-900">
				{c.form.name} <span class="font-normal text-ink/60">({c.form.required})</span>
				<input name="name" required autocomplete="name" class={field} />
			</label>
			<label class="block font-bold text-wine-900">
				{c.form.email} <span class="font-normal text-ink/60">({c.form.required})</span>
				<input name="email" type="email" required autocomplete="email" class={field} />
			</label>
		</div>
		<label class="mt-5 block font-bold text-wine-900">
			{c.form.subject}
			<input name="subject" class={field} />
		</label>
		<label class="mt-5 block font-bold text-wine-900">
			{c.form.message} <span class="font-normal text-ink/60">({c.form.required})</span>
			<textarea name="message" required rows="6" class={field}></textarea>
		</label>
		<div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
			<button type="submit" class="btn-primary" disabled={status === 'sending'}>
				{status === 'sending' ? c.form.sending : c.form.submit}<Icon name="arrow" />
			</button>
			<p class="text-sm text-ink/60">{c.form.note}</p>
		</div>
		<p aria-live="polite" class="mt-5 empty:hidden">
			{#if status === 'success'}
				<span class="block rounded-xl bg-wine-50 px-4 py-3 font-bold text-wine-900">{c.form.success}</span>
			{:else if status === 'error'}
				<span class="block rounded-xl bg-red-50 px-4 py-3 font-bold text-red-800">
					{c.form.error} <a href="mailto:{contact.email}" class="underline">{contact.email}</a>
				</span>
			{/if}
		</p>
	</form>

	<aside class="flex flex-col gap-4">
		<div class="rounded-3xl bg-wine-900 p-8 text-wine-100 sm:p-10">
			<h2 class="text-2xl text-white">{c.officeHeading}</h2>
			<address class="mt-6 space-y-5 not-italic">
				<a href={mapUrl} target="_blank" rel="noopener" class="flex gap-4 hover:text-white">
					<Icon name="pin" class="mt-1 size-6 shrink-0 text-gold-400" />
					<span>{t.address[0]}<br />{t.address[1]}</span>
				</a>
				<a href={contact.phoneHref} class="flex gap-4 hover:text-white">
					<Icon name="phone" class="mt-1 size-6 shrink-0 text-gold-400" />
					<span><span class="block text-sm text-wine-300">{t.phone}</span>{contact.phone}</span>
				</a>
				<p class="flex gap-4">
					<Icon name="fax" class="mt-1 size-6 shrink-0 text-gold-400" />
					<span><span class="block text-sm text-wine-300">{t.fax}</span>{contact.fax}</span>
				</p>
				<a href="mailto:{contact.email}" class="flex gap-4 hover:text-white">
					<Icon name="mail" class="mt-1 size-6 shrink-0 text-gold-400" />
					<span class="break-all"><span class="block text-sm text-wine-300">{t.email}</span>{contact.email}</span>
				</a>
			</address>
		</div>
	</aside>
</section>
