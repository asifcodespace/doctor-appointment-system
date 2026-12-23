<script lang="ts">
	import type { StatusSegment } from '#lib/types/dashboard';
	import { computeDonutArcs, DONUT_RADIUS } from './helpers';

	let {
		totalToday = 0,
		segments = [],
		isLoading = false
	}: {
		totalToday?: number;
		segments: StatusSegment[];
		isLoading?: boolean;
	} = $props();

	let arcs = $derived(computeDonutArcs(segments));
</script>

<div
	class="bg-brand-card border border-brand-border rounded-6 p-6.5 flex flex-col gap-5.5"
>
	<h2 class="m-0 text-lg font-bold text-white tracking-tight">Today by status</h2>

	<div
		class="flex items-center gap-7 transition-opacity duration-200 {isLoading
			? 'opacity-65'
			: 'opacity-100'}"
	>
		<!-- Donut Ring SVG -->
		<svg
			role="img"
			aria-label="Today appointments status split"
			width="150"
			height="150"
			viewBox="0 0 150 150"
			class="shrink-0 select-none font-sans"
		>
			<g transform="rotate(-90 75 75)" fill="none" stroke-width="16">
				<circle cx="75" cy="75" r={DONUT_RADIUS} stroke="var(--color-track-bg)" />

				{#each arcs as arc (arc.label)}
					<circle
						cx="75"
						cy="75"
						r={DONUT_RADIUS}
						stroke={arc.color}
						stroke-dasharray={arc.dashArray}
						stroke-dashoffset={arc.dashOffset}
						stroke-linecap="round"
						class="transition-all duration-300"
					>
						<title>{arc.label}: {arc.count}</title>
					</circle>
				{/each}
			</g>

			<text
				x="75"
				y="75"
				text-anchor="middle"
				font-size="30"
				font-weight="700"
				fill="var(--color-text-primary)"
			>
				{totalToday}
			</text>
			<text
				x="75"
				y="96"
				text-anchor="middle"
				font-size="12"
				fill="var(--color-text-secondary)"
			>
				today
			</text>
		</svg>

		<!-- Legend breakdown -->
		<div class="flex-1 flex flex-col gap-4">
			{#each segments as seg (seg.label)}
				<div class="flex items-center justify-between gap-4 text-sm">
					<span class="flex items-center gap-2.5 text-text-muted">
						<span
							class="w-2.5 h-2.5 rounded-full shrink-0"
							style="background-color: {seg.color};"
						></span>
						{seg.label}
					</span>
					<b class="text-white font-bold">{seg.count}</b>
				</div>
			{/each}
		</div>
	</div>
</div>
