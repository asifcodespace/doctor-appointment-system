<script lang="ts">
	import type { BookingDoctor } from '#lib/types/booking';
	import { Avatar } from '#lib/components/ui';

	let {
		doctors,
		selectedDoctor,
		onSelect
	}: {
		doctors: readonly BookingDoctor[];
		selectedDoctor: BookingDoctor;
		onSelect: (doctor: BookingDoctor) => void;
	} = $props();
</script>

<section class="flex flex-col gap-3">
	<h3 class="m-0 text-xs font-bold tracking-widest text-text-secondary uppercase">
		2. Doctor
	</h3>
	<div class="grid grid-cols-1 gap-3 md:grid-cols-3">
		{#each doctors as doc (doc.id)}
			{@const isSelected = selectedDoctor.id === doc.id}
			<button
				type="button"
				onclick={() => onSelect(doc)}
				class="flex cursor-pointer items-center gap-3 rounded-4.5 border p-3.5 text-left transition-all {isSelected
					? 'border-brand-teal bg-brand-active'
					: 'border-btn-border bg-brand-card hover:border-brand-teal/40'}"
			>
				<Avatar initials={doc.initials} bg={doc.avatarBg} sizeClass="h-11 w-11 text-sm font-bold" />
				<div class="min-w-0">
					<div class="text-sm font-bold text-white leading-snug">{doc.name}</div>
					<div class="mt-0.5 text-xs text-text-secondary">{doc.specialty}</div>
					<div class="mt-1 text-xs text-brand-teal">Next free: {doc.nextFree}</div>
				</div>
			</button>
		{/each}
	</div>
</section>
