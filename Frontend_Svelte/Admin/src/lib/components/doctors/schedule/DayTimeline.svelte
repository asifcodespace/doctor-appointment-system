<script lang="ts">
	import type { TimelineSlot, WeekDaySchedule } from '#lib/types/doctorSchedule';
	import { AppointmentStatusBadge } from '#lib/components/appointments';

	let {
		day,
		isLoading = false,
		errorMessage = null,
		onRetry,
		onSelectBooked,
		onBookFreeSlot
	}: {
		day: WeekDaySchedule;
		isLoading?: boolean;
		errorMessage?: string | null;
		onRetry?: () => void;
		onSelectBooked: (slot: TimelineSlot) => void;
		onBookFreeSlot: (time: string) => void;
	} = $props();
</script>

<section
	class="flex flex-col gap-3 rounded-6 border border-brand-border bg-brand-card p-6"
>
	<div class="flex items-baseline justify-between gap-2 pb-1.5">
		<h2 class="text-4.5 font-bold text-white">{day.fullDateLabel}</h2>
		<span class="text-3.25 text-text-secondary">{day.workingHours}</span>
	</div>

	{#if isLoading}
		<div class="flex flex-col gap-3" aria-busy="true" aria-label="Loading schedule">
			{#each Array(5) as _}
				<div class="flex items-center gap-4">
					<div class="h-4 w-14 shrink-0 animate-pulse rounded bg-btn-dark"></div>
					<div class="h-15 flex-1 animate-pulse rounded-2xl bg-btn-dark"></div>
				</div>
			{/each}
		</div>
	{:else if errorMessage}
		<div
			class="flex flex-col items-center justify-center gap-3 rounded-2xl border border-status-red/30 bg-status-red/8 p-8 text-center"
		>
			<p class="text-sm font-semibold text-status-red">{errorMessage}</p>
			{#if onRetry}
				<button
					type="button"
					onclick={onRetry}
					class="min-h-10 cursor-pointer rounded-xl border border-brand-teal px-4 text-3.25 font-bold text-brand-teal hover:bg-brand-teal/10"
				>
					Retry
				</button>
			{/if}
		</div>
	{:else if day.isOff || day.slots.length === 0}
		<div
			class="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-btn-border py-12 text-center"
		>
			<p class="text-base font-bold text-white">No appointments scheduled</p>
			<p class="text-3.25 text-text-secondary">
				{day.isOff
					? 'This doctor is off duty on this day.'
					: 'All slots are currently unscheduled.'}
			</p>
		</div>
	{:else}
		<div class="flex flex-col gap-3">
			{#each day.slots as slot (slot.id)}
				<div class="flex items-center gap-4">
					<span class="w-14 shrink-0 text-sm font-bold text-brand-gold">
						{slot.time}
					</span>

					{#if slot.type === 'booked' && slot.appointment}
						<button
							type="button"
							onclick={() => onSelectBooked(slot)}
							class="flex flex-1 cursor-pointer items-center gap-3.5 rounded-2xl border border-btn-border bg-btn-dark px-4.5 py-3 text-left transition-colors hover:border-brand-teal/60 hover:bg-brand-active"
						>
							<div class="min-w-0 flex-1">
								<div class="truncate font-bold text-white">
									{slot.appointment.patient.name}
								</div>
								<div class="truncate text-xs text-text-secondary">
									{slot.appointment.type}
								</div>
							</div>
							<AppointmentStatusBadge status={slot.appointment.status} />
						</button>
					{:else if slot.type === 'free'}
						<div
							class="flex flex-1 items-center justify-between rounded-2xl border border-dashed border-btn-border px-4.5 py-3 text-sm text-text-secondary"
						>
							<span>Free slot</span>
							<button
								type="button"
								onclick={() => onBookFreeSlot(slot.time)}
								class="min-h-11 cursor-pointer rounded-xl border border-brand-teal bg-transparent px-4 text-3.25 font-bold text-brand-teal transition-colors hover:bg-brand-teal/10"
							>
								Book
							</button>
						</div>
					{:else}
						<div
							class="flex-1 rounded-2xl px-4.5 py-3.5 text-sm font-semibold text-text-secondary"
							style="background: repeating-linear-gradient(135deg, #141A2C, #141A2C 10px, #18203A 10px, #18203A 20px);"
						>
							{slot.label ?? 'Break'}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</section>
