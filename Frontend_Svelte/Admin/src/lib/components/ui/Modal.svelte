<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		open = false,
		ariaLabel,
		maxWidthClass = 'max-w-145',
		panelClass = 'rounded-3xl border border-btn-border bg-brand-card p-8 shadow-2xl',
		backdropClass = 'bg-black/75 backdrop-blur-xs z-110',
		onClose,
		children
	}: {
		open: boolean;
		ariaLabel: string;
		maxWidthClass?: string;
		panelClass?: string;
		backdropClass?: string;
		onClose?: () => void;
		children: Snippet;
	} = $props();

	function handleKeydown(e: KeyboardEvent) {
		if (open && e.key === 'Escape') {
			onClose?.();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		role="presentation"
		onclick={() => onClose?.()}
		class="fixed inset-0 overflow-y-auto {backdropClass}"
	>
		<div class="flex min-h-full items-center justify-center p-4 py-8">
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<div
				role="dialog"
				aria-modal="true"
				aria-label={ariaLabel}
				tabindex="-1"
				onclick={(e) => e.stopPropagation()}
				class="relative w-full {maxWidthClass} {panelClass}"
			>
				{@render children()}
			</div>
		</div>
	</div>
{/if}
