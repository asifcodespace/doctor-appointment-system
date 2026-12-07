<script lang="ts">
	import type { BookingDoctor, BookingStartStatus } from '#lib/types/booking';
	import type { PatientRecord } from '#lib/types/patient';
	import { BOOKING_START_STATUSES } from '#lib/mocks/booking';
	import { BOOKING_START_STATUS_COLORS } from '#lib/utils/status';
	import type { DropdownOption } from '#lib/types/ui';
	import { DropdownSelect } from '#lib/components/ui';

	let {
		patient = null,
		doctor,
		dateLabel,
		timeLabel,
		startAs,
		onStartAsChange,
		onConfirm,
		onCancel
	}: {
		patient?: PatientRecord | null;
		doctor: BookingDoctor;
		dateLabel: string;
		timeLabel: string;
		startAs: BookingStartStatus;
		onStartAsChange: (status: BookingStartStatus) => void;
		onConfirm: () => void;
		onCancel: () => void;
	} = $props();

	const startStatusOptions: DropdownOption<BookingStartStatus>[] = BOOKING_START_STATUSES.map(
		(status) => ({
			value: status,
			color: BOOKING_START_STATUS_COLORS[status]
		})
	);

	let summaryRows = $derived([
		{ label: 'Patient', value: patient?.name ?? '—' },
		{ label: 'Doctor', value: doctor.name },
		{ label: 'Date', value: dateLabel },
		{ label: 'Time', value: timeLabel }
	]);
</script>

<aside
	class="flex w-72 shrink-0 flex-col gap-5 rounded-r-6 border-l border-brand-border bg-brand-card p-7"
>
	<h3 class="m-0 text-xl font-bold text-white">Booking summary</h3>

	<div class="flex flex-col gap-4 py-1">
		{#each summaryRows as row (row.label)}
			<div class="flex items-start justify-between gap-2">
				<span class="shrink-0 text-sm text-text-secondary">{row.label}</span>
				<span class="text-right text-sm font-semibold text-white">{row.value}</span>
			</div>
		{/each}
	</div>

	<hr class="m-0 border-0 border-t border-brand-border" />

	<div class="flex flex-col gap-2">
		<span class="text-13px font-bold text-text-muted">Start as</span>
		<DropdownSelect
			options={startStatusOptions}
			value={startAs}
			ariaLabel="Start as status"
			autoFlip
			triggerClass="min-h-11.5 rounded-3.5 border-btn-border bg-brand-card px-4 font-semibold text-text-primary hover:border-brand-teal/50"
			menuClass="rounded-3.5 border-brand-border bg-brand-card p-1.5 shadow-xl"
			onSelect={onStartAsChange}
		/>
	</div>

	<div class="flex-1"></div>

	<div class="flex flex-col gap-2.5">
		<button
			type="button"
			onclick={onConfirm}
			class="min-h-12 w-full cursor-pointer rounded-3.5 border-0 bg-brand-teal text-sm font-bold text-brand-bg transition-all hover:opacity-90 active:scale-98"
		>
			Confirm booking
		</button>
		<button
			type="button"
			onclick={onCancel}
			class="min-h-12 w-full cursor-pointer rounded-3.5 border border-brand-border bg-btn-dark text-sm font-semibold text-text-primary transition-all hover:bg-btn-hover active:scale-98"
		>
			Cancel
		</button>
	</div>
</aside>
