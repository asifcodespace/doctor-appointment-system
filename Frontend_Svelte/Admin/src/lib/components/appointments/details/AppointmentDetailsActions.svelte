<script lang="ts">
	import type { Appointment, AppointmentStatus } from '#lib/types/appointment';

	let {
		appointment,
		onStatusChange,
		onReschedule,
		onRequestCancel
	}: {
		appointment: Appointment;
		onStatusChange: (id: string, status: AppointmentStatus) => void;
		onReschedule: (appointment: Appointment) => void;
		onRequestCancel: (appointment: Appointment) => void;
	} = $props();
</script>

<div class="mt-auto flex flex-col gap-2.5 pt-4">
	<span class="text-xs font-bold text-text-muted">Actions</span>

	{#if appointment.status === 'Pending'}
		<button
			type="button"
			onclick={() => onStatusChange(appointment.id, 'Confirmed')}
			class="min-h-12.5 cursor-pointer rounded-2xl border-0 bg-brand-teal text-sm font-bold text-brand-bg transition-opacity hover:opacity-90"
		>
			Confirm appointment
		</button>
		<div class="grid grid-cols-2 gap-2.5">
			<button
				type="button"
				onclick={() => onReschedule(appointment)}
				class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
			>
				Reschedule
			</button>
			<button
				type="button"
				onclick={() => onRequestCancel(appointment)}
				class="min-h-12 cursor-pointer rounded-2xl border border-red-400 bg-red-400/10 text-sm font-bold text-red-300 transition-colors hover:bg-red-400/20"
			>
				Decline request
			</button>
		</div>
	{:else if appointment.status === 'Confirmed'}
		<button
			type="button"
			onclick={() => onStatusChange(appointment.id, 'Checked in')}
			class="min-h-12.5 cursor-pointer rounded-2xl border-0 bg-brand-teal text-sm font-bold text-brand-bg transition-opacity hover:opacity-90"
		>
			Check in patient
		</button>
		<div class="grid grid-cols-2 gap-2.5">
			<button
				type="button"
				onclick={() => onReschedule(appointment)}
				class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
			>
				Reschedule
			</button>
			<button
				type="button"
				onclick={() => onStatusChange(appointment.id, 'Pending')}
				class="min-h-12 cursor-pointer rounded-2xl border border-btn-border bg-btn-dark text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
			>
				Mark pending
			</button>
		</div>
		<button
			type="button"
			onclick={() => onRequestCancel(appointment)}
			class="min-h-12.5 cursor-pointer rounded-2xl border border-red-400 bg-red-400/10 text-sm font-bold text-red-300 transition-colors hover:bg-red-400/20"
		>
			Cancel appointment
		</button>
	{:else if appointment.status === 'Checked in'}
		<button
			type="button"
			onclick={() => onStatusChange(appointment.id, 'Completed')}
			class="min-h-12.5 cursor-pointer rounded-2xl border-0 bg-brand-teal text-sm font-bold text-brand-bg transition-opacity hover:opacity-90"
		>
			Complete visit
		</button>
	{:else if appointment.status === 'Cancelled' || appointment.status === 'Completed'}
		<div
			class="rounded-2xl border border-brand-border bg-brand-card p-3.5 text-center text-xs text-text-secondary"
		>
			{#if appointment.status === 'Cancelled'}
				This appointment was cancelled and its time slot is available again.
			{:else}
				This visit has been completed. No further actions available.
			{/if}
		</div>
	{/if}
</div>
