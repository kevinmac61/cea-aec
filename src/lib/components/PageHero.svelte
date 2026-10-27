<script lang="ts">
	let { eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string } = $props();
</script>

<section class="relative overflow-hidden bg-wine-800 text-white">
	<div
		class="pointer-events-none absolute -top-24 -right-24 size-96 rotate-45 rounded-3xl border border-gold-400/30"
		aria-hidden="true"
	></div>
	<div
		class="pointer-events-none absolute -right-8 -bottom-40 size-80 rotate-45 rounded-3xl bg-wine-700/60"
		aria-hidden="true"
	></div>
	<div class="container-page relative py-16 sm:py-24">
		{#if eyebrow}<p class="eyebrow text-gold-300">{eyebrow}</p>{/if}
		<h1 class="mt-3 max-w-3xl text-4xl text-white sm:text-5xl">{title}</h1>
		{#if lead}<p class="mt-6 max-w-2xl text-lg text-wine-100 sm:text-xl">{lead}</p>{/if}
	</div>
</section>
