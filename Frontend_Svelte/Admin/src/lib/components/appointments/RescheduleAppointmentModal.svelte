<script lang="ts">
	import type { Appointment } from '#lib/types/appointment';
	import { APPOINTMENT_TIME_SLOTS } from '#lib/mocks/booking';
	import { buildUpcomingDays } from '#lib/utils/date';
	import { Modal } from '#lib/components/ui';
	import DateSlotPicker from './shared/DateSlotPicker.svelte';
	import TimeSlotPicker from './shared/TimeSlotPicker.svelte';

	let {
		appointment = null,
		onKeep,
		onConfirmReschedule
	}: {
		appointment: Appointment | null;
		onKeep: () => void;
		onConfirmReschedule: (payload: {
			id: string;
			newDate: string;
			newTime: string;
			reason: string;
			notifyPatient: boolean;
		}) => void;
	} = $props();

	const days = buildUpcomingDays(7);

	let selectedDayIso = $state(days[1]?.iso ?? days[0].iso);
	let selectedTime = $state('');
	let reason = $state('');
	let notifyPatient = $state(true);

	$effect(() => {
		if (appointment) {
			selectedDayIso = days[1]?.iso ?? days[0].iso;
			selectedTime = '';
			reason = '';
			notifyPatient = true;
		}
	});

	let selectedDay = $derived(days.find((d) => d.iso === selectedDayIso) ?? days[0]);

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!appointment || !selectedTime) return;
		onConfirmReschedule({
			id: appointment.id,
			newDate: selectedDayIso,
			newTime: selectedTime,
			reason: reason.trim(),
			notifyPatient
		});
	}
</script>

<Modal
	open={!!appointment}
	ariaLabel="Reschedule appointment"
	maxWidthClass="max-w-145"
	panelClass="rounded-3xl border border-btn-border bg-brand-card p-8 shadow-2xl"
	onClose={onKeep}
>
	{#if appointment}
		<h2 class="m-0 text-2xl font-extrabold text-white">Reschedule appointment</h2>
		<p class="mt-1 mb-5 text-sm text-text-muted">
			{appointment.patient.name} · {appointment.doctor}
		</p>

		<!-- Current -> New Time Banner -->
		<div
			class="mb-6 flex flex-wrap items-center gap-3.5 rounded-2xl border border-btn-border bg-btn-dark px-4 py-3.5 text-sm"
		>
			<span class="text-text-secondary">Current time</span>
			<b class="font-bold text-text-secondary line-through">{appointment.dateTime}</b>
			<span class="text-text-secondary">→</span>
			{#if selectedTime}
				<b class="font-bold text-brand-teal">
					{selectedDay.dayName}
					{selectedDay.dayNum}
					{selectedDay.monthName} · {selectedTime}
				</b>
			{:else}
				<span class="text-text-secondary/60 italic">Select a new time</span>
			{/if}
		</div>

		<form onsubmit={handleSubmit} class="flex flex-col gap-5">
			<div class="flex flex-col gap-2.5">
				<span class="text-xs font-bold text-text-muted">New date</span>
				<DateSlotPicker
					{days}
					selectedIso={selectedDayIso}
					variant="scroll"
					onSelect={(day) => {
						selectedDayIso = day.iso;
						selectedTime = '';
					}}
				/>
			</div>

			<div class="flex flex-col gap-2.5">
				<span class="text-xs font-bold text-text-muted">New time</span>
				<TimeSlotPicker
					slots={APPOINTMENT_TIME_SLOTS}
					{selectedTime}
					variant="reschedule"
					onSelect={(slot) => (selectedTime = slot)}
				/>
			</div>

			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Reason for change (optional)
				<input
					type="text"
					bind:value={reason}
					placeholder="e.g. Doctor unavailable"
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-sidebar px-4 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
				/>
			</label>

			<label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-text-primary">
				<input
					type="checkbox"
					bind:checked={notifyPatient}
					class="h-5 w-5 cursor-pointer accent-brand-teal"
				/>
				Notify the patient by email and SMS
			</label>

			<div class="flex justify-end gap-3 pt-1">
				<button
					type="button"
					onclick={onKeep}
					class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark px-6 text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
				>
					Keep current time
				</button>
				<button
					type="submit"
					disabled={!selectedTime}
					class="min-h-12 cursor-pointer rounded-2xl border-0 bg-brand-teal px-6 text-sm font-extrabold text-brand-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
				>
					Confirm new time
				</button>
			</div>
		</form>
	{/if}
</Modal>
