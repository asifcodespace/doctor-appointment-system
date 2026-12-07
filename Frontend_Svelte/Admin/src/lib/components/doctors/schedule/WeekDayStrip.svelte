<script lang="ts">
	import type { WeekDaySchedule } from '#lib/types/doctorSchedule';

	let {
		weekDays,
		selectedDayId,
		onSelectDay
	}: {
		weekDays: WeekDaySchedule[];
		selectedDayId: string;
		onSelectDay: (dayId: string) => void;
	} = $props();
</script>

<div class="flex flex-col gap-2.5">
	<div class="flex items-baseline justify-between gap-2">
		<span class="text-3.25 font-bold text-text-muted">Week of 16 November</span>
		<span class="text-3.25 text-text-secondary">Select a day to see its timeline</span>
	</div>

	<div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
		{#each weekDays as day (day.id)}
			{@const isSelected = day.id === selectedDayId}
			<button
				type="button"
				onclick={() => onSelectDay(day.id)}
				aria-pressed={isSelected}
				class="flex min-h-19 cursor-pointer flex-col items-center justify-center gap-1 rounded-4.5 border px-2 py-2.5 leading-snug transition-colors {isSelected
					? 'border-brand-teal bg-brand-teal text-brand-bg'
					: 'border-btn-border bg-brand-card text-text-primary hover:border-btn-border-hover'}"
			>
				<span class="text-xs font-semibold">{day.dayShort}</span>
				<span class="text-xl font-extrabold">{day.dayNumber}</span>
				<span class="text-2.75 font-semibold opacity-85">
					{day.isOff ? 'Off' : `${day.bookedCount} booked`}
				</span>
			</button>
		{/each}
	</div>
</div>
