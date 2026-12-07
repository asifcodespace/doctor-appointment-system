<script lang="ts">
	import type { WorkingHoursConfig } from '#lib/types/doctorSchedule';
	import { Modal } from '#lib/components/ui';

	let {
		open = false,
		config,
		onClose,
		onSave
	}: {
		open: boolean;
		config: WorkingHoursConfig;
		onClose: () => void;
		onSave: (updated: WorkingHoursConfig) => void;
	} = $props();

	let days = $state<{ label: string; active: boolean }[]>([]);
	let hoursRange = $state('');
	let lunchRange = $state('');
	let slotDurationMinutes = $state(45);

	$effect(() => {
		if (open) {
			days = config.days.map((d) => ({ ...d }));
			hoursRange = config.hoursRange;
			lunchRange = config.lunchRange;
			slotDurationMinutes = config.slotDurationMinutes;
		}
	});

	function toggleDay(index: number) {
		days = days.map((d, i) => (i === index ? { ...d, active: !d.active } : d));
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		onSave({
			days,
			hoursRange: hoursRange.trim() || config.hoursRange,
			lunchRange: lunchRange.trim() || config.lunchRange,
			slotDurationMinutes: Number(slotDurationMinutes) || config.slotDurationMinutes
		});
		onClose();
	}
</script>

<Modal {open} {onClose} ariaLabel="Edit availability">
	<h2 class="mb-4 text-lg font-bold text-white">Edit availability</h2>
	<form onsubmit={handleSubmit} class="flex flex-col gap-4">
		<div class="flex flex-col gap-2">
			<span class="text-xs font-semibold text-text-secondary">Working days</span>
			<div class="flex flex-wrap gap-2">
				{#each days as day, index}
					<button
						type="button"
						onclick={() => toggleDay(index)}
						aria-pressed={day.active}
						class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition-colors {day.active
							? 'border-brand-teal bg-brand-active text-brand-teal'
							: 'border-btn-border bg-transparent text-text-muted hover:border-btn-border-hover'}"
					>
						{day.label}
					</button>
				{/each}
			</div>
		</div>

		<label class="flex flex-col gap-1.5 text-xs font-semibold text-text-secondary">
			Working hours
			<input
				type="text"
				bind:value={hoursRange}
				placeholder="09:00 – 17:00"
				class="min-h-11 rounded-xl border border-btn-border bg-btn-dark px-3.5 text-sm text-white outline-none focus:border-brand-teal"
			/>
		</label>

		<label class="flex flex-col gap-1.5 text-xs font-semibold text-text-secondary">
			Lunch break
			<input
				type="text"
				bind:value={lunchRange}
				placeholder="12:00 – 14:00"
				class="min-h-11 rounded-xl border border-btn-border bg-btn-dark px-3.5 text-sm text-white outline-none focus:border-brand-teal"
			/>
		</label>

		<label class="flex flex-col gap-1.5 text-xs font-semibold text-text-secondary">
			Minutes per visit
			<input
				type="number"
				min="10"
				max="120"
				step="5"
				bind:value={slotDurationMinutes}
				class="min-h-11 rounded-xl border border-btn-border bg-btn-dark px-3.5 text-sm text-white outline-none focus:border-brand-teal"
			/>
		</label>

		<div class="mt-2 flex justify-end gap-2.5">
			<button
				type="button"
				onclick={onClose}
				class="min-h-10.5 cursor-pointer rounded-xl border border-btn-border bg-btn-dark px-4 text-sm font-semibold text-text-primary hover:border-btn-border-hover"
			>
				Cancel
			</button>
			<button
				type="submit"
				class="min-h-10.5 cursor-pointer rounded-xl border-0 bg-brand-teal px-5 text-sm font-bold text-brand-bg hover:opacity-90"
			>
				Save changes
			</button>
		</div>
	</form>
</Modal>
