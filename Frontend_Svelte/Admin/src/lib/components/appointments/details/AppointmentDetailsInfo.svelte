<script lang="ts">
	import type { Appointment } from '#lib/types/appointment';
	import AppointmentStatusBadge from '../AppointmentStatusBadge.svelte';

	let { appointment }: { appointment: Appointment } = $props();

	let dateLabel = $derived(
		appointment.status === 'Pending' ? 'Requested time' : 'Date and time'
	);
</script>

<div class="flex flex-col">
	<div class="flex items-center justify-between pb-2.5">
		<span class="text-xs font-bold text-text-muted">Status</span>
		<AppointmentStatusBadge status={appointment.status} showDot={false} sizeClass="px-3.5 py-1.5 font-bold" />
	</div>

	<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
		<span class="text-text-secondary">Doctor</span>
		<b class="text-right text-text-primary">{appointment.doctor}</b>
	</div>
	<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
		<span class="text-text-secondary">{dateLabel}</span>
		<b class="text-right text-text-primary">{appointment.dateTime}</b>
	</div>
	<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
		<span class="text-text-secondary">Type</span>
		<b class="text-right text-text-primary">{appointment.type}</b>
	</div>

	{#if appointment.status === 'Pending'}
		<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
			<span class="text-text-secondary">Requested</span>
			<b class="text-right text-text-primary">12 Nov, 09:14, online</b>
		</div>

		<div class="mt-1 rounded-2xl border border-brand-gold/30 bg-[#2a2010] p-4">
			<div class="mb-2 text-xs font-extrabold tracking-widest text-brand-gold uppercase">
				Patient note
			</div>
			<p class="m-0 text-sm leading-relaxed text-text-primary">
				{appointment.type} appointment request. Prefer an afternoon slot if possible.
			</p>
		</div>
	{:else}
		<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
			<span class="text-text-secondary">Reason</span>
			<b class="text-right text-text-primary">{appointment.type}</b>
		</div>
		<div class="flex justify-between gap-3 border-t border-brand-border-subtle py-3 text-sm">
			<span class="text-text-secondary">Booked on</span>
			<b class="text-right text-text-primary">By admin</b>
		</div>
	{/if}
</div>
