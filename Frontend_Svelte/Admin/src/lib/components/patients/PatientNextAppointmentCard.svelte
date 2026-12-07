<script lang="ts">
	import type { PatientNextAppointment } from '#lib/types/patient';

	let {
		details,
		fallbackText,
		variant = 'sidebar'
	}: {
		details?: PatientNextAppointment;
		fallbackText: string;
		variant?: 'sidebar' | 'record';
	} = $props();
</script>

<section
	class="flex flex-col border bg-track-bg {variant === 'record'
		? 'gap-1.5 rounded-6 border-btn-border p-6'
		: 'gap-1 rounded-4.5 border-brand-border/40 p-4'}"
>
	<span class="text-xs font-bold tracking-wider uppercase text-brand-gold">
		Next appointment
	</span>

	{#if details}
		<span
			class="font-bold text-white {variant === 'record'
				? 'text-22px tracking-tight'
				: 'text-base'}"
		>
			{details.date} · {details.time}
		</span>
		<span class="{variant === 'record' ? 'text-sm' : 'text-13px'} text-text-muted">
			{details.doctor} · {details.department}
		</span>
		{#if variant === 'record'}
			<span
				class="mt-2 self-start rounded-full bg-status-green/15 px-3 py-1.25 text-xs font-semibold text-status-green"
			>
				Confirmed
			</span>
		{/if}
	{:else}
		<span
			class="font-bold {variant === 'record'
				? 'text-22px tracking-tight text-white'
				: 'text-base text-text-secondary'}"
		>
			{fallbackText}
		</span>
		<span
			class="{variant === 'record' ? 'text-sm text-text-muted' : 'text-13px text-text-secondary/70'}"
		>
			No upcoming appointment scheduled
		</span>
	{/if}
</section>
