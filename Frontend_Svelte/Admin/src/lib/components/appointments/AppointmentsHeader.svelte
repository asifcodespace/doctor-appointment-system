<script lang="ts">
	import { SearchInput } from '#lib/components/ui';

	let {
		searchQuery = $bindable(''),
		isRefreshing = false,
		onSearch,
		onRefresh,
		onNewAppointment
	}: {
		searchQuery: string;
		isRefreshing?: boolean;
		onSearch: (e: Event) => void;
		onRefresh: () => void;
		onNewAppointment?: () => void;
	} = $props();
</script>

<header class="flex flex-wrap items-center justify-between gap-4">
	<div>
		<h1 class="m-0 text-3xl font-extrabold tracking-tight text-white">Appointments</h1>
		<p class="mt-1.5 text-sm text-text-secondary">
			Live from the patient booking server · Monday, 9 November
		</p>
	</div>

	<div class="flex flex-wrap items-center gap-3">
		<SearchInput
			bind:value={searchQuery}
			onInput={onSearch}
			ariaLabel="Search patients"
			placeholder="Search patient or doctor"
		/>

		<button
			type="button"
			onclick={onRefresh}
			class="flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border border-brand-border bg-brand-card px-5 text-sm font-bold text-text-primary transition-all hover:border-brand-teal/50 hover:bg-btn-hover active:scale-95"
		>
			<svg
				aria-hidden="true"
				class={isRefreshing ? 'animate-spin' : ''}
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.4"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
				<path d="M21 3v5h-5" />
			</svg>
			Refresh
		</button>

		<button
			type="button"
			onclick={() => onNewAppointment?.()}
			class="flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-0 bg-brand-teal px-5 text-sm font-bold text-brand-bg transition-all hover:brightness-110 active:scale-95"
		>
			<svg
				aria-hidden="true"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.8"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M12 5v14M5 12h14" />
			</svg>
			New appointment
		</button>
	</div>
</header>
