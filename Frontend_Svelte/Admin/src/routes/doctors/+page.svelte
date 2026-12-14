<script lang="ts">
	import {
		DoctorCard,
		DoctorFormModal,
		DoctorsHeader,
		DoctorsStats
	} from '#lib/components/doctors/directory';
	import { DOCTOR_SPECIALTY_TABS } from '#lib/mocks/doctors';
	import { createDoctorsState } from '#lib/state/doctors.svelte';

	const state = createDoctorsState();
</script>

<svelte:head>
	<title>Doctors | MediDesk Admin</title>
</svelte:head>

<main class="box-border flex min-w-0 flex-1 flex-col gap-5.5 px-10 py-8">
	<DoctorsHeader bind:searchQuery={state.searchQuery} onAddDoctor={state.openAddModal} />

	<DoctorsStats stats={state.stats} />

	<div class="flex flex-wrap gap-1.5">
		{#each DOCTOR_SPECIALTY_TABS as tab}
			{@const active = state.selectedSpecialty === tab}
			<button
				type="button"
				onclick={() => (state.selectedSpecialty = tab)}
				class="cursor-pointer rounded-full border-0 px-4 py-2 text-xs font-semibold transition {active
					? 'bg-brand-active text-white'
					: 'bg-transparent text-text-secondary hover:text-white'}"
			>
				{tab}
			</button>
		{/each}
	</div>

	{#if state.filteredDoctors.length === 0}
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
	onClose={state.closeFormModal}
	onSave={state.saveDoctor}
/>
