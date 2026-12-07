<script lang="ts">
	import type { Appointment, Pagination as PaginationType } from '#lib/types/appointment';
	import { APPOINTMENT_FILTER_TABS } from '#lib/mocks/appointments';
	import { FilterTabs, PaginationControls } from '#lib/components/ui';
	import AppointmentTableRow from './AppointmentTableRow.svelte';

	type AppointmentFilter = (typeof APPOINTMENT_FILTER_TABS)[number];

	let {
		appointments = [],
		pagination,
		activeFilter = 'All',
		currentPage = 1,
		onFilterChange,
		onPageChange,
		onViewAppointment
	}: {
		appointments: Appointment[];
		pagination: PaginationType;
		activeFilter: AppointmentFilter;
		currentPage: number;
		onFilterChange: (filter: AppointmentFilter) => void;
		onPageChange: (page: number) => void;
		onViewAppointment?: (appointment: Appointment) => void;
	} = $props();
</script>

<section class="overflow-hidden rounded-3xl border border-brand-border bg-brand-card">
	<!-- Header inside table card -->
	<div class="flex flex-wrap items-center justify-between gap-3 p-5.5 px-6">
		<div class="flex items-center gap-3">
			<h2 class="m-0 text-lg font-bold text-white">Upcoming appointments</h2>
		</div>

		<FilterTabs tabs={APPOINTMENT_FILTER_TABS} activeTab={activeFilter} onChange={onFilterChange} />
	</div>

	<!-- Table Content -->
	<div class="overflow-x-auto">
		<div
			class="grid min-w-225 grid-cols-[2.2fr_1.8fr_1.4fr_1.5fr_1.3fr_80px] items-center gap-4 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-secondary"
		>
			<div>Patient</div>
			<div>Doctor</div>
			<div>Date and time</div>
			<div>Type</div>
			<div>Status</div>
			<div></div>
		</div>

		{#if appointments.length === 0}
			<div
				class="border-t border-brand-border-subtle px-6 py-12 text-center text-sm text-text-secondary"
			>
				No appointments found matching your criteria.
			</div>
		{:else}
			{#each appointments as apt (apt.id)}
				<AppointmentTableRow appointment={apt} onView={onViewAppointment} />
			{/each}
		{/if}
	</div>

	<PaginationControls {pagination} {currentPage} itemLabel="appointments" {onPageChange} />
</section>
