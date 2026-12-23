<script lang="ts">
	import type { WeeklyBar } from '#lib/types/dashboard';
	import {
		computeWeeklyBars,
		formatWeekSubtitle,
		WEEKLY_CHART_LAYOUT
	} from './helpers';

	let {
		weeklyData = [],
		dateRange,
		subtitle = 'Mon – Sun',
		isLoading = false
	}: {
		weeklyData: WeeklyBar[];
		dateRange?: { startDate: string; endDate: string };
		subtitle?: string;
		isLoading?: boolean;
	} = $props();

	let bars = $derived(computeWeeklyBars(weeklyData));
	let displaySubtitle = $derived(formatWeekSubtitle(dateRange, subtitle));
</script>

<div
	class="bg-brand-card border border-brand-border rounded-6 p-6.5 flex flex-col gap-4.5 min-w-0"
>
	<div class="flex justify-between items-baseline gap-3">
		<h2 class="m-0 text-lg font-bold text-white tracking-tight">
			Appointments this week
		</h2>
		<span class="text-3.25 text-text-secondary shrink-0">{displaySubtitle}</span>
	</div>

	<svg
		role="img"
		aria-label="Appointments per day this week"
		viewBox="0 0 {WEEKLY_CHART_LAYOUT.width} {WEEKLY_CHART_LAYOUT.height}"
		class="w-full h-auto block font-sans select-none transition-opacity duration-200 {isLoading
			? 'opacity-65'
			: 'opacity-100'}"
	>
		<!-- Horizontal gridlines -->
		<line x1="10" y1="190" x2="550" y2="190" stroke="var(--color-brand-border)" />
		<line
			x1="10"
			y1="130"
			x2="550"
			y2="130"
			stroke="var(--color-track-bg)"
			stroke-dasharray="4 6"
		/>
		<line
			x1="10"
			y1="70"
			x2="550"
			y2="70"
			stroke="var(--color-track-bg)"
			stroke-dasharray="4 6"
		/>

		{#each bars as bar (bar.date ?? bar.day)}
			<g>
				<title>{bar.date ? `${bar.day} (${bar.date})` : bar.day}: {bar.count}</title>
				{#if bar.height > 0}
					<rect
						x={bar.x}
						y={bar.y}
						width={WEEKLY_CHART_LAYOUT.barWidth}
						height={bar.height}
						rx={WEEKLY_CHART_LAYOUT.barRadius}
						fill={bar.isHighlight ? 'var(--color-brand-teal)' : 'var(--color-bar-bg)'}
						class="transition-all duration-300"
					/>
				{/if}

				<text
					x={bar.textX}
					y={bar.labelY}
					text-anchor="middle"
					font-size="12"
					font-weight="600"
					fill={bar.isHighlight ? 'var(--color-brand-teal)' : 'var(--color-text-muted)'}
				>
					{bar.count}
				</text>

				<text
					x={bar.textX}
					y="214"
					text-anchor="middle"
					font-size="12"
					font-weight={bar.isHighlight ? '600' : '400'}
					fill={bar.isHighlight
						? 'var(--color-text-primary)'
						: 'var(--color-text-secondary)'}
				>
					{bar.day}
				</text>
			</g>
		{/each}
	</svg>
</div>
