<script lang="ts">
	let {
		dateStr = '',
		headline = 'Good morning, Admin',
		subline = '',
		pendingCount = 0,
		isLoading = false,
		onReviewPending
	}: {
		dateStr?: string;
		headline?: string;
		subline?: string;
		pendingCount?: number;
		isLoading?: boolean;
		onReviewPending?: () => void;
	} = $props();
</script>

<header class="flex flex-wrap items-end justify-between gap-4">
	<div class="transition-opacity duration-200 {isLoading ? 'opacity-75' : 'opacity-100'}">
		<span class="text-3.25 text-brand-gold font-semibold tracking-widest uppercase">
			{dateStr}
		</span>
		<h1
			class="m-0 mt-2 font-serif font-medium text-4.25xl lg:text-5xl text-white tracking-tight leading-tight"
		>
			{headline}
		</h1>
		<p class="m-0 mt-2 text-text-secondary text-3.75">
			{subline}
		</p>
	</div>

	<button
		type="button"
		onclick={onReviewPending}
		class="min-h-12 px-6 rounded-2xl border-0 bg-brand-teal text-brand-bg font-sans font-bold text-sm cursor-pointer transition-all hover:brightness-110 active:scale-95 flex items-center gap-2"
	>
		<span>Review pending</span>
		{#if pendingCount > 0}
			<span
				class="inline-flex items-center justify-center min-w-5.5 h-5.5 px-1.5 rounded-full bg-brand-bg/15 text-xs font-bold leading-none"
			>
				{pendingCount}
			</span>
		{/if}
	</button>
</header>
