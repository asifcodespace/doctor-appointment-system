<script lang="ts">
	import type { AppointmentStatus } from '#lib/types/appointment';
	import { getAppointmentStatusStyle } from '#lib/utils/status';

	let {
		status,
		showDot = true,
		sizeClass = 'px-3 py-1.5 font-semibold'
	}: {
		status: AppointmentStatus;
		showDot?: boolean;
		sizeClass?: string;
	} = $props();

	let badge = $derived(getAppointmentStatusStyle(status));
</script>

<span
	style="background-color: {badge.bg}; color: {badge.color};"
	class="inline-flex items-center gap-1.5 rounded-full text-xs {sizeClass}"
>
	{#if showDot}
		<span style="background-color: {badge.color};" class="h-1.5 w-1.5 rounded-full"></span>
	{/if}
	{status}
</span>
