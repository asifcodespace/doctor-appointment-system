<script lang="ts">
	interface Props {
		searchQuery: string;
		onSearch?: (e: Event) => void;
		onAddDoctor: () => void;
	}

	let { searchQuery = $bindable(), onSearch, onAddDoctor }: Props = $props();
</script>

<header class="flex flex-wrap items-center justify-between gap-4">
	<div>
		<h1 class="m-0 text-3xl font-extrabold tracking-tight text-white">Doctors</h1>
		<p class="mt-1.5 text-sm text-text-secondary">
			Manage your clinic team, their schedules and availability
		</p>
	</div>

	<div class="flex items-center gap-3">
		<label
			class="flex min-h-11 items-center gap-2.5 rounded-xl border border-brand-border bg-brand-card px-4 text-text-secondary"
		>
			<svg
				aria-hidden="true"
				width="18"
				height="18"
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
				aria-label="Search doctors"
				bind:value={searchQuery}
				oninput={onSearch}
				placeholder="Search doctor or specialty"
				class="w-48 border-0 bg-transparent text-sm text-[#E8ECF5] outline-none placeholder:text-text-secondary/70"
			/>
		</label>

		<button
			type="button"
			onclick={onAddDoctor}
			class="min-h-11 cursor-pointer rounded-xl border-0 bg-brand-teal px-5 text-sm font-bold text-brand-bg transition hover:brightness-110"
		>
			Add doctor
		</button>
	</div>
</header>
