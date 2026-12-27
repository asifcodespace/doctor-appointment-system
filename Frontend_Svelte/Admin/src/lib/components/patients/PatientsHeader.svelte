<script lang="ts">
	import { SearchInput } from '#lib/components/ui';

	let {
		searchQuery = $bindable(''),
		onSearch,
		onAddPatient
	}: {
		searchQuery: string;
		onSearch?: (e: Event) => void;
		onAddPatient?: () => void;
	} = $props();
</script>

<header class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
	<div>
		<h1 class="m-0 text-32px font-extrabold tracking-tight text-white">Patients</h1>
		<p class="mt-1.5 mb-0 text-14px text-text-secondary">
			Everyone registered with the clinic, in one place
		</p>
	</div>

	<div class="flex items-center gap-3">
		<SearchInput
			bind:value={searchQuery}
			onInput={onSearch}
			ariaLabel="Search patients"
			placeholder="Search name or patient ID"
			inputWidthClass="w-48"
		/>

		<button
			type="button"
			onclick={onAddPatient}
			class="min-h-11 shrink-0 cursor-pointer rounded-3.5 border-0 bg-brand-teal px-5 text-14px font-bold text-brand-bg transition-all hover:opacity-90 active:scale-98"
		>
			Add patient
		</button>
	</div>
</header>
