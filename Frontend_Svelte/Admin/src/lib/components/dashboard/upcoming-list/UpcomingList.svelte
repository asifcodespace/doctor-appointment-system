<script lang="ts">
	import type { UpcomingAppointmentItem } from '#lib/types/dashboard';

	let {
		appointments = [],
		isLoading = false,
		onViewAll,
		onSelectAppointment
	}: {
		appointments: UpcomingAppointmentItem[];
		isLoading?: boolean;
		onViewAll?: () => void;
		onSelectAppointment?: (id: string) => void;
	} = $props();
</script>

<div class="bg-brand-card border border-brand-border rounded-6 p-6.5 flex flex-col">
	<!-- Header -->
	<div class="flex justify-between items-baseline pb-3">
		<h2 class="m-0 text-lg font-bold text-white tracking-tight">Up next</h2>
		<button
			type="button"
			onclick={onViewAll}
			class="bg-transparent border-0 p-0 text-3.25 text-brand-teal font-semibold cursor-pointer hover:underline"
		>
			View all
		</button>
	</div>

	<!-- List -->
	<div
		class="flex flex-col transition-opacity duration-200 {isLoading
			? 'opacity-65'
			: 'opacity-100'}"
	>
		{#if appointments.length === 0}
			<div
				class="py-8 border-t border-brand-border-subtle text-center text-sm text-text-secondary"
			>
				No upcoming appointments yet.
			</div>
		{:else}
			{#each appointments as apt (apt.id ?? `${apt.time}-${apt.patientName}`)}
				{#if apt.id && onSelectAppointment}
					<button
						type="button"
						onclick={() => onSelectAppointment?.(apt.id!)}
						class="w-full text-left bg-transparent border-0 border-t border-brand-border-subtle px-2 -mx-2 rounded-xl flex items-center gap-4 py-3.5 cursor-pointer transition-colors hover:bg-brand-active/50"
					>
						<span class="w-16 shrink-0 font-bold text-brand-gold text-3.75">
							{apt.time}
						</span>
						<div class="flex-1 min-w-0">
							<div class="font-semibold text-text-primary text-sm truncate">
								{apt.patientName}
							</div>
							<div class="text-xs text-text-secondary truncate mt-0.5">
								{apt.doctorName}
							</div>
						</div>
						<span
							class="text-xs font-semibold shrink-0"
							style="color: {apt.statusColor}"
						>
							{apt.status}
						</span>
					</button>
				{:else}
					<div class="flex items-center gap-4 py-3.5 border-t border-brand-border-subtle">
						<span class="w-16 shrink-0 font-bold text-brand-gold text-3.75">
							{apt.time}
						</span>
						<div class="flex-1 min-w-0">
							<div class="font-semibold text-text-primary text-sm truncate">
								{apt.patientName}
							</div>
							<div class="text-xs text-text-secondary truncate mt-0.5">
								{apt.doctorName}
							</div>
						</div>
						<span
							class="text-xs font-semibold shrink-0"
							style="color: {apt.statusColor}"
						>
							{apt.status}
						</span>
					</div>
				{/if}
			{/each}
		{/if}
	</div>
</div>
