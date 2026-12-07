<script lang="ts">
	import type { Appointment } from '#lib/types/appointment';
	import { CANCEL_REASONS } from '#lib/mocks/booking';
	import type { DropdownOption } from '#lib/types/ui';
	import { DropdownSelect, Modal } from '#lib/components/ui';

	type CancelReason = (typeof CANCEL_REASONS)[number];

	let {
		appointment = null,
		onKeep,
		onConfirmCancel
	}: {
		appointment: Appointment | null;
		onKeep: () => void;
		onConfirmCancel: (payload: {
			id: string;
			reason: string;
			note: string;
			notifyPatient: boolean;
		}) => void;
	} = $props();

	const reasonOptions: DropdownOption<CancelReason>[] = CANCEL_REASONS.map((item) => ({
		value: item
	}));

	let reason = $state<CancelReason>(CANCEL_REASONS[0]);
	let note = $state('');
	let notifyPatient = $state(true);

	$effect(() => {
		if (appointment) {
			reason = CANCEL_REASONS[0];
			note = '';
			notifyPatient = true;
		}
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!appointment) return;
		onConfirmCancel({
			id: appointment.id,
			reason,
			note: note.trim(),
			notifyPatient
		});
	}
</script>

<Modal
	open={!!appointment}
	ariaLabel="Cancel appointment"
	maxWidthClass="max-w-135"
	panelClass="flex flex-col gap-5 rounded-3xl border border-btn-border bg-brand-card p-8 shadow-2xl"
	onClose={onKeep}
>
	{#if appointment}
		<span
			class="flex h-14 w-14 items-center justify-center rounded-full bg-red-400/14 text-red-300"
		>
			<svg
				aria-hidden="true"
				width="26"
				height="26"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M12 8v5M12 17h.01" />
				<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
			</svg>
		</span>

		<div>
			<h2 class="m-0 text-2xl font-extrabold text-white">Cancel this appointment?</h2>
			<p class="mt-2 mb-0 text-sm leading-relaxed text-text-muted">
				{appointment.patient.name} · {appointment.dateTime} · {appointment.doctor}. The time slot
				will become available again.
			</p>
		</div>

		<form onsubmit={handleSubmit} class="flex flex-col gap-4">
			<div class="flex flex-col gap-2">
				<span class="text-xs font-bold text-text-muted">Reason</span>
				<DropdownSelect
					options={reasonOptions}
					value={reason}
					ariaLabel="Cancellation reason"
					onSelect={(selected) => (reason = selected)}
				/>
			</div>

			<label class="flex flex-col gap-2 text-xs font-bold text-text-muted">
				Note (optional)
				<input
					type="text"
					bind:value={note}
					placeholder="Add a short note for the record"
					class="min-h-12 rounded-2xl border border-btn-border bg-brand-card px-3.5 text-sm font-normal text-text-primary placeholder:text-text-secondary outline-none focus:border-brand-teal"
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

			<div class="mt-1 flex justify-end gap-3">
				<button
					type="button"
					onclick={onKeep}
					class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark px-6 text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
				>
					Keep appointment
				</button>
				<button
					type="submit"
					class="min-h-12 cursor-pointer rounded-2xl border-0 bg-red-400 px-6 text-sm font-extrabold text-brand-bg transition-opacity hover:opacity-90"
				>
					Yes, cancel it
				</button>
			</div>
		</form>
	{/if}
</Modal>
