<script lang="ts">
	import type { UpcomingDay } from '#lib/utils/date';

	let {
		days,
		selectedIso,
		variant = 'grid',
		onSelect
	}: {
		days: UpcomingDay[];
		selectedIso: string;
		variant?: 'grid' | 'scroll';
		onSelect: (day: UpcomingDay, index: number) => void;
	} = $props();
</script>

{#if variant === 'grid'}
	<div class="flex gap-2.5">
		{#each days as day, i (day.iso)}
			{@const isSelected = selectedIso === day.iso}
			<button
				type="button"
				onclick={() => onSelect(day, i)}
				class="flex min-h-17.5 flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-3 font-semibold transition-all {isSelected
					? 'border-brand-teal bg-brand-teal text-brand-bg'
					: 'border-btn-border bg-brand-card text-text-primary hover:border-brand-teal/50'}"
			>
				<span class="text-xs font-semibold leading-tight">{day.dayName}</span>
				<span class="mt-0.5 text-2xl font-extrabold leading-tight">{day.dayNum}</span>
			</button>
		{/each}
	</div>
{:else}
	<div class="flex gap-3 overflow-x-auto pb-1">
		{#each days as day, i (day.iso)}
			{@const isSelected = selectedIso === day.iso}
			<button
				type="button"
				onclick={() => onSelect(day, i)}
				class="flex shrink-0 cursor-pointer flex-col items-center gap-1 rounded-2xl border-0 px-4 py-2.5 text-center transition-colors {isSelected
					? 'bg-brand-teal text-brand-bg'
					: 'bg-transparent text-text-primary hover:bg-brand-active/40'}"
			>
				<span
					class="text-xs font-semibold leading-none {isSelected
						? 'opacity-80'
						: 'text-text-secondary'}"
				>
					{day.dayName}
				</span>
				<span class="text-xl font-extrabold leading-none">{day.dayNum}</span>
			</button>
		{/each}
	</div>
{/if}
