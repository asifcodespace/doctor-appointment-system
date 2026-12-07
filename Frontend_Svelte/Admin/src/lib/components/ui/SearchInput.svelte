<script lang="ts">
	let {
		value = $bindable(''),
		placeholder = 'Search...',
		ariaLabel = 'Search',
		inputWidthClass = 'w-52',
		onInput
	}: {
		value: string;
		placeholder?: string;
		ariaLabel?: string;
		inputWidthClass?: string;
		onInput?: (e: Event) => void;
	} = $props();
</script>

<label
	class="flex min-h-11 items-center gap-2.5 rounded-3.5 border border-brand-border bg-brand-card px-4 text-text-secondary transition-colors focus-within:border-brand-teal"
>
	<svg
		aria-hidden="true"
		class="h-4.5 w-4.5 shrink-0 text-text-secondary"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
	>
		<circle cx="11" cy="11" r="7" />
		<path d="M20 20l-3.5-3.5" />
	</svg>
	<input
		type="text"
		bind:value
		oninput={onInput}
		aria-label={ariaLabel}
		{placeholder}
		class="border-0 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-secondary {inputWidthClass}"
	/>
</label>
