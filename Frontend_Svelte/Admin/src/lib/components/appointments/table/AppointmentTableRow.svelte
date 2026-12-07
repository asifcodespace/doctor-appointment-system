<script lang="ts">
	import type { Appointment } from '#lib/types/appointment';
	import { Avatar } from '#lib/components/ui';
	import AppointmentStatusBadge from '../AppointmentStatusBadge.svelte';

	let {
		appointment,
		onView
	}: {
		appointment: Appointment;
		onView?: (appointment: Appointment) => void;
	} = $props();
</script>

<div
	role="button"
	tabindex="0"
	onclick={() => onView?.(appointment)}
	onkeydown={(e) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			onView?.(appointment);
		}
	}}
	class="grid min-w-225 cursor-pointer grid-cols-[2.2fr_1.8fr_1.4fr_1.5fr_1.3fr_80px] items-center gap-4 border-t border-brand-border-subtle px-6 py-3.5 text-sm text-text-muted transition-colors hover:bg-brand-active/30"
>
	<!-- Patient -->
	<div class="flex items-center gap-3">
		<Avatar initials={appointment.patient.initials} bg={appointment.patient.avatarBg} />
		<div>
			<div class="font-semibold text-text-primary">
				{appointment.patient.name}
			</div>
			<div class="text-xs text-text-secondary">
				{appointment.patient.id}
			</div>
		</div>
	</div>

	<!-- Doctor -->
	<div class="text-text-muted">{appointment.doctor}</div>

	<!-- Date & time -->
	<div class="text-text-primary">{appointment.dateTime}</div>

	<!-- Type -->
	<div class="text-text-muted">{appointment.type}</div>

	<!-- Status -->
	<div>
		<AppointmentStatusBadge status={appointment.status} />
	</div>

	<!-- Action -->
	<div>
		<button
			type="button"
			onclick={(e) => {
				e.stopPropagation();
				onView?.(appointment);
			}}
			aria-label="View appointment {appointment.patient.name}"
			class="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl border border-btn-border bg-btn-dark px-4 text-sm font-semibold text-text-primary transition-all hover:border-btn-border-hover hover:bg-btn-hover"
		>
			View
		</button>
	</div>
</div>
