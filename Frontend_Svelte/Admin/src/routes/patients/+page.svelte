<script lang="ts">
	import {
		PatientsHeader,
		PatientsStats,
		PatientsTable,
		PatientDetailsSidebar,
		PatientRecordView,
		PatientFormModal,
		BookAppointmentModal
	} from '#lib';
	import { PatientsController } from '#lib/state';

	const ctrl = new PatientsController();
</script>

<svelte:head>
	<title>Patients - MediDesk</title>
</svelte:head>

{#if ctrl.isRecordScreenOpen && ctrl.selectedPatient}
	<PatientRecordView
		patient={ctrl.selectedPatient}
		onBack={() => (ctrl.isRecordScreenOpen = false)}
		onStatusChange={ctrl.updatePatientStatus}
		onEditDetails={ctrl.openEditPatient}
		onBookAppointment={ctrl.openBooking}
	/>
{:else}
	<main class="box-border flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto p-8 sm:p-10">
		<PatientsHeader bind:searchQuery={ctrl.searchQuery} onAddPatient={ctrl.openAddPatient} />

		<PatientsStats stats={ctrl.stats} />

		<div class="grid min-h-0 flex-1 grid-cols-1 items-start gap-5 xl:grid-cols-[1fr_330px]">
			<PatientsTable
				patients={ctrl.filteredPatients}
				selectedPatientId={ctrl.selectedPatientId}
				bind:activeTab={ctrl.activeTab}
				onSelectPatient={(patient) => (ctrl.selectedPatientId = patient.id)}
			/>

			{#if ctrl.selectedPatient}
				<PatientDetailsSidebar
					patient={ctrl.selectedPatient}
					onOpenFullRecord={ctrl.openFullRecord}
					onBookAppointment={ctrl.openBooking}
					onStatusChange={ctrl.updatePatientStatus}
				/>
			{/if}
		</div>
	</main>
{/if}

<BookAppointmentModal
	open={ctrl.isBookingOpen}
	patient={ctrl.bookingPatient}
	onClose={ctrl.closeBooking}
	onConfirm={ctrl.confirmBooking}
/>

<PatientFormModal
	open={ctrl.isPatientFormOpen}
	patient={ctrl.editPatient}
	onClose={ctrl.closePatientForm}
	onSave={ctrl.savePatientForm}
/>
