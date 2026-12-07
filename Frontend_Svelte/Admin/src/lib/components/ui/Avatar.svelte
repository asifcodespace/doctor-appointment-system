<script lang="ts">
	let {
		initials,
		bg,
		sizeClass = 'h-10 w-10 text-sm font-bold'
	}: {
		initials: string;
		bg?: string;
		sizeClass?: string;
	} = $props();
</script>

<span
	class="flex shrink-0 items-center justify-center rounded-full text-brand-bg {sizeClass}"
	style={bg ? `background-color: ${bg};` : undefined}
>
	{initials}
</span>
