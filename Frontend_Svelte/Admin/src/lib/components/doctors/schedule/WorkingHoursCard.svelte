<script lang="ts">
	import type { WorkingHoursConfig } from '#lib/types/doctorSchedule';

	let { config }: { config: WorkingHoursConfig } = $props();
</script>

<section
	class="flex flex-col gap-4 rounded-6 border border-brand-border bg-brand-card p-6"
>
	<h2 class="text-4.5 font-bold text-white">Working hours</h2>

	<div class="flex flex-wrap gap-1.5">
		{#each config.days as day}
			<span
				class="flex h-8.5 w-8.5 items-center justify-center rounded-full border text-xs font-bold {day.active
					? 'border-brand-teal bg-brand-active text-brand-teal'
					: 'border-btn-border bg-transparent text-text-muted'}"
			>
				{day.label}
			</span>
		{/each}
	</div>

	<div class="text-sm leading-relaxed text-text-muted">
		{config.hoursRange} · Lunch {config.lunchRange} · {config.slotDurationMinutes} min per visit
	</div>
</section>
