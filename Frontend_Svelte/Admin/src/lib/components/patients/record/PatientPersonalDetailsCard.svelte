<script lang="ts">
	import type { PatientRecord } from '#lib/types/patient';

	let { patient }: { patient: PatientRecord } = $props();

	let detailFields = $derived([
		{ label: 'Age', value: `${patient.age} years`, truncate: false },
		{ label: 'Gender', value: patient.gender, truncate: false },
		{ label: 'Blood group', value: patient.bloodGroup, truncate: false },
		{ label: 'Phone', value: patient.phone || '[PHONE NUMBER]', truncate: true },
		{ label: 'Email', value: patient.email || '[EMAIL ADDRESS]', truncate: true },
		{ label: 'Address', value: patient.address || 'Mymensingh', truncate: true }
	]);
</script>

<section class="flex flex-col gap-4.5 rounded-6 border border-brand-border bg-brand-card p-6">
	<h2 class="m-0 text-lg font-bold text-white">Personal details</h2>
	<div class="grid grid-cols-3 gap-5">
		{#each detailFields as field (field.label)}
			<div class="flex flex-col gap-1">
				<span class="text-xs text-text-secondary">{field.label}</span>
				<span
					class="text-15px font-semibold text-text-primary {field.truncate ? 'truncate' : ''}"
				>
					{field.value}
				</span>
			</div>
		{/each}
	</div>
</section>
