<script lang="ts">
	let { message }: { message: string } = $props();
</script>

<div
	class="flex items-center gap-3 rounded-2xl border border-status-red/30 bg-status-red/10 px-5 py-3 text-sm text-status-red"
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
	>
		<circle cx="12" cy="12" r="10" />
		<path d="M12 8v4M12 16h.01" />
	</svg>
	<span>Server not reachable — showing cached data. ({message})</span>
</div>
