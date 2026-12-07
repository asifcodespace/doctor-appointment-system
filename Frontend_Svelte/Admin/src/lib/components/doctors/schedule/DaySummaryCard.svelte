<script lang="ts">
	import type { DaySummaryStats } from '#lib/types/doctorSchedule';

	let { summary }: { summary: DaySummaryStats } = $props();
</script>

<section
	class="flex flex-col rounded-6 border border-brand-border bg-brand-card p-6"
>
	<h2 class="mb-2.5 text-4.5 font-bold text-white">Day summary</h2>

	<div
		class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm"
	>
		<span class="text-text-secondary">Booked</span>
		<b class="text-text-primary">{summary.booked} appointments</b>
	</div>
	<div
		class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm"
	>
		<span class="text-text-secondary">Free slots</span>
		<b class="text-text-primary">{summary.freeSlots}</b>
	</div>
	<div
		class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm"
	>
		<span class="text-text-secondary">Checked in</span>
		<b class="text-text-primary">{summary.checkedIn}</b>
	</div>
	<div
		class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm"
	>
		<span class="text-text-secondary">Pending approval</span>
		<b class="text-text-primary">{summary.pendingApproval}</b>
	</div>
</section>
