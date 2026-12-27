<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import {
		ServerErrorBanner,
		AppointmentsHeader,
		AppointmentsStats,
		AppointmentsTable,
		AppointmentDetailsDrawer,
		BookAppointmentModal,
		CancelAppointmentModal,
		RescheduleAppointmentModal
	} from '#lib';
	import { APPOINTMENT_FILTER_TABS } from '#lib/mocks/appointments';
	import { AppointmentsController, useServerStatus, type AppointmentFilter } from '#lib/state';
	import { startPeriodicSync } from '#lib/utils/sync.svelte';

	const ctrl = new AppointmentsController(useServerStatus());

	const requestedStatus = page.url.searchParams.get('status');
	if (requestedStatus && APPOINTMENT_FILTER_TABS.includes(requestedStatus as AppointmentFilter)) {
		ctrl.activeFilter = requestedStatus as AppointmentFilter;
	}

	const requestedSelectedId = page.url.searchParams.get('selected');
	let hasOpenedSelected = false;

	onMount(() =>
		startPeriodicSync({
			sync: async () => {
				await ctrl.loadData();
				if (requestedSelectedId && !hasOpenedSelected) {
					const match = ctrl.appointments.find((apt) => apt.id === requestedSelectedId);
					if (match) {
						ctrl.selectedAppointment = match;
						hasOpenedSelected = true;
					}
				}
			},
			isBusy: () => ctrl.isRefreshing
		})
	);
</script>

<svelte:head>
	<title>Appointments - MediDesk Admin</title>
</svelte:head>

<main class="box-border flex min-w-0 flex-1 flex-col gap-7 p-8 lg:p-10">
	<AppointmentsHeader
		bind:searchQuery={ctrl.searchQuery}
		isRefreshing={ctrl.isRefreshing}
		onSearch={ctrl.handleSearchInput}
		onRefresh={ctrl.handleRefresh}
		onNewAppointment={() => (ctrl.isBookingOpen = true)}
	/>

	{#if ctrl.apiError}
		<ServerErrorBanner message={ctrl.apiError} />
	{/if}

	<AppointmentsStats stats={ctrl.stats} />

	<AppointmentsTable
		appointments={ctrl.filteredAppointments}
		pagination={ctrl.pagination}
		activeFilter={ctrl.activeFilter}
		currentPage={ctrl.currentPage}
		onFilterChange={(filter) => (ctrl.activeFilter = filter)}
		onPageChange={ctrl.goToPage}
		onViewAppointment={(apt) => (ctrl.selectedAppointment = apt)}
	/>
</main>

<AppointmentDetailsDrawer
	appointment={ctrl.selectedAppointment}
	onClose={() => (ctrl.selectedAppointment = null)}
	onStatusChange={ctrl.handleStatusChange}
	onReschedule={(apt) => (ctrl.rescheduleTarget = apt)}
	onRequestCancel={(apt) => (ctrl.cancelTarget = apt)}
/>

<CancelAppointmentModal
	appointment={ctrl.cancelTarget}
	onKeep={() => (ctrl.cancelTarget = null)}
	onConfirmCancel={ctrl.handleConfirmCancel}
/>

<RescheduleAppointmentModal
	appointment={ctrl.rescheduleTarget}
	onKeep={() => (ctrl.rescheduleTarget = null)}
	onConfirmReschedule={ctrl.handleConfirmReschedule}
/>

<BookAppointmentModal
	open={ctrl.isBookingOpen}
	patient={null}
	onClose={() => (ctrl.isBookingOpen = false)}
	onConfirm={ctrl.handleBookingConfirm}
/>
