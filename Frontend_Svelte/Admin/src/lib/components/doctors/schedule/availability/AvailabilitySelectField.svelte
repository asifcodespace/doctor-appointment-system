<script lang="ts">
	import type { DropdownOption } from "#lib/types/ui";
	import { DropdownSelect } from "#lib/components/ui";

	let {
		label,
		value = $bindable(),
		options,
	}: {
		label: string;
		value: string;
		options: DropdownOption[];
	} = $props();
</script>

<div class="flex flex-col gap-2">
	<span class="text-3.25 font-bold text-text-secondary">{label}</span>
	<DropdownSelect
		{options}
		{value}
		ariaLabel={label}
		autoFlip
		triggerClass="min-h-12 rounded-[14px] border-btn-border bg-brand-card px-3.5 text-sm font-medium text-text-primary hover:border-btn-border-hover"
		menuClass="rounded-[14px] border-btn-border bg-brand-sidebar p-1.5 shadow-2xl"
		onSelect={(selected) => (value = selected)}
	/>
</div>
