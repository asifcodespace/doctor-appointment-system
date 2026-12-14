<script lang="ts">
	import { DropdownSelect, Modal } from '#lib/components/ui';
	import { DOCTOR_WEEKDAY_LABELS } from '#lib/mocks/doctors';
	import type { DoctorProfile, DoctorSpecialtyFilter, DoctorStatus } from '#lib/types/doctor';
	import type { DropdownOption } from '#lib/types/ui';

	const CATEGORY_OPTIONS: readonly DropdownOption<Exclude<DoctorSpecialtyFilter, 'All'>>[] = [
		{ value: 'Cardiology', label: 'Cardiology' },
		{ value: 'General', label: 'General' },
		{ value: 'Dermatology', label: 'Dermatology' },
		{ value: 'Pediatrics', label: 'Pediatrics' },
		{ value: 'Orthopedics', label: 'Orthopedics' }
	];

	const STATUS_OPTIONS: readonly DropdownOption<DoctorStatus>[] = [
		{ value: 'On duty', label: 'On duty' },
		{ value: 'Off today', label: 'Off today' },
		{ value: 'On leave', label: 'On leave' }
	];

	interface Props {
		open: boolean;
		doctor: DoctorProfile | null;
		onClose: () => void;
		onSave: (payload: Omit<DoctorProfile, 'id' | 'initials'> & { id?: string }) => void;
	}

	let { open, doctor, onClose, onSave }: Props = $props();

	let name = $state('');
	let specialty = $state('');
	let specialtyCategory = $state<Exclude<DoctorSpecialtyFilter, 'All'>>('General');
	let status = $state<DoctorStatus>('On duty');
	let workingDays = $state<boolean[]>([true, true, true, true, true, false, false]);

	$effect(() => {
		if (open) {
			name = doctor?.name ?? '';
			specialty = doctor?.specialty ?? '';
			specialtyCategory = doctor?.specialtyCategory ?? 'General';
			status = doctor?.status ?? 'On duty';
			workingDays = doctor ? [...doctor.workingDays] : [true, true, true, true, true, false, false];
		}
	});

	function toggleDay(index: number) {
		workingDays = workingDays.map((v, i) => (i === index ? !v : v));
	}

	function handleSubmit(e: Event) {
		e.preventDefault();
		if (!name.trim()) return;
		onSave({
			id: doctor?.id,
			name: name.trim(),
			specialty: specialty.trim() || specialtyCategory,
			specialtyCategory,
			avatarColor: doctor?.avatarColor ?? '#2DD4BF',
			status,
			workingDays,
			appointmentsToday: doctor?.appointmentsToday ?? 0,
			nextFreeSlot: doctor?.nextFreeSlot ?? 'Today · 14:00'
		});
	}
</script>

<Modal {open} {onClose} ariaLabel={doctor ? 'Edit Doctor' : 'Add Doctor'}>
	<form onsubmit={handleSubmit} class="flex flex-col gap-4">
		<h2 class="m-0 text-lg font-bold text-white">
			{doctor ? 'Edit Doctor' : 'Add Doctor'}
		</h2>
		<label class="flex flex-col gap-1.5 text-xs font-medium text-text-secondary">
			Full name
			<input
				required
				bind:value={name}
				placeholder="e.g. Dr. Karim Hasan"
				class="min-h-11 rounded-xl border border-brand-border bg-brand-sidebar px-3.5 text-sm text-[#E8ECF5] outline-none focus:border-brand-teal"
			/>
		</label>

		<div class="grid grid-cols-2 gap-3">
			<div class="flex flex-col gap-1.5 text-xs font-medium text-text-secondary">
				<span>Category</span>
				<DropdownSelect
					options={CATEGORY_OPTIONS}
					value={specialtyCategory}
					ariaLabel="Doctor category"
					triggerClass="min-h-11 rounded-xl border-brand-border bg-brand-sidebar px-3.5 font-normal text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (specialtyCategory = val)}
				/>
			</div>

			<div class="flex flex-col gap-1.5 text-xs font-medium text-text-secondary">
				<span>Status</span>
				<DropdownSelect
					options={STATUS_OPTIONS}
					value={status}
					ariaLabel="Doctor status"
					triggerClass="min-h-11 rounded-xl border-brand-border bg-brand-sidebar px-3.5 font-normal text-[#E8ECF5] hover:border-brand-teal/60"
					onSelect={(val) => (status = val)}
				/>
			</div>
		</div>

		<label class="flex flex-col gap-1.5 text-xs font-medium text-text-secondary">
			Specialty label
			<input
				bind:value={specialty}
				placeholder="e.g. General medicine"
				class="min-h-11 rounded-xl border border-brand-border bg-brand-sidebar px-3.5 text-sm text-[#E8ECF5] outline-none focus:border-brand-teal"
			/>
		</label>

		<div class="flex flex-col gap-2">
			<span class="text-xs font-medium text-text-secondary">Working days</span>
			<div class="flex gap-2">
				{#each DOCTOR_WEEKDAY_LABELS as label, idx}
					<button
						type="button"
						onclick={() => toggleDay(idx)}
						class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition {workingDays[
							idx
						]
							? 'border-brand-teal bg-brand-active text-brand-teal'
							: 'border-btn-border bg-transparent text-[#8794B0]'}"
					>
						{label}
					</button>
				{/each}
			</div>
		</div>

		<div class="mt-2 flex justify-end gap-2.5">
			<button
				type="button"
				onclick={onClose}
				class="min-h-10 cursor-pointer rounded-xl border border-btn-border bg-transparent px-4 text-sm font-semibold text-text-secondary transition hover:border-btn-border-hover hover:bg-brand-active/60 hover:text-white"
			>
				Cancel
			</button>
			<button
				type="submit"
				class="min-h-10 cursor-pointer rounded-xl border-0 bg-brand-teal px-5 text-sm font-bold text-brand-bg"
			>
				{doctor ? 'Save changes' : 'Add doctor'}
			</button>
		</div>
	</form>
</Modal>
