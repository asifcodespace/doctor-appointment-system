<script lang="ts">
	import type { PatientRecord } from '#lib/types/patient';
	import { Avatar } from '#lib/components/ui';

	let { patient = null }: { patient?: PatientRecord | null } = $props();
</script>

<section class="flex flex-col gap-3">
	<h3 class="m-0 text-xs font-bold tracking-widest text-text-secondary uppercase">
		1. Patient
	</h3>
	<div
		class="flex items-center justify-between gap-4 rounded-4.5 border border-btn-border bg-track-bg px-4 py-3.5"
	>
		{#if patient}
			<div class="flex items-center gap-3.5">
				<Avatar initials={patient.initials} bg={patient.avatarBg} sizeClass="h-11 w-11 text-sm font-bold" />
				<div>
					<div class="font-bold text-white leading-snug">{patient.name}</div>
					<div class="mt-0.5 text-xs text-text-secondary">
						{patient.id} · {patient.age} · {patient.gender}
					</div>
				</div>
			</div>
		{:else}
			<div class="flex items-center gap-3.5">
				<span
					class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-active text-sm font-bold text-text-secondary"
				>
					?
				</span>
				<div>
					<div class="font-semibold text-text-muted leading-snug">No patient selected</div>
					<div class="mt-0.5 text-xs text-text-secondary">Search to assign a patient</div>
				</div>
			</div>
		{/if}
		<button
			type="button"
			class="shrink-0 cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-brand-teal hover:underline"
		>
			Change
		</button>
	</div>
</section>
