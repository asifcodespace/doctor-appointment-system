<script lang="ts">
	import type { DoctorScheduleProfile, WorkingHoursConfig } from '#lib/types/doctorSchedule';
	import { Modal } from '#lib/components/ui';
	import {
		BOOKING_WINDOW_OPTIONS,
		END_TIME_OPTIONS,
		LUNCH_FROM_OPTIONS,
		LUNCH_UNTIL_OPTIONS,
		START_TIME_OPTIONS,
		VISIT_DURATION_OPTIONS,
		formatTimeRange,
		parseTimeRange
	} from '#lib/utils/availability';
	import WorkingDaysSelector from './WorkingDaysSelector.svelte';
	import AvailabilitySelectField from './AvailabilitySelectField.svelte';

	let {
		open = false,
		doctor,
		config,
		onClose,
		onSave
	}: {
		open: boolean;
		doctor?: DoctorScheduleProfile;
		config: WorkingHoursConfig;
		onClose: () => void;
		onSave: (updated: WorkingHoursConfig) => void;
	} = $props();

	let days = $state<{ label: string; active: boolean }[]>([]);
	let startsAt = $state('09:00');
	let endsAt = $state('17:00');
	let lunchFrom = $state('12:00');
	let lunchUntil = $state('14:00');
	let slotDuration = $state('45');
	let bookingWindow = $state('4');
	let acceptOnlineBookings = $state(true);

	$effect(() => {
		if (open) {
			days = config.days.map((d) => ({ ...d }));
			const workHours = parseTimeRange(config.hoursRange, '09:00', '17:00');
			startsAt = workHours.start;
			endsAt = workHours.end;
			const lunchHours = parseTimeRange(config.lunchRange, '12:00', '14:00');
			lunchFrom = lunchHours.start;
			lunchUntil = lunchHours.end;
			slotDuration = String(config.slotDurationMinutes || 45);
			bookingWindow = String(config.bookingWindowWeeks ?? 4);
			acceptOnlineBookings = config.acceptOnlineBookings ?? true;
		}
	});

	function toggleDay(index: number) {
		days = days.map((d, i) => (i === index ? { ...d, active: !d.active } : d));
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		onSave({
			days,
			hoursRange: formatTimeRange(startsAt, endsAt),
			lunchRange: formatTimeRange(lunchFrom, lunchUntil),
			slotDurationMinutes: Number(slotDuration) || config.slotDurationMinutes,
			bookingWindowWeeks: Number(bookingWindow) || 4,
			acceptOnlineBookings
		});
		onClose();
	}
</script>

<Modal
	{open}
	{onClose}
	ariaLabel="Edit availability"
	maxWidthClass="max-w-170"
	panelClass="rounded-[28px] border border-btn-border bg-brand-card p-8 shadow-2xl"
>
	<form onsubmit={handleSubmit} class="flex flex-col gap-5">
		<div class="flex items-start justify-between gap-4">
			<div>
				<h2 class="m-0 text-2xl font-extrabold text-white">Edit availability</h2>
				{#if doctor}
					<p class="mt-1.5 text-sm text-text-muted">{doctor.name} · {doctor.department}</p>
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

		<WorkingDaysSelector {days} onToggle={toggleDay} />

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<AvailabilitySelectField label="Starts at" bind:value={startsAt} options={START_TIME_OPTIONS} />
			<AvailabilitySelectField label="Ends at" bind:value={endsAt} options={END_TIME_OPTIONS} />
			<AvailabilitySelectField
				label="Lunch break from"
				bind:value={lunchFrom}
				options={LUNCH_FROM_OPTIONS}
			/>
			<AvailabilitySelectField
				label="Lunch break until"
				bind:value={lunchUntil}
				options={LUNCH_UNTIL_OPTIONS}
			/>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<AvailabilitySelectField
				label="Time per visit"
				bind:value={slotDuration}
				options={VISIT_DURATION_OPTIONS}
			/>
			<AvailabilitySelectField
				label="Booking window"
				bind:value={bookingWindow}
				options={BOOKING_WINDOW_OPTIONS}
			/>
		</div>

		<label
			class="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-btn-border bg-btn-dark px-4 py-3.5 text-sm text-text-primary"
		>
			<input
				type="checkbox"
				bind:checked={acceptOnlineBookings}
				class="h-5 w-5 cursor-pointer accent-brand-teal"
			/>
			Accept new online bookings for this doctor
		</label>

		<p class="m-0 text-3.25 leading-relaxed text-text-muted">
			Changes apply to future dates only. Appointments that are already booked will not be moved.
		</p>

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
				Save availability
			</button>
		</div>
	</form>
</Modal>
