<script lang="ts">
	import type { PatientRecord, PatientStatus } from '#lib/types/patient';
	import {
		PATIENT_BLOOD_GROUPS,
		PATIENT_GENDER_OPTIONS,
		PATIENT_STATUS_OPTIONS
	} from '#lib/mocks/patients';
	import { initialsFromName } from '#lib/utils/string';
	import { Modal } from '#lib/components/ui';

	let {
		open = false,
		patient = null,
		onClose,
		onSave
	}: {
		open: boolean;
		patient?: PatientRecord | null;
		onClose: () => void;
		onSave: (data: Partial<PatientRecord>) => void;
	} = $props();

	let name = $state('');
	let age = $state('');
	let gender = $state<(typeof PATIENT_GENDER_OPTIONS)[number]>('Female');
	let bloodGroup = $state<(typeof PATIENT_BLOOD_GROUPS)[number]>('Not known');
	let phone = $state('');
	let email = $state('');
	let address = $state('');
	let allergies = $state('');
	let status = $state<PatientStatus>('New');

	$effect(() => {
		if (open) {
			name = patient?.name ?? '';
			age = patient?.age?.toString() ?? '';
			gender = (patient?.gender ?? 'Female') as typeof gender;
			bloodGroup = (patient?.bloodGroup ?? 'Not known') as typeof bloodGroup;
			phone = patient?.phone ?? '';
			email = patient?.email ?? '';
			address = patient?.address ?? '';
			allergies = patient?.allergiesAndConditions?.join(', ') ?? '';
			status = patient?.status ?? 'New';
		}
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const trimmedName = name.trim();
		if (!trimmedName) return;
		onSave({
			name: trimmedName,
			initials: initialsFromName(trimmedName, ''),
			age: parseInt(age) || 0,
			gender: gender as PatientRecord['gender'],
			bloodGroup,
			phone: phone.trim(),
			email: email.trim(),
			address: address.trim(),
			allergiesAndConditions: allergies.trim()
				? allergies
						.split(',')
						.map((s) => s.trim())
						.filter(Boolean)
				: [],
			status
		});
	}

	const isEditing = $derived(!!patient);
</script>

<Modal
	{open}
	ariaLabel={isEditing ? 'Edit patient' : 'Add patient'}
	maxWidthClass="max-w-145"
	panelClass="rounded-3xl border border-btn-border bg-brand-card p-8 shadow-2xl"
	{onClose}
>
	<!-- Header -->
	<div class="mb-1 flex items-start justify-between gap-4">
		<div>
			<h2 class="m-0 text-2xl font-extrabold text-white">
				{isEditing ? 'Edit patient' : 'Add patient'}
			</h2>
			<p class="mt-1 mb-0 text-sm text-text-muted">
				{isEditing
					? "Update the patient's information."
					: 'The same form opens as "Edit details" with the patient\'s information filled in.'}
			</p>
		</div>
		<button
			type="button"
			onclick={onClose}
			aria-label="Close"
			class="flex min-h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-btn-border bg-btn-dark text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
		>
			<svg
				aria-hidden="true"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.4"
				stroke-linecap="round"
			>
				<path d="M6 6l12 12M18 6L6 18" />
			</svg>
		</button>
	</div>

	<form onsubmit={handleSubmit} class="mt-6 flex flex-col gap-4">
		<div class="grid grid-cols-[1fr_100px] gap-3">
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Full name
				<input
					type="text"
					bind:value={name}
					placeholder="Patient's full name"
					required
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
				/>
			</label>
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Age
				<input
					type="number"
					bind:value={age}
					placeholder="Years"
					min="0"
					max="150"
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
				/>
			</label>
		</div>

		<div class="grid grid-cols-3 gap-3">
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Gender
				<select
					bind:value={gender}
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary outline-none focus:border-brand-teal"
				>
					{#each PATIENT_GENDER_OPTIONS as option (option)}
						<option value={option}>{option}</option>
					{/each}
				</select>
			</label>
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Blood group
				<select
					bind:value={bloodGroup}
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary outline-none focus:border-brand-teal"
				>
					{#each PATIENT_BLOOD_GROUPS as group (group)}
						<option value={group}>{group}</option>
					{/each}
				</select>
			</label>
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Phone
				<input
					type="tel"
					bind:value={phone}
					placeholder="Phone number"
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
				/>
			</label>
		</div>

		<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
			Email
			<input
				type="email"
				bind:value={email}
				placeholder="Email address"
				class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
			/>
		</label>

		<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
			Address
			<input
				type="text"
				bind:value={address}
				placeholder="Street, city"
				class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
			/>
		</label>

		<div class="grid grid-cols-[1fr_140px] gap-3">
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Allergies and conditions
				<input
					type="text"
					bind:value={allergies}
					placeholder="e.g. Penicillin, mild hypertension"
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
				/>
			</label>
			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Status
				<select
					bind:value={status}
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary outline-none focus:border-brand-teal"
				>
					{#each PATIENT_STATUS_OPTIONS as option (option)}
						<option value={option}>{option}</option>
					{/each}
				</select>
			</label>
		</div>

		<div class="mt-2 flex justify-end gap-3">
			<button
				type="button"
				onclick={onClose}
				class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark px-6 text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
			>
				Cancel
			</button>
			<button
				type="submit"
				class="min-h-12 cursor-pointer rounded-2xl border-0 bg-brand-teal px-6 text-sm font-extrabold text-brand-bg transition-opacity hover:opacity-90"
			>
				{isEditing ? 'Save changes' : 'Save patient'}
			</button>
		</div>
	</form>
</Modal>
