<script lang="ts">
	import { DropdownSelect, Modal } from '#lib/components/ui';
	import { DOCTOR_WEEKDAY_LABELS } from '#lib/mocks/doctors';
	import type { DoctorProfile, DoctorSpecialtyFilter } from '#lib/types/doctor';
	import type { DropdownOption } from '#lib/types/ui';

	const SPECIALTY_OPTIONS: readonly DropdownOption<Exclude<DoctorSpecialtyFilter, 'All'>>[] = [
		{ value: 'Cardiology', label: 'Cardiology' },
		{ value: 'General', label: 'General medicine' },
		{ value: 'Dermatology', label: 'Dermatology' },
		{ value: 'Pediatrics', label: 'Pediatrics' },
		{ value: 'Orthopedics', label: 'Orthopedics' }
	];

	const START_TIME_OPTIONS: readonly DropdownOption<string>[] = [
		{ value: '08:00', label: '08:00' },
		{ value: '09:00', label: '09:00' },
		{ value: '10:00', label: '10:00' }
	];

	const END_TIME_OPTIONS: readonly DropdownOption<string>[] = [
		{ value: '16:00', label: '16:00' },
		{ value: '17:00', label: '17:00' },
		{ value: '18:00', label: '18:00' }
	];

	const VISIT_DURATION_OPTIONS: readonly DropdownOption<string>[] = [
		{ value: '30 minutes', label: '30 minutes' },
		{ value: '45 minutes', label: '45 minutes' },
		{ value: '60 minutes', label: '60 minutes' }
	];

	interface Props {
		open: boolean;
		doctor: DoctorProfile | null;
		isSaving?: boolean;
		errorMessage?: string | null;
		onClose: () => void;
		onSave: (payload: Omit<DoctorProfile, 'id' | 'initials'> & { id?: string }) => void;
		onDelete?: (doctor: DoctorProfile) => void;
	}

	let {
		open,
		doctor,
		isSaving = false,
		errorMessage = null,
		onClose,
		onSave,
		onDelete
	}: Props = $props();

	let name = $state('');
	let specialtyCategory = $state<Exclude<DoctorSpecialtyFilter, 'All'>>('Cardiology');
	let qualifications = $state('');
	let roomNumber = $state('');
	let phone = $state('');
	let email = $state('');
	let photoUrl = $state('');
	let workingDays = $state<boolean[]>([true, true, true, true, true, false, false]);
	let startsAt = $state('09:00');
	let endsAt = $state('17:00');
	let timePerVisit = $state('45 minutes');
	let sendInvite = $state(true);

	let fileInput: HTMLInputElement | undefined = $state();

	$effect(() => {
		if (open) {
			name = doctor?.name ?? '';
			specialtyCategory = doctor?.specialtyCategory ?? 'Cardiology';
			qualifications = doctor?.qualifications ?? '';
			roomNumber = doctor?.roomNumber ?? '';
			phone = doctor?.phone ?? '';
			email = doctor?.email ?? '';
			photoUrl = doctor?.photoUrl ?? '';
			workingDays = doctor
				? [...doctor.workingDays]
				: [true, true, true, true, true, false, false];
			startsAt = doctor?.startsAt ?? '09:00';
			endsAt = doctor?.endsAt ?? '17:00';
			timePerVisit = doctor?.timePerVisit ?? '45 minutes';
			sendInvite = doctor?.sendInvite ?? true;
		}
	});

	function handlePhotoChange(e: Event) {
		const input = e.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === 'string') {
				photoUrl = reader.result;
			}
		};
		reader.readAsDataURL(file);
	}

	function handleSubmit(e: Event) {
		e.preventDefault();
		if (!name.trim()) return;
		const specialtyLabel =
			SPECIALTY_OPTIONS.find((opt) => opt.value === specialtyCategory)?.label ?? specialtyCategory;
		onSave({
			id: doctor?.id,
			name: name.trim(),
			specialty: specialtyLabel,
			specialtyCategory,
			avatarColor: doctor?.avatarColor ?? '#2DD4BF',
			status: doctor?.status ?? 'On duty',
			workingDays,
			appointmentsToday: doctor?.appointmentsToday ?? 0,
			nextFreeSlot: doctor?.nextFreeSlot ?? `Today · ${startsAt}`,
			qualifications: qualifications.trim() || undefined,
			roomNumber: roomNumber.trim() || undefined,
			phone: phone.trim() || undefined,
			email: email.trim() || undefined,
			photoUrl: photoUrl || undefined,
			startsAt,
			endsAt,
			timePerVisit,
			sendInvite
		});
	}
