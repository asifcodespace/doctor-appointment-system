<script lang="ts">
	import type { PatientRecord, PatientStatus } from '#lib/types/patient';
	import { PATIENT_STATUS_OPTIONS } from '#lib/mocks/patients';
	import { getPatientStatusStyle } from '#lib/utils/status';
	import type { DropdownOption } from '#lib/types/ui';
	import { Avatar, DropdownSelect } from '#lib/components/ui';
	import PatientNextAppointmentCard from './PatientNextAppointmentCard.svelte';

	let {
		patient,
		onOpenFullRecord,
		onBookAppointment,
		onStatusChange
	}: {
		patient: PatientRecord;
		onOpenFullRecord?: (patient: PatientRecord) => void;
		onBookAppointment?: (patient: PatientRecord) => void;
		onStatusChange?: (status: PatientStatus) => void;
	} = $props();

	const statusOptions: DropdownOption<PatientStatus>[] = PATIENT_STATUS_OPTIONS.map((status) => ({
		value: status,
		color: getPatientStatusStyle(status).color
	}));

	let vitals = $derived([
		{ label: 'Age', value: `${patient.age} years` },
		{ label: 'Gender', value: patient.gender },
		{ label: 'Blood group', value: patient.bloodGroup },
		{ label: 'Total visits', value: `${patient.totalVisits}` }
	]);
</script>

<aside class="flex min-w-0 flex-col gap-5.5 rounded-6 border border-brand-border bg-brand-card p-6.5">
	<!-- Patient Profile Avatar & Name -->
	<div class="flex flex-col items-center gap-2.5 text-center">
		<Avatar
			initials={patient.initials}
			bg={patient.avatarBg}
			sizeClass="h-21 w-21 text-28px font-extrabold"
		/>
		<div>
			<div class="text-xl font-bold tracking-tight text-white">{patient.name}</div>
			<div class="mt-0.5 text-13px text-text-secondary">
				{patient.id} · Patient since {patient.patientSince}
			</div>
		</div>
	</div>

	<!-- Vitals / Key Info Grid -->
	<div class="grid grid-cols-2 gap-4 border-t border-b border-brand-border py-4.5">
		{#each vitals as item (item.label)}
			<div class="flex flex-col gap-0.5">
				<span class="text-xs text-text-secondary">{item.label}</span>
				<span class="text-15px font-semibold text-text-primary">{item.value}</span>
			</div>
		{/each}
	</div>

	<PatientNextAppointmentCard
		details={patient.nextAppointmentDetails}
		fallbackText={patient.nextAppointmentText}
		variant="sidebar"
	/>

	<div class="flex flex-col gap-2">
		<span class="text-xs font-bold text-text-muted">Patient status</span>
		<DropdownSelect
			options={statusOptions}
			value={patient.status}
			ariaLabel="Patient status"
			colorLabel
			triggerClass="min-h-12 rounded-2xl border-btn-border bg-btn-dark px-4 font-semibold text-text-primary hover:border-btn-border-hover hover:bg-btn-hover"
			onSelect={(status) => onStatusChange?.(status)}
		/>
	</div>

	<!-- Action Buttons -->
	<div class="mt-auto flex flex-col gap-2.5 pt-2">
		<button
			type="button"
			onclick={() => onOpenFullRecord?.(patient)}
			class="min-h-12 cursor-pointer rounded-xl border-0 bg-brand-teal text-sm font-bold text-brand-bg transition-all hover:opacity-90 active:scale-98"
		>
			Open full record
		</button>
		<button
			type="button"
			onclick={() => onBookAppointment?.(patient)}
			class="min-h-12 cursor-pointer rounded-xl border border-btn-border bg-btn-dark text-sm font-semibold text-text-primary transition-all hover:bg-btn-hover active:scale-98"
		>
			Book appointment
		</button>
	</div>
</aside>
