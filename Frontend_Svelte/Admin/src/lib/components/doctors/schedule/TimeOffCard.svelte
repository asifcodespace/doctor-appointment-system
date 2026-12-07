<script lang="ts">
	import type { TimeOffEntry } from '#lib/types/doctorSchedule';

	let {
		entries,
		onAddTimeOff
	}: {
		entries: TimeOffEntry[];
		onAddTimeOff: () => void;
	} = $props();
</script>

<section
	class="flex flex-col gap-3.5 rounded-6 border border-brand-border bg-brand-card p-6"
>
	<div class="flex items-baseline justify-between gap-2">
		<h2 class="text-4.5 font-bold text-white">Time off</h2>
		<button
			type="button"
			onclick={onAddTimeOff}
			class="cursor-pointer border-0 bg-transparent p-0 text-3.25 font-semibold text-brand-teal hover:underline"
		>
			Add time off
		</button>
	</div>

	{#if entries.length === 0}
		<p class="text-3.25 text-text-secondary">No upcoming time off scheduled.</p>
	{:else}
		<div class="flex flex-col gap-2.5">
			{#each entries as entry (entry.id)}
				<div
					class="flex items-center justify-between gap-3 rounded-2xl bg-btn-dark px-4 py-3 text-sm"
				>
					<span class="font-semibold text-text-primary">{entry.dateLabel}</span>
					<span class="font-semibold text-status-amber">{entry.reason}</span>
				</div>
			{/each}
		</div>
	{/if}
</section>
