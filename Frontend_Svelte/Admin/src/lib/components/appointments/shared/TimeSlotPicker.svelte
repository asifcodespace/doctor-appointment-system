<script lang="ts">
	let {
		slots,
		selectedTime,
		variant = 'booking',
		onSelect
	}: {
		slots: readonly string[];
		selectedTime: string;
		variant?: 'booking' | 'reschedule';
		onSelect: (slot: string) => void;
	} = $props();
</script>

<div class="grid grid-cols-4 {variant === 'booking' ? 'gap-2.5' : 'gap-2'}">
	{#each slots as slot (slot)}
		{@const isSelected = selectedTime === slot}
		<button
			type="button"
			onclick={() => onSelect(slot)}
			class="cursor-pointer border text-sm transition-all {variant === 'booking'
				? 'min-h-11.5 rounded-xl py-2.5 font-bold'
				: 'min-h-11 rounded-2xl font-semibold'} {isSelected
				? 'border-brand-teal bg-brand-teal text-brand-bg'
				: variant === 'booking'
					? 'border-btn-border bg-brand-card text-text-primary hover:border-brand-teal/50'
					: 'border-btn-border bg-btn-dark text-text-primary hover:border-btn-border-hover hover:bg-btn-hover'}"
		>
			{slot}
		</button>
	{/each}
</div>
