<script lang="ts">
	import { ui, type Lang } from '#lib/i18n.js';

	let { lang, inverse = false }: { lang: Lang; inverse?: boolean } = $props();
	const t = $derived(ui[lang]);
</script>

<span class="flex items-center gap-3">
	<svg viewBox="0 0 48 48" class="size-11 shrink-0" aria-hidden="true">
		<rect x="7" y="7" width="34" height="34" rx="3" transform="rotate(45 24 24)" fill="#722a3b" />
		<rect
			x="11"
			y="11"
			width="26"
			height="26"
			rx="2"
			transform="rotate(45 24 24)"
			fill="none"
			stroke="#d6b05a"
			stroke-width="1.2"
		/>
		<text x="24" y="22.5" text-anchor="middle" font-family="'Fraunces Variable', Georgia, serif" font-size="8.5" font-weight="600" fill="#f1e1b4">CEA</text>
		<line x1="15" y1="24.6" x2="33" y2="24.6" stroke="#d6b05a" stroke-width="0.8" />
		<text x="24" y="32" text-anchor="middle" font-family="'Fraunces Variable', Georgia, serif" font-size="8.5" font-weight="600" fill="#f1e1b4">AEC</text>
	</svg>
	<span class="flex flex-col leading-tight">
		<span class={['font-display text-base font-semibold sm:text-lg', inverse ? 'text-white' : 'text-wine-900']}>
			{t.siteName}
		</span>
		<span class={['text-xs', inverse ? 'text-wine-200' : 'text-wine-600 max-[340px]:hidden']}>{t.parent}</span>
	</span>
</span>
