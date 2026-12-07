<script lang="ts">
	import type { WorkingDayToggle } from '#lib/types/doctorSchedule';

	let {
		days,
		onToggle
	}: {
		days: WorkingDayToggle[];
		onToggle: (index: number) => void;
	} = $props();
</script>

<div class="flex flex-col gap-2.5">
	<span class="text-3.25 font-bold text-text-secondary">Working days</span>
	<div class="flex gap-2">
		{#each days as day, index (index)}
			<label
				class="flex min-h-17 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border text-3.25 font-bold transition-colors {day.active
					? 'border-brand-teal bg-brand-active text-white'
					: 'border-btn-border bg-brand-card text-text-muted hover:border-btn-border-hover'}"
			>
				<input
					type="checkbox"
					checked={day.active}
					onchange={() => onToggle(index)}
					class="h-4.5 w-4.5 cursor-pointer accent-brand-teal"
				/>
				{day.label}
			</label>
		{/each}
	</div>
</div>
