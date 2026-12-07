<script lang="ts">
	let { notes }: { notes: string } = $props();
</script>

<section class="flex flex-col gap-2 rounded-6 border border-brand-border bg-brand-card p-6">
	<h2 class="m-0 text-lg font-bold text-white">Doctor notes</h2>
	<p class="m-0 text-sm leading-relaxed text-text-muted">
		{notes}
	</p>
</section>
