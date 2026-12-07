<script lang="ts">
	import type { PatientRecord, PatientStatus } from '#lib/types/patient';
	import { PATIENT_STATUS_OPTIONS } from '#lib/mocks/patients';
	import { Avatar } from '#lib/components/ui';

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

	function handleStatusSelect(e: Event) {
		const target = e.target as HTMLSelectElement;
		if (target) {
			onStatusChange?.(target.value as PatientStatus);
		}
	}
</script>

<header class="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
	<div class="flex items-center gap-5">
		<Avatar
			initials={patient.initials}
			bg={patient.avatarBg}
			sizeClass="h-19 w-19 text-26px font-extrabold"
		/>
		<div>
			<button
				type="button"
				onclick={() => onBack?.()}
				class="flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-13px font-semibold text-brand-teal hover:underline"
			>
				← Back to patients
			</button>
			<h1 class="m-0 mt-1 text-32px font-extrabold tracking-tight text-white">
				{patient.name}
			</h1>
			<p class="m-0 mt-1 text-sm text-text-secondary">
				{patient.id} · Patient since {patient.patientSince}
			</p>
		</div>
	</div>

	<div class="flex flex-wrap items-center gap-3">
		<label class="flex items-center gap-2.5 text-13px text-text-secondary">
			Status
			<div class="relative inline-flex items-center">
				<select
					aria-label="Patient status"
					value={patient.status}
					onchange={handleStatusSelect}
					class="min-h-11.5 cursor-pointer appearance-none rounded-3.5 border border-btn-border bg-brand-card pr-9.5 pl-4 text-sm font-semibold text-text-primary outline-none transition-colors focus:border-brand-teal"
				>
					{#each PATIENT_STATUS_OPTIONS as status (status)}
						<option value={status} class="bg-brand-card text-text-primary">{status}</option>
					{/each}
				</select>
				<svg
					aria-hidden="true"
					width="14"
					height="14"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="pointer-events-none absolute right-3.5 text-text-secondary"
				>
					<polyline points="6 9 12 15 18 9"></polyline>
				</svg>
			</div>
		</label>

		<button
			type="button"
			onclick={() => onEditDetails?.(patient)}
			class="min-h-11.5 cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-5 text-sm font-semibold text-text-primary transition-all hover:bg-btn-hover active:scale-98"
		>
			Edit details
		</button>

		<button
			type="button"
			onclick={() => onBookAppointment?.(patient)}
			class="min-h-11.5 cursor-pointer rounded-3.5 border-0 bg-brand-teal px-5.5 text-sm font-bold text-brand-bg transition-all hover:opacity-90 active:scale-98"
		>
			Book appointment
		</button>
	</div>
</header>
