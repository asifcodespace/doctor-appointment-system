<script lang="ts">
	import type { TimeOffEntry } from '#lib/types/doctorSchedule';

	let {
		entries,
		onAddTimeOff,
		onEditTimeOff,
		onDeleteTimeOff
	}: {
		entries: TimeOffEntry[];
		onAddTimeOff: () => void;
		onEditTimeOff: (entry: TimeOffEntry) => void;
		onDeleteTimeOff: (entry: TimeOffEntry) => void;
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
			class="cursor-pointer border-0 bg-transparent p-0 text-13px font-semibold text-brand-teal hover:underline"
		>
			Add time off
		</button>
	</div>

	{#if entries.length === 0}
		<p class="text-13px text-text-secondary">No upcoming time off scheduled.</p>
	{:else}
		<div class="flex flex-col gap-2.5">
			{#each entries as entry (entry.id)}
				<div
					class="flex items-center justify-between gap-2 rounded-2xl bg-btn-dark py-1.5 pr-2 pl-4 text-sm"
				>
					<div class="flex min-w-0 flex-col">
						<span class="truncate font-semibold text-text-primary">{entry.dateLabel}</span>
						<span class="truncate text-xs font-semibold text-status-amber">{entry.reason}</span>
					</div>

					<div class="flex flex-none gap-1">
						<button
							type="button"
							onclick={() => onEditTimeOff(entry)}
							aria-label={`Edit time off ${entry.dateLabel}`}
							class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-0 bg-transparent text-text-muted transition-colors hover:bg-brand-active hover:text-white"
						>
							<svg
								aria-hidden="true"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path d="M12 20h9"></path>
								<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path>
							</svg>
						</button>
						<button
							type="button"
							onclick={() => onDeleteTimeOff(entry)}
							aria-label={`Delete time off ${entry.dateLabel}`}
							class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-0 bg-transparent text-red-300 transition-colors hover:bg-red-500/15 hover:text-red-200"
						>
							<svg
								aria-hidden="true"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path d="M3 6h18"></path>
								<path d="M8 6V4h8v2"></path>
								<path d="M19 6l-1 14H6L5 6"></path>
							</svg>
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</section>
