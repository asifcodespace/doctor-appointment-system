<script lang="ts">
	import { Modal } from '#lib/components/ui';

	let {
		open = false,
		onClose,
		onAdd
	}: {
		open: boolean;
		onClose: () => void;
		onAdd: (dateLabel: string, reason: string) => void;
	} = $props();

	let dateLabel = $state('');
	let reason = $state('');

	$effect(() => {
		if (open) {
			dateLabel = '';
			reason = '';
		}
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!dateLabel.trim() || !reason.trim()) return;
		onAdd(dateLabel, reason);
	}
</script>

<Modal {open} {onClose} ariaLabel="Add time off">
	<h2 class="mb-4 text-lg font-bold text-white">Add time off</h2>
	<form onsubmit={handleSubmit} class="flex flex-col gap-4">
		<label class="flex flex-col gap-1.5 text-xs font-semibold text-text-secondary">
			Date or range
			<input
				type="text"
				required
				bind:value={dateLabel}
				placeholder="e.g. Mon 30 Nov or 24 – 26 Dec"
				class="min-h-11 rounded-xl border border-btn-border bg-btn-dark px-3.5 text-sm text-white outline-none focus:border-brand-teal"
			/>
		</label>

		<label class="flex flex-col gap-1.5 text-xs font-semibold text-text-secondary">
			Reason
			<input
				type="text"
				required
				bind:value={reason}
				placeholder="e.g. Conference, Leave"
				class="min-h-11 rounded-xl border border-btn-border bg-btn-dark px-3.5 text-sm text-white outline-none focus:border-brand-teal"
			/>
		</label>

		<div class="mt-2 flex justify-end gap-2.5">
			<button
				type="button"
				onclick={onClose}
				class="min-h-10.5 cursor-pointer rounded-xl border border-btn-border bg-btn-dark px-4 text-sm font-semibold text-text-primary hover:border-btn-border-hover"
			>
				Cancel
			</button>
			<button
				type="submit"
				class="min-h-10.5 cursor-pointer rounded-xl border-0 bg-brand-teal px-5 text-sm font-bold text-brand-bg hover:opacity-90"
			>
				Add time off
			</button>
		</div>
	</form>
</Modal>
