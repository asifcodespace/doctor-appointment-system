<script lang="ts">
	import type { PatientRecord } from '#lib/types/patient';
	import { PATIENT_FILTER_TABS } from '#lib/mocks/patients';
	import { Avatar, FilterTabs } from '#lib/components/ui';
	import PatientStatusBadge from './PatientStatusBadge.svelte';

	type PatientFilterTab = (typeof PATIENT_FILTER_TABS)[number];

	let {
		patients,
		selectedPatientId,
		activeTab = $bindable('All'),
		onTabChange,
		onSelectPatient
	}: {
		patients: PatientRecord[];
		selectedPatientId: string;
		activeTab: PatientFilterTab;
		onTabChange?: (tab: PatientFilterTab) => void;
		onSelectPatient: (patient: PatientRecord) => void;
	} = $props();
</script>

<section
	class="flex min-w-0 flex-col overflow-hidden rounded-6 border border-brand-border bg-brand-card"
>
	<!-- Top Bar / Filter Tabs -->
	<div class="flex items-center justify-between border-b border-brand-border-subtle px-5.5 py-5">
		<h2 class="m-0 text-lg font-bold text-white">All patients</h2>
		<FilterTabs
			tabs={PATIENT_FILTER_TABS}
			{activeTab}
			onChange={(tab) => {
				activeTab = tab;
				onTabChange?.(tab);
			}}
		/>
	</div>

	<!-- Table Content -->
	<div class="overflow-x-auto">
		<div class="min-w-140">
			<div
				class="grid grid-cols-[2.4fr_1fr_1.5fr_1.2fr] items-center gap-4 px-5.5 py-3 text-xs font-semibold tracking-wider text-text-secondary uppercase"
			>
				<div>PATIENT</div>
				<div>LAST VISIT</div>
				<div>NEXT APPOINTMENT</div>
				<div>STATUS</div>
			</div>

			<div class="divide-y divide-brand-border-subtle">
				{#each patients as patient (patient.id)}
					{@const isSelected = selectedPatientId === patient.id}
					<button
						type="button"
						onclick={() => onSelectPatient(patient)}
						class="grid w-full cursor-pointer grid-cols-[2.4fr_1fr_1.5fr_1.2fr] items-center gap-4 border-0 px-5.5 py-3.25 text-left text-sm transition-colors {isSelected
							? 'bg-track-bg'
							: 'bg-transparent hover:bg-track-bg/50'}"
					>
						<div class="flex min-w-0 items-center gap-3">
							<Avatar initials={patient.initials} bg={patient.avatarBg} />
							<div class="min-w-0">
								<div class="truncate font-semibold text-text-primary">
									{patient.name}
								</div>
								<div class="text-xs text-text-secondary">
									{patient.id} · {patient.age} · {patient.gender === 'Female'
										? 'F'
										: patient.gender === 'Male'
											? 'M'
											: 'O'}
								</div>
							</div>
						</div>

						<div class="text-sm text-text-muted">{patient.lastVisit}</div>

						<div
							class="truncate text-sm {patient.nextAppointmentText === 'Not booked'
								? 'text-text-secondary'
								: 'font-medium text-text-primary'}"
						>
							{patient.nextAppointmentText}
						</div>

						<div>
							<PatientStatusBadge status={patient.status} />
						</div>
					</button>
				{/each}

				{#if patients.length === 0}
					<div class="px-5.5 py-12 text-center text-sm text-text-secondary">
						No patients match the search or filter criteria.
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>
