<script lang="ts">
	import { DropdownSelect, Modal } from '#lib/components/ui';
	import type { DoctorScheduleProfile, TimeOffEntry } from '#lib/types/doctorSchedule';
	import type { DropdownOption } from '#lib/types/ui';

	let {
		open = false,
		doctor,
		editingEntry = null,
		conflictingCount = 3,
		onClose,
		onSave
	}: {
		open: boolean;
		doctor?: DoctorScheduleProfile;
		editingEntry?: TimeOffEntry | null;
		conflictingCount?: number;
		onClose: () => void;
		onSave: (entryData: Omit<TimeOffEntry, 'id'>, existingId?: string) => void;
	} = $props();

	const TIME_OFF_TYPE_OPTIONS: readonly DropdownOption<string>[] = [
		{ value: 'Leave', label: 'Leave' },
		{ value: 'Conference', label: 'Conference' },
		{ value: 'Sick leave', label: 'Sick leave' },
		{ value: 'Other', label: 'Other' }
	];

	let type = $state<string>('Leave');
	let fromDate = $state('Mon 7 Dec 2026');
	let untilDate = $state('Fri 11 Dec 2026');
	let fullDays = $state(true);
	let fromTime = $state('09:00');
	let untilTime = $state('17:00');
	let note = $state('');
	let blockBookings = $state(true);

	let isEditing = $derived(editingEntry !== null);

	$effect(() => {
		if (!open) return;

		if (editingEntry) {
			const [parsedType, ...restNote] = editingEntry.reason.split(' · ');
			const [parsedFrom, parsedUntil] = editingEntry.dateLabel.split(' – ');
			type = editingEntry.type ?? (parsedType || 'Leave');
			fromDate = editingEntry.fromDate ?? (parsedFrom?.trim() || '');
			untilDate = editingEntry.untilDate ?? (parsedUntil?.replace(/\s*\(.*\)$/, '').trim() || '');
			fullDays = editingEntry.fullDays ?? true;
			fromTime = editingEntry.fromTime ?? '09:00';
			untilTime = editingEntry.untilTime ?? '17:00';
			note = editingEntry.note ?? restNote.join(' · ');
			blockBookings = editingEntry.blockBookings ?? true;
		} else {
			type = 'Leave';
			fromDate = 'Mon 7 Dec 2026';
			untilDate = 'Fri 11 Dec 2026';
			fullDays = true;
			fromTime = '09:00';
			untilTime = '17:00';
			note = '';
			blockBookings = true;
		}
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const from = fromDate.trim();
		const until = untilDate.trim();
		if (!from) return;

		const dateLabel =
			until && until !== from
				? `${from} – ${until}${fullDays ? '' : ` (${fromTime}–${untilTime})`}`
				: `${from}${fullDays ? '' : ` (${fromTime}–${untilTime})`}`;
		const reason = note.trim() ? `${type} · ${note.trim()}` : type;

		onSave(
			{
				dateLabel,
				reason,
				type,
				fromDate: from,
				untilDate: until,
				fullDays,
				fromTime,
				untilTime,
				note: note.trim(),
				blockBookings
			},
			editingEntry?.id
		);
	}
</script>

<Modal
	{open}
	{onClose}
	ariaLabel={isEditing ? 'Edit time off' : 'Add time off'}
	maxWidthClass="max-w-160"
	panelClass="rounded-[28px] border border-btn-border bg-brand-card p-8 shadow-2xl"
>
	<form onsubmit={handleSubmit} class="flex flex-col gap-5">
		<div class="flex items-start justify-between gap-4">
			<div>
				<h2 class="m-0 text-2xl font-extrabold text-white">
					{isEditing ? 'Edit time off' : 'Add time off'}
				</h2>
				{#if doctor}
					<p class="mt-1.5 text-sm text-text-secondary">
						{doctor.name} · {doctor.department}
					</p>
				{/if}
			</div>
			<button
				type="button"
				onclick={onClose}
				aria-label="Close"
				class="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-[14px] border border-btn-border bg-btn-dark text-text-primary hover:border-btn-border-hover"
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

		<div class="flex flex-col gap-2">
			<span class="text-13px font-bold text-text-secondary">Type</span>
			<DropdownSelect
				options={TIME_OFF_TYPE_OPTIONS}
				value={type}
				ariaLabel="Time off type"
				triggerClass="min-h-12 rounded-[14px] border-btn-border bg-brand-card px-3.5 font-normal text-text-primary hover:border-btn-border-hover"
				onSelect={(val) => (type = val)}
			/>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<label class="flex flex-col gap-2 text-13px font-bold text-text-secondary">
				From
				<input
					type="text"
					required
					bind:value={fromDate}
					placeholder="e.g. Mon 7 Dec 2026"
					class="min-h-12 w-full rounded-[14px] border border-btn-border bg-brand-card px-3.5 text-sm text-text-primary outline-none focus:border-brand-teal"
				/>
			</label>
			<label class="flex flex-col gap-2 text-13px font-bold text-text-secondary">
				Until
				<input
					type="text"
					bind:value={untilDate}
					placeholder="e.g. Fri 11 Dec 2026"
					class="min-h-12 w-full rounded-[14px] border border-btn-border bg-brand-card px-3.5 text-sm text-text-primary outline-none focus:border-brand-teal"
				/>
			</label>
		</div>

		<label
			class="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border border-btn-border bg-btn-dark px-4 py-5 text-sm text-text-primary"
		>
			<input type="checkbox" bind:checked={fullDays} class="h-5 w-5 accent-brand-teal" />
			<span>Full days (untick to choose specific hours)</span>
		</label>

		{#if !fullDays}
			<div class="grid grid-cols-2 gap-4">
				<label class="flex flex-col gap-2 text-13px font-bold text-text-secondary">
					Start time
					<input
						type="time"
						bind:value={fromTime}
						class="min-h-12 w-full rounded-[14px] border border-btn-border bg-brand-card px-3.5 text-sm text-text-primary outline-none focus:border-brand-teal"
					/>
				</label>
				<label class="flex flex-col gap-2 text-13px font-bold text-text-secondary">
					End time
					<input
						type="time"
						bind:value={untilTime}
						class="min-h-12 w-full rounded-[14px] border border-btn-border bg-brand-card px-3.5 text-sm text-text-primary outline-none focus:border-brand-teal"
					/>
				</label>
			</div>
		{/if}

		<label class="flex flex-col gap-2 text-13px font-bold text-text-secondary">
			Note (optional)
			<input
				type="text"
				bind:value={note}
				placeholder="e.g. Annual leave"
				class="min-h-12 w-full rounded-[14px] border border-btn-border bg-brand-card px-3.5 text-sm text-text-primary outline-none focus:border-brand-teal"
			/>
		</label>

		{#if conflictingCount > 0}
			<div class="flex gap-3.5 rounded-2xl border border-amber-400 bg-amber-400/10 p-4">
				<svg
					aria-hidden="true"
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="#FBBF24"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="mt-0.5 flex-none"
				>
					<path d="M12 8v5M12 17h.01" />
					<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
				</svg>
				<div class="flex flex-col gap-1.5">
					<b class="text-sm text-amber-200">
						{conflictingCount} {conflictingCount === 1 ? 'appointment falls' : 'appointments fall'} in this period
					</b>
					<span class="text-13px leading-normal text-text-primary">
						They will not be cancelled automatically. After saving, reschedule or cancel them from the Appointments page.
					</span>
				</div>
			</div>
		{/if}

		<label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-text-primary">
			<input type="checkbox" bind:checked={blockBookings} class="h-5 w-5 accent-brand-teal" />
			<span>Block new bookings during this period</span>
		</label>

		<div class="flex justify-end gap-3">
			<button
				type="button"
				onclick={onClose}
				class="min-h-12 cursor-pointer rounded-[14px] border border-btn-border bg-btn-dark px-6 text-sm font-semibold text-text-primary hover:border-btn-border-hover"
			>
				Cancel
			</button>
			<button
				type="submit"
				class="min-h-12 cursor-pointer rounded-[14px] border-0 bg-brand-teal px-6 text-sm font-extrabold text-brand-bg hover:opacity-90"
			>
				Save time off
			</button>
		</div>
	</form>
</Modal>
