<script lang="ts">
	import type { VisitHistoryItem } from '#lib/types/patient';

	let {
		visits,
		totalVisits
	}: {
		visits: VisitHistoryItem[];
		totalVisits: number;
	} = $props();

	const STATUS_BADGE_CLASSES: Record<VisitHistoryItem['status'], string> = {
		Completed: 'bg-status-green/15 text-status-green',
		Confirmed: 'bg-status-green/15 text-status-green',
		'Checked in': 'bg-status-blue/15 text-status-blue',
		Pending: 'bg-status-amber/15 text-status-amber',
		Cancelled: 'bg-status-red/15 text-status-red'
	};
</script>

<section
	class="flex flex-col rounded-6 border border-brand-border bg-brand-card p-6 pb-2.5"
>
	<div class="flex items-baseline justify-between pb-2.5">
		<h2 class="m-0 text-lg font-bold text-white">Visit history</h2>
		<span class="text-13px text-text-secondary">
			{totalVisits} visits in total
		</span>
	</div>

	<div class="divide-y divide-brand-border-subtle">
		{#each visits as visit, i (visit.date + visit.title + i)}
			<div class="flex items-center gap-4 py-3.5">
				<span class="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal"></span>
				<span class="w-27.5 shrink-0 text-13px text-text-secondary">
					{visit.date}
				</span>
				<div class="min-w-0 flex-1">
					<div class="truncate font-semibold text-text-primary">
						{visit.title}
					</div>
					<div class="truncate text-xs text-text-secondary">
						{visit.doctor}
					</div>
				</div>
				<span
					class="rounded-full px-3 py-1.25 text-xs font-semibold {STATUS_BADGE_CLASSES[visit.status] ??
						'bg-status-green/15 text-status-green'}"
				>
					{visit.status}
				</span>
			</div>
		{:else}
			<div class="py-6 text-center text-sm text-text-secondary">
				No visits recorded yet.
			</div>
		{/each}
	</div>
</section>
