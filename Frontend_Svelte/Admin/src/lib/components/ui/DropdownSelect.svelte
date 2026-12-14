<script lang="ts" generics="T extends string">
	import type { DropdownOption } from '#lib/types/ui';

	let {
		options,
		value,
		ariaLabel,
		autoFlip = false,
		triggerClass = 'min-h-12 rounded-2xl border-btn-border bg-brand-card px-4 font-normal text-text-primary hover:border-btn-border-hover',
		menuClass = 'rounded-2xl border-btn-border bg-brand-sidebar p-1.5 shadow-2xl',
		colorLabel = false,
		onSelect
	}: {
		options: readonly DropdownOption<T>[];
		value: T;
		ariaLabel: string;
		autoFlip?: boolean;
		triggerClass?: string;
		menuClass?: string;
		colorLabel?: boolean;
		onSelect: (value: T) => void;
	} = $props();

	let isOpen = $state(false);
	let openUpward = $state(false);
	let containerRef = $state<HTMLDivElement | null>(null);
	let triggerRef = $state<HTMLButtonElement | null>(null);

	let selectedOption = $derived(options.find((opt) => opt.value === value) ?? options[0]);

	function toggle() {
		if (!isOpen && autoFlip && triggerRef) {
			const rect = triggerRef.getBoundingClientRect();
			const spaceBelow = window.innerHeight - rect.bottom;
			const spaceAbove = rect.top;
			openUpward = spaceBelow < 180 && spaceAbove > spaceBelow;
		} else if (!autoFlip) {
			openUpward = false;
		}
		isOpen = !isOpen;
	}

	function select(optionValue: T) {
		onSelect(optionValue);
		isOpen = false;
	}

	function handleWindowPointerDown(e: PointerEvent) {
		if (isOpen && containerRef && !containerRef.contains(e.target as Node)) {
			isOpen = false;
		}
	}
</script>

<svelte:window onpointerdown={handleWindowPointerDown} />

<div bind:this={containerRef} class="relative">
	<button
		bind:this={triggerRef}
		type="button"
		aria-haspopup="listbox"
		aria-expanded={isOpen}
		onclick={toggle}
		class="flex w-full cursor-pointer items-center justify-between border text-left text-sm outline-none transition-colors {triggerClass} {isOpen
			? 'border-brand-teal'
			: ''}"
	>
		<span
			class="flex items-center gap-2.5"
			style={colorLabel && selectedOption?.color ? `color: ${selectedOption.color};` : undefined}
		>
			{#if selectedOption?.color}
				<span
					class="h-2 w-2 shrink-0 rounded-full"
					style="background-color: {selectedOption.color};"
				></span>
			{/if}
			{selectedOption?.label ?? value}
		</span>
		<svg
			aria-hidden="true"
			width="15"
			height="15"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.3"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="shrink-0 text-text-secondary transition-transform {isOpen ? 'rotate-180' : ''}"
		>
			<polyline points="6 9 12 15 18 9"></polyline>
		</svg>
	</button>

	{#if isOpen}
		<div
			role="listbox"
			aria-label={ariaLabel}
			class="absolute right-0 left-0 z-20 flex flex-col gap-0.5 overflow-hidden border {menuClass} {openUpward
				? 'bottom-full mb-1.5'
				: 'top-full mt-1.5'}"
		>
			{#each options as opt (opt.value)}
				{@const isSelected = value === opt.value}
				<button
					type="button"
					role="option"
					aria-selected={isSelected}
					onclick={() => select(opt.value)}
					class="flex min-h-10 w-full cursor-pointer items-center justify-between rounded-xl border-0 px-3.5 text-left text-sm transition-colors {isSelected
						? 'bg-brand-active font-semibold text-white'
						: 'bg-transparent text-text-primary hover:bg-brand-active/50'}"
					style={isSelected && colorLabel && opt.color ? `color: ${opt.color};` : undefined}
				>
					<span class="flex items-center gap-2.5">
						{#if opt.color}
							<span
								class="h-2 w-2 shrink-0 rounded-full"
								style="background-color: {opt.color};"
							></span>
						{/if}
						{opt.label ?? opt.value}
					</span>
					{#if isSelected}
						<svg
							aria-hidden="true"
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="text-brand-teal"
						>
							<polyline points="20 6 9 17 4 12"></polyline>
						</svg>
					{/if}
				</button>
			{/each}
		</div>
	{/if}
</div>
