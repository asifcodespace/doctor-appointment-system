<script lang="ts">
	import type { Appointment, AppointmentStatus } from '#lib/types/appointment';
	import { Avatar } from '#lib/components/ui';
	import AppointmentDetailsActions from './AppointmentDetailsActions.svelte';
	import AppointmentDetailsInfo from './AppointmentDetailsInfo.svelte';

	let {
		appointment = null,
		onClose,
		onStatusChange,
		onReschedule,
		onRequestCancel
	}: {
		appointment: Appointment | null;
		onClose: () => void;
		onStatusChange: (id: string, status: AppointmentStatus) => void;
		onReschedule: (appointment: Appointment) => void;
		onRequestCancel: (appointment: Appointment) => void;
	} = $props();

	let headerLabel = $derived(
		appointment?.status === 'Pending' ? 'APPOINTMENT REQUEST' : 'APPOINTMENT'
	);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && appointment) onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if appointment}
	<div
		role="presentation"
		onclick={onClose}
		class="fixed inset-0 z-100 bg-black/75 backdrop-blur-xs transition-opacity"
	></div>

	<aside
		aria-label="Appointment details"
		class="fixed top-0 right-0 bottom-0 z-100 flex w-full max-w-117.5 flex-col gap-5 overflow-y-auto border-l border-brand-border bg-brand-sidebar p-7 shadow-2xl"
	>
		<!-- Top Header -->
		<div class="flex items-center justify-between">
			<div>
				<div class="text-xs font-bold tracking-wider text-brand-gold uppercase">{headerLabel}</div>
				<div class="text-2xl font-extrabold text-white">
					#{appointment.id.startsWith('APT-') ? appointment.id : `APT-${appointment.id}`}
				</div>
			</div>
			<button
				type="button"
				onclick={onClose}
				aria-label="Close panel"
				class="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-2xl border border-btn-border bg-btn-dark text-text-primary transition-colors hover:border-btn-border-hover hover:bg-btn-hover"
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

		<!-- Patient Card -->
		<div class="flex items-center gap-3.5 rounded-2xl border border-brand-border bg-brand-card p-4">
			<Avatar
				initials={appointment.patient.initials}
				bg={appointment.patient.avatarBg}
				sizeClass="h-13 w-13 text-lg font-extrabold"
			/>
			<div class="min-w-0 flex-1">
				<div class="truncate text-base font-bold text-white">{appointment.patient.name}</div>
				<div class="text-xs text-text-secondary">{appointment.patient.id}</div>
			</div>
			<a
				href={appointment.patientId
					? `/patients?selected=${encodeURIComponent(appointment.patientId)}`
					: `/patients?search=${encodeURIComponent(appointment.patient.name)}`}
				class="shrink-0 text-xs font-semibold text-brand-teal no-underline hover:underline"
			>
				Open record
			</a>
		</div>

		<AppointmentDetailsInfo {appointment} />

		<AppointmentDetailsActions
			{appointment}
			{onStatusChange}
			{onReschedule}
			{onRequestCancel}
		/>
	</aside>
{/if}
