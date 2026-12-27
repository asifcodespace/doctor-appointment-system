<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import {
		ServerErrorBanner,
		PatientsHeader,
		PatientsStats,
		PatientsTable,
		PatientDetailsSidebar,
		PatientRecordView,
		PatientFormModal,
		BookAppointmentModal
	} from '#lib';
	import { PatientsController, useServerStatus } from '#lib/state';
	import { startPeriodicSync } from '#lib/utils/sync.svelte';

	const ctrl = new PatientsController(useServerStatus());

	const requestedSearch = page.url.searchParams.get('search');
	if (requestedSearch) {
		ctrl.searchQuery = requestedSearch;
	}

	const requestedSelectedId = page.url.searchParams.get('selected');
	let hasOpenedSelected = false;

	onMount(() =>
		startPeriodicSync({
			sync: async () => {
				await ctrl.loadData();
				if (requestedSelectedId && !hasOpenedSelected) {
					const match = ctrl.allPatients.find((p) => p.id === requestedSelectedId);
					if (match) {
						hasOpenedSelected = true;
						ctrl.openFullRecord(match);
					}
				}
			},
			isBusy: () => ctrl.isLoading || ctrl.isSaving
		})
	);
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
		<PatientsHeader
			bind:searchQuery={ctrl.searchQuery}
			onSearch={ctrl.handleSearchInput}
			onAddPatient={ctrl.openAddPatient}
		/>

		{#if ctrl.apiError}
			<ServerErrorBanner message={ctrl.apiError} />
		{/if}

		<PatientsStats stats={ctrl.stats} />

		<div class="grid min-h-0 flex-1 grid-cols-1 items-start gap-5 xl:grid-cols-[1fr_330px]">
			<PatientsTable
				patients={ctrl.filteredPatients}
				selectedPatientId={ctrl.selectedPatientId}
				bind:activeTab={ctrl.activeTab}
				onTabChange={ctrl.handleTabChange}
				onSelectPatient={ctrl.selectPatient}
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
