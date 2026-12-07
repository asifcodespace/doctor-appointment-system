<script lang="ts">
	let { allergies }: { allergies: string[] } = $props();
</script>

<section class="flex flex-col gap-3.5 rounded-6 border border-brand-border bg-brand-card p-6">
	<h2 class="m-0 text-lg font-bold text-white">Allergies and conditions</h2>
	<div class="flex max-w-75 flex-wrap items-start gap-2">
		{#each allergies as allergy (allergy)}
			<span
				class="rounded-full border border-btn-border bg-track-bg px-3.5 py-1.75 text-13px font-semibold text-text-primary"
			>
				{allergy}
			</span>
		{/each}
	</div>
</section>
