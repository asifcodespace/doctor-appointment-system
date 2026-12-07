<script lang="ts" generics="T extends string">
	let {
		tabs,
		activeTab,
		onChange
	}: {
		tabs: readonly T[];
		activeTab: T;
		onChange: (tab: T) => void;
	} = $props();
</script>

<div class="flex items-center gap-2">
	{#each tabs as tab (tab)}
		{@const isActive = activeTab === tab}
		<button
			type="button"
			onclick={() => onChange(tab)}
			class="cursor-pointer rounded-full border-0 px-3.5 py-2 text-13px font-semibold transition-colors {isActive
				? 'bg-brand-active text-white'
				: 'bg-transparent text-text-secondary hover:text-white'}"
		>
			{tab}
		</button>
	{/each}
</div>
