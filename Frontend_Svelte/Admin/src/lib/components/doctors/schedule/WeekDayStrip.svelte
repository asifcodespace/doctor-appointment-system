<script lang="ts">
	import type { WeekDaySchedule } from "#lib/types/doctorSchedule";

	let {
		weekLabel,
		isCurrentWeek,
		weekDays,
		selectedDayId,
		onSelectDay,
		onPrevWeek,
		onNextWeek,
		onThisWeek,
	}: {
		weekLabel: string;
		isCurrentWeek: boolean;
		weekDays: WeekDaySchedule[];
		selectedDayId: string;
		onSelectDay: (dayId: string) => void;
		onPrevWeek: () => void;
		onNextWeek: () => void;
		onThisWeek: () => void;
	} = $props();
</script>

<div class="flex flex-col gap-2.5">
	<div class="flex flex-wrap items-baseline justify-between gap-3">
		<div class="flex items-center gap-2.5">
			<button
				type="button"
				onclick={onPrevWeek}
				aria-label="Previous week"
				class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-3.5 border border-btn-border bg-btn-bg text-text-primary transition-colors hover:border-btn-border-hover"
			>
				<svg
					aria-hidden="true"
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M15 6l-6 6 6 6"></path>
				</svg>
			</button>

			<span
				class="min-w-37.5 text-center text-15px font-bold text-text-primary"
			>
				{weekLabel}
			</span>

			<button
				type="button"
				onclick={onNextWeek}
				aria-label="Next week"
				class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-3.5 border border-btn-border bg-btn-bg text-text-primary transition-colors hover:border-btn-border-hover"
			>
				<svg
					aria-hidden="true"
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.4"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M9 6l6 6-6 6"></path>
				</svg>
			</button>

			<button
				type="button"
				onclick={onThisWeek}
				aria-current={isCurrentWeek ? "date" : undefined}
				class="min-h-11 cursor-pointer rounded-3.5 border border-brand-teal bg-transparent px-4 text-13px font-bold text-brand-teal transition-colors hover:bg-brand-teal/10"
			>
				This week
			</button>
		</div>

		<span class="text-13px text-text-secondary">
			Select a day to see its timeline
		</span>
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
				<span class="text-11px font-semibold opacity-85">
					{day.isOff ? "Off" : `${day.bookedCount} booked`}
				</span>
			</button>
		{/each}
	</div>
</div>
