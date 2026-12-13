<script lang="ts">
	import type { PatientRecord, PatientStatus } from '#lib/types/patient';
	import PatientNextAppointmentCard from '../PatientNextAppointmentCard.svelte';
	import PatientAllergiesCard from './PatientAllergiesCard.svelte';
	import PatientNotesCard from './PatientNotesCard.svelte';
	import PatientPersonalDetailsCard from './PatientPersonalDetailsCard.svelte';
	import PatientPrescriptionsCard from './PatientPrescriptionsCard.svelte';
	import PatientRecordHeader from './PatientRecordHeader.svelte';
	import PatientVisitHistoryCard from './PatientVisitHistoryCard.svelte';

	let {
		patient,
		onBack,
		onStatusChange,
		onEditDetails,
		onBookAppointment
	}: {
		patient: PatientRecord;
		onBack?: () => void;
		onStatusChange?: (status: PatientStatus) => void;
		onEditDetails?: (patient: PatientRecord) => void;
		onBookAppointment?: (patient: PatientRecord) => void;
	} = $props();

	let allergies = $derived(
		patient.allergiesAndConditions && patient.allergiesAndConditions.length > 0
			? patient.allergiesAndConditions
			: ['No known allergies']
	);

	let notesText = $derived(
		patient.doctorNotes || patient.notes || 'No doctor notes recorded yet.'
	);

	let visits = $derived(
		patient.visitHistory && patient.visitHistory.length > 0
			? patient.visitHistory
			: [
					{
						date: patient.lastVisit,
						title: 'General consultation',
						doctor: 'Dr Nafis Tarafder',
						status: 'Completed' as const
					}
				]
	);

	let prescriptionsList = $derived(
		patient.prescriptions && patient.prescriptions.length > 0
			? patient.prescriptions
			: [
					{
						name: 'No active prescription',
						dosage: 'None',
						date: patient.lastVisit
					}
				]
	);
</script>

<main class="box-border flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto p-8 sm:p-10">
	<PatientRecordHeader
		{patient}
		{onBack}
		{onStatusChange}
		{onEditDetails}
		{onBookAppointment}
	/>

	<div class="grid min-h-0 flex-1 grid-cols-1 items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
		<div class="flex min-w-0 flex-col gap-5">
			<PatientPersonalDetailsCard {patient} />
			<PatientVisitHistoryCard {visits} totalVisits={patient.totalVisits} />
		</div>

		<div class="flex min-w-0 flex-col gap-5">
			<PatientNextAppointmentCard
				details={patient.nextAppointmentDetails}
				fallbackText={patient.nextAppointmentText}
				variant="record"
			/>
			<PatientAllergiesCard {allergies} />
			<PatientNotesCard notes={notesText} />
			<PatientPrescriptionsCard prescriptions={prescriptionsList} />
		</div>
	</div>
</main>
