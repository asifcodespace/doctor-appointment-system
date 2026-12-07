<script lang="ts">
	import type { PatientRecord } from '#lib/types/patient';
	import type { BookingDoctor, BookingPayload, BookingStartStatus } from '#lib/types/booking';
	import {
		APPOINTMENT_TIME_SLOTS,
		BOOKING_DOCTORS
	} from '#lib/mocks/booking';
	import { buildUpcomingDays } from '#lib/utils/date';
	import { Modal } from '#lib/components/ui';
	import DateSlotPicker from '../shared/DateSlotPicker.svelte';
	import TimeSlotPicker from '../shared/TimeSlotPicker.svelte';
	import BookingDoctorGrid from './BookingDoctorGrid.svelte';
	import BookingPatientCard from './BookingPatientCard.svelte';
	import BookingSummarySidebar from './BookingSummarySidebar.svelte';

	let {
		open = false,
		patient = null,
		onClose,
		onConfirm
	}: {
		open: boolean;
		patient?: PatientRecord | null;
		onClose?: () => void;
		onConfirm?: (booking: BookingPayload) => void;
	} = $props();

	let days = $state(buildUpcomingDays(6));
	let selectedDoctor = $state<BookingDoctor>(BOOKING_DOCTORS[1]);
	let selectedDayIndex = $state(2);
	let selectedTime = $state('10:30');
	let startAs = $state<BookingStartStatus>('Confirmed');
	let reason = $state('');

	$effect(() => {
		if (open) {
			days = buildUpcomingDays(6);
			selectedDoctor = BOOKING_DOCTORS[1];
			selectedDayIndex = 2;
			selectedTime = '10:30';
			startAs = 'Confirmed';
			reason = '';
		}
	});

	let selectedDay = $derived(days[selectedDayIndex] ?? days[0]);
	let selectedDayFull = $derived(selectedDay?.full ?? '');

	function handleConfirm() {
		if (!selectedDayFull || !selectedTime) return;
		onConfirm?.({
			patient: patient ?? null,
			doctor: selectedDoctor,
			date: selectedDayFull,
			time: selectedTime,
			startAs,
			reason
		});
	}
</script>

<Modal
	{open}
	ariaLabel="Book appointment"
	maxWidthClass="max-w-5xl"
	backdropClass="z-50 bg-black/65 backdrop-blur-sm"
	panelClass="flex overflow-hidden rounded-6 border border-brand-border bg-brand-bg shadow-2xl"
	onClose={() => onClose?.()}
>
	<!-- LEFT: Booking Form -->
	<div class="flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto rounded-l-6 bg-brand-card p-8">
		<div>
			<h2 class="m-0 text-32px font-extrabold tracking-tight text-white">
				Book appointment
			</h2>
			<p class="mt-1.5 mb-0 text-sm text-text-secondary">
				Create a booking for a patient and choose how it starts
			</p>
		</div>

		<BookingPatientCard {patient} />

		<BookingDoctorGrid
			doctors={BOOKING_DOCTORS}
			{selectedDoctor}
			onSelect={(doc) => (selectedDoctor = doc)}
		/>

		<section class="flex flex-col gap-3">
			<h3 class="m-0 text-xs font-bold tracking-widest text-text-secondary uppercase">
				3. Date
			</h3>
			<DateSlotPicker
				{days}
				selectedIso={selectedDay?.iso ?? ''}
				variant="grid"
				onSelect={(_day, index) => (selectedDayIndex = index)}
			/>
		</section>

		<section class="flex flex-col gap-3">
			<h3 class="m-0 text-xs font-bold tracking-widest text-text-secondary uppercase">
				4. Time
			</h3>
			<TimeSlotPicker
				slots={APPOINTMENT_TIME_SLOTS}
				{selectedTime}
				variant="booking"
				onSelect={(slot) => (selectedTime = slot)}
			/>
		</section>

		<section class="flex flex-col gap-3">
			<h3 class="m-0 text-xs font-bold tracking-widest text-text-secondary uppercase">
				5. Reason for visit
			</h3>
			<input
				type="text"
				bind:value={reason}
				placeholder="e.g. Blood pressure follow-up"
				class="min-h-12.5 w-full rounded-3.5 border border-btn-border bg-brand-card px-4 text-sm text-text-primary placeholder:text-text-secondary outline-none transition-colors focus:border-brand-teal"
			/>
		</section>
	</div>

	<!-- RIGHT: Booking Summary -->
	<BookingSummarySidebar
		{patient}
		doctor={selectedDoctor}
		dateLabel={selectedDayFull}
		timeLabel={selectedTime}
		{startAs}
		onStartAsChange={(status) => (startAs = status)}
		onConfirm={handleConfirm}
		onCancel={() => onClose?.()}
	/>

	<!-- Close button -->
	<button
		type="button"
		onclick={() => onClose?.()}
		aria-label="Close booking dialog"
		class="absolute top-5 right-80 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brand-border bg-brand-active text-text-secondary transition-all hover:border-brand-teal/60 hover:text-white"
	>
		<svg
			aria-hidden="true"
			width="13"
			height="13"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<path d="M18 6L6 18M6 6l12 12" />
		</svg>
	</button>
</Modal>