</script>

<Modal
	{open}
	{onClose}
	ariaLabel={doctor ? 'Edit doctor' : 'Add doctor'}
	maxWidthClass="max-w-195"
	panelClass="rounded-3xl border border-btn-border bg-brand-card p-8 shadow-2xl"
>
	<form onsubmit={handleSubmit} class="flex flex-col gap-5">
		<div class="flex items-start justify-between gap-4">
			<div>
				<h2 class="m-0 text-2xl font-extrabold text-white">
					{doctor ? 'Edit doctor' : 'Add doctor'}
				</h2>
				<p class="mt-1.5 text-sm text-text-secondary">
					The same form opens as "Edit doctor" with the doctor's details filled in.
				</p>
			</div>
			<button
				type="button"
				onclick={onClose}
				aria-label="Close"
				class="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-3.5 border border-btn-border bg-btn-dark text-[#E8ECF5] transition hover:border-btn-border-hover hover:bg-btn-hover"
			>
				<svg
					aria-hidden="true"
					width="18"
					height="18"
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

		<div class="flex items-center gap-4.5">
			<div
				class="flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden rounded-full border border-dashed border-btn-border-hover bg-btn-dark text-xs text-text-secondary"
			>
				{#if photoUrl}
					<img src={photoUrl} alt="Doctor preview" class="h-full w-full object-cover" />
				{:else}
					Photo
				{/if}
			</div>
			<div class="flex flex-col gap-1.5">
				<input
					bind:this={fileInput}
					type="file"
					accept="image/*"
					onchange={handlePhotoChange}
					class="hidden"
				/>
				<button
					type="button"
					onclick={() => fileInput?.click()}
					class="min-h-11 w-fit cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-4.5 text-sm font-semibold text-[#E8ECF5] transition hover:border-btn-border-hover hover:bg-btn-hover"
				>
					Upload photo
				</button>
				<span class="text-xs text-text-secondary">
					Optional. Square image, at least 200 px.
				</span>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<label class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				Full name
				<input
					required
					bind:value={name}
					placeholder="Doctor's full name"
					class="min-h-12 w-full rounded-3.5 border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-[#E8ECF5] outline-none placeholder:text-text-secondary/60 focus:border-brand-teal"
				/>
			</label>

			<div class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				<span>Specialty</span>
				<DropdownSelect
					options={SPECIALTY_OPTIONS}
					value={specialtyCategory}
					ariaLabel="Specialty"
					triggerClass="min-h-12 rounded-3.5 border-btn-border bg-brand-card px-3.5 font-semibold text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (specialtyCategory = val)}
				/>
			</div>

			<label class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				Qualifications
				<input
					bind:value={qualifications}
					placeholder="e.g. MBBS, FCPS"
					class="min-h-12 w-full rounded-3.5 border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-[#E8ECF5] outline-none placeholder:text-text-secondary/60 focus:border-brand-teal"
				/>
			</label>

			<label class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				Room number
				<input
					bind:value={roomNumber}
					placeholder="e.g. 204"
					class="min-h-12 w-full rounded-3.5 border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-[#E8ECF5] outline-none placeholder:text-text-secondary/60 focus:border-brand-teal"
				/>
			</label>

			<label class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				Phone
				<input
					type="tel"
					bind:value={phone}
					placeholder="Phone number"
					class="min-h-12 w-full rounded-3.5 border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-[#E8ECF5] outline-none placeholder:text-text-secondary/60 focus:border-brand-teal"
				/>
			</label>

			<label class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				Email
				<input
					type="email"
					bind:value={email}
					placeholder="Email address"
					class="min-h-12 w-full rounded-3.5 border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-[#E8ECF5] outline-none placeholder:text-text-secondary/60 focus:border-brand-teal"
				/>
			</label>
		</div>

		<div class="flex flex-col gap-2.5">
			<span class="text-13px font-bold text-text-muted">Working days</span>
			<div class="flex gap-2">
				{#each DOCTOR_WEEKDAY_LABELS as label, idx}
					<label
						class="flex min-h-15.5 flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border text-13px font-bold transition {workingDays[
							idx
						]
							? 'border-brand-teal bg-brand-active text-white'
							: 'border-btn-border bg-brand-card text-text-secondary hover:border-btn-border-hover'}"
					>
						<input
							type="checkbox"
							bind:checked={workingDays[idx]}
							class="h-4.5 w-4.5 cursor-pointer accent-brand-teal"
						/>
						{label}
					</label>
				{/each}
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			<div class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				<span>Starts at</span>
				<DropdownSelect
					options={START_TIME_OPTIONS}
					value={startsAt}
					ariaLabel="Starts at"
					triggerClass="min-h-12 rounded-3.5 border-btn-border bg-brand-card px-3.5 font-normal text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (startsAt = val)}
				/>
			</div>

			<div class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				<span>Ends at</span>
				<DropdownSelect
					options={END_TIME_OPTIONS}
					value={endsAt}
					ariaLabel="Ends at"
					triggerClass="min-h-12 rounded-3.5 border-btn-border bg-brand-card px-3.5 font-normal text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (endsAt = val)}
				/>
			</div>

			<div class="flex flex-col gap-2 text-13px font-bold text-text-muted">
				<span>Time per visit</span>
				<DropdownSelect
					options={VISIT_DURATION_OPTIONS}
					value={timePerVisit}
					ariaLabel="Time per visit"
					triggerClass="min-h-12 rounded-3.5 border-btn-border bg-brand-card px-3.5 font-normal text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (timePerVisit = val)}
				/>
			</div>
		</div>

		<label
			class="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-btn-border bg-btn-dark px-4 py-3.5 text-sm text-[#E8ECF5]"
		>
			<input
				type="checkbox"
				bind:checked={sendInvite}
				class="h-5 w-5 cursor-pointer accent-brand-teal"
			/>
			Send a login invitation to this doctor's email
		</label>

		{#if errorMessage}
			<div
				role="alert"
				class="rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
			>
				{errorMessage}
			</div>
		{/if}

		<div class="flex flex-wrap items-center justify-between gap-3">
			<div>
				{#if doctor && onDelete}
					<button
						type="button"
						onclick={() => onDelete(doctor)}
						disabled={isSaving}
						class="min-h-12 cursor-pointer rounded-3.5 border border-red-400/40 bg-red-500/10 px-5 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
					>
						Remove doctor
					</button>
				{/if}
			</div>

			<div class="flex justify-end gap-3">
				<button
					type="button"
					onclick={onClose}
					disabled={isSaving}
					class="min-h-12 cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-6 text-sm font-semibold text-[#E8ECF5] transition hover:border-btn-border-hover hover:bg-btn-hover disabled:cursor-not-allowed disabled:opacity-60"
				>
					Cancel
				</button>
				<button
					type="submit"
					disabled={isSaving}
					class="min-h-12 cursor-pointer rounded-3.5 border-0 bg-brand-teal px-6 text-sm font-extrabold text-brand-bg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{isSaving ? 'Saving...' : 'Save doctor'}
				</button>
			</div>
		</div>
	</form>
</Modal>
