<script lang="ts">
	import { onMount } from 'svelte';
	import {
		DeleteDoctorModal,
		DoctorCard,
		DoctorFormModal,
		DoctorsHeader,
		DoctorsStats
	} from '#lib/components/doctors/directory';
	import { ServerErrorBanner } from '#lib/components/ui';
	import { DOCTOR_SPECIALTY_TABS } from '#lib/mocks/doctors';
	import { useServerStatus } from '#lib/state';
	import { createDoctorsState } from '#lib/state/doctors.svelte';
	import { startPeriodicSync } from '#lib/utils/sync.svelte';

	const state = createDoctorsState(useServerStatus());

	onMount(() =>
		startPeriodicSync({
			sync: state.loadData,
			isBusy: () => state.isLoading || state.isSaving || state.isDeleting
		})
	);
</script>

<svelte:head>
	<title>Doctors | MediDesk Admin</title>
</svelte:head>

<main class="box-border flex min-w-0 flex-1 flex-col gap-5.5 px-10 py-8">
	<DoctorsHeader
		bind:searchQuery={state.searchQuery}
		onSearch={state.handleSearchInput}
		onAddDoctor={state.openAddModal}
	/>

	{#if state.apiError}
		<ServerErrorBanner message={state.apiError} />
	{/if}

	<DoctorsStats stats={state.stats} />

	<div class="flex flex-wrap gap-1.5">
		{#each DOCTOR_SPECIALTY_TABS as tab}
			{@const active = state.selectedSpecialty === tab}
			<button
				type="button"
				onclick={() => state.handleSpecialtyChange(tab)}
				class="cursor-pointer rounded-full border-0 px-4 py-2 text-xs font-semibold transition {active
					? 'bg-brand-active text-white'
					: 'bg-transparent text-text-secondary hover:text-white'}"
			>
				{tab}
			</button>
		{/each}
	</div>

	{#if state.isLoading && state.doctors.length === 0}
		<div
			class="flex flex-col items-center justify-center rounded-3xl border border-brand-border bg-brand-card py-14 text-center"
		>
			<p class="text-sm font-medium text-text-secondary">Loading doctors...</p>
		</div>
	{:else if state.filteredDoctors.length === 0}
		<div
			class="flex flex-col items-center justify-center rounded-3xl border border-brand-border bg-brand-card py-14 text-center"
		>
			<p class="text-base font-semibold text-white">No doctors found</p>
			<p class="mt-1 text-xs text-text-secondary">
				Try adjusting your search query or specialty filter.
			</p>
		</div>
	{:else}
		<section class="grid grid-cols-1 gap-4.5 md:grid-cols-2 xl:grid-cols-3">
			{#each state.filteredDoctors as doctor (doctor.id)}
				<DoctorCard {doctor} onEdit={state.openEditModal} />
			{/each}
		</section>
	{/if}
</main>

<DoctorFormModal
	open={state.formModalOpen}
	doctor={state.editingDoctor}
	isSaving={state.isSaving}
	errorMessage={state.formError}
	onClose={state.closeFormModal}
	onSave={state.saveDoctor}
	onDelete={state.requestDeleteDoctor}
/>

<DeleteDoctorModal
	doctor={state.deletingDoctor}
	isDeleting={state.isDeleting}
	errorMessage={state.deleteError}
	onCancel={state.cancelDeleteDoctor}
	onConfirm={state.confirmDeleteDoctor}
/>
