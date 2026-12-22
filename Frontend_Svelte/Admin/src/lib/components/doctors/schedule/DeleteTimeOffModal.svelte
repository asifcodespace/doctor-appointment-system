<script lang="ts">
	import { Modal } from '#lib/components/ui';
	import type { TimeOffEntry } from '#lib/types/doctorSchedule';

	let {
		entry = null,
		onCancel,
		onConfirm
	}: {
		entry: TimeOffEntry | null;
		onCancel: () => void;
		onConfirm: () => void;
	} = $props();
</script>

<Modal
	open={entry !== null}
	onClose={onCancel}
	ariaLabel="Delete this time off?"
	maxWidthClass="max-w-md"
	panelClass="rounded-6 border border-btn-border bg-brand-card p-6 shadow-2xl"
>
	{#if entry}
		<div class="flex flex-col gap-5">
			<div class="flex items-start justify-between gap-4">
				<div class="flex flex-col gap-1.5">
					<h2 class="m-0 text-lg font-extrabold text-white">Delete this time off?</h2>
					<p class="m-0 text-sm text-text-secondary">
						This will remove the scheduled time off from the doctor's calendar.
					</p>
				</div>
				<button
					type="button"
					onclick={onCancel}
					aria-label="Close"
					class="flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-xl border border-btn-border bg-btn-dark text-text-primary hover:border-btn-border-hover"
				>
					<svg
						aria-hidden="true"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2.4"
						stroke-linecap="round"
					>
						<path d="M6 6l12 12M18 6L6 18" />
					</svg>
				</button>
			</div>

			<div class="flex flex-col gap-0.5 rounded-2xl bg-btn-dark px-4 py-3 text-sm">
				<span class="font-semibold text-text-primary">{entry.dateLabel}</span>
				<span class="text-xs font-semibold text-status-amber">{entry.reason}</span>
			</div>

			<div class="flex justify-end gap-3">
				<button
					type="button"
					onclick={onCancel}
					class="min-h-11 cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-5 text-sm font-semibold text-text-primary hover:border-btn-border-hover"
				>
					Cancel
				</button>
				<button
					type="button"
					onclick={onConfirm}
					class="min-h-11 cursor-pointer rounded-3.5 border-0 bg-red-500 px-5 text-sm font-bold text-white transition-opacity hover:opacity-90"
				>
					Delete
				</button>
			</div>
		</div>
	{/if}
</Modal>
