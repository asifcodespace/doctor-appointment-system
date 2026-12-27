<script lang="ts">
	import type { PrescriptionItem } from '#lib/types/patient';

	let { prescriptions }: { prescriptions: PrescriptionItem[] } = $props();
</script>

<section class="flex flex-col rounded-6 border border-brand-border bg-brand-card p-6 pb-3">
	<h2 class="m-0 pb-2.5 text-lg font-bold text-white">Prescriptions</h2>
	<div class="divide-y divide-brand-border-subtle">
		{#each prescriptions as rx, i (rx.name + rx.date + i)}
			<div class="flex items-center justify-between gap-3 py-3">
				<div class="min-w-0">
					<div class="truncate font-semibold text-text-primary">
						{rx.name}
					</div>
					<div class="truncate text-xs text-text-secondary">
						{rx.dosage}
					</div>
				</div>
				<span class="shrink-0 text-xs text-text-secondary">
					{rx.date}
				</span>
			</div>
		{:else}
			<div class="py-5 text-center text-sm text-text-secondary">
				No active prescriptions.
			</div>
		{/each}
	</div>
</section>
