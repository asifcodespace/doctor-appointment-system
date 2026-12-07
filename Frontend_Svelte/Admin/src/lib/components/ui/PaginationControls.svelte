<script lang="ts">
	import type { Pagination as PaginationType } from '#lib/types/appointment';

	let {
		pagination,
		currentPage,
		itemLabel = 'items',
		onPageChange
	}: {
		pagination: PaginationType;
		currentPage: number;
		itemLabel?: string;
		onPageChange: (page: number) => void;
	} = $props();

	let startItem = $derived((pagination.page - 1) * pagination.limit + 1);
	let endItem = $derived(Math.min(pagination.page * pagination.limit, pagination.totalItems));
	let pages = $derived(Array.from({ length: pagination.totalPages }, (_, i) => i + 1));
</script>

{#if pagination.totalItems > 0}
	<div
		class="flex flex-wrap items-center justify-between gap-4 border-t border-brand-border-subtle px-6 py-4 text-sm text-text-secondary"
	>
		<div>
			Showing
			<span class="font-semibold text-text-primary">{startItem}</span>
			to
			<span class="font-semibold text-text-primary">{endItem}</span>
			of
			<span class="font-semibold text-text-primary">{pagination.totalItems}</span>
			{itemLabel}
		</div>

		<div class="flex items-center gap-1.5">
			<button
				type="button"
				disabled={currentPage <= 1}
				onclick={() => onPageChange(currentPage - 1)}
				class="flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl border border-btn-border bg-btn-dark px-3 text-sm font-medium text-text-primary transition-all hover:border-btn-border-hover hover:bg-btn-hover disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-btn-border disabled:hover:bg-btn-dark"
				aria-label="Previous page"
			>
				<svg
					aria-hidden="true"
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M15 18l-6-6 6-6" />
				</svg>
			</button>

			{#each pages as pageNum (pageNum)}
				{#if pageNum === 1 || pageNum === pagination.totalPages || (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)}
					<button
						type="button"
						onclick={() => onPageChange(pageNum)}
						class="flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl border px-3 text-sm font-semibold transition-all {pageNum ===
						currentPage
							? 'border-brand-teal bg-brand-teal text-brand-bg'
							: 'border-btn-border bg-btn-dark text-text-primary hover:border-btn-border-hover hover:bg-btn-hover'}"
					>
						{pageNum}
					</button>
				{:else if (pageNum === currentPage - 2 && pageNum > 1) || (pageNum === currentPage + 2 && pageNum < pagination.totalPages)}
					<span class="px-1 text-text-secondary">...</span>
				{/if}
			{/each}

			<button
				type="button"
				disabled={currentPage >= pagination.totalPages}
				onclick={() => onPageChange(currentPage + 1)}
				class="flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl border border-btn-border bg-btn-dark px-3 text-sm font-medium text-text-primary transition-all hover:border-btn-border-hover hover:bg-btn-hover disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-btn-border disabled:hover:bg-btn-dark"
				aria-label="Next page"
			>
				<svg
					aria-hidden="true"
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M9 18l6-6-6-6" />
				</svg>
			</button>
		</div>
	</div>
{/if}
