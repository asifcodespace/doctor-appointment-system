<script lang="ts">
	import { Modal } from '#lib/components/ui';
	import type { DoctorProfile } from '#lib/types/doctor';

	interface Props {
		doctor: DoctorProfile | null;
		isDeleting?: boolean;
		errorMessage?: string | null;
		onCancel: () => void;
		onConfirm: () => void;
	}

	let {
		doctor = null,
		isDeleting = false,
		errorMessage = null,
		onCancel,
		onConfirm
	}: Props = $props();
</script>

<Modal
	open={doctor !== null}
	onClose={onCancel}
	ariaLabel="Remove this doctor?"
	maxWidthClass="max-w-md"
	panelClass="rounded-3xl border border-btn-border bg-brand-card p-6 shadow-2xl"
>
	{#if doctor}
		<div class="flex flex-col gap-5">
			<div class="flex items-start justify-between gap-4">
				<div class="flex flex-col gap-1.5">
					<h2 class="m-0 text-lg font-extrabold text-white">Remove this doctor?</h2>
					<p class="m-0 text-sm text-text-secondary">
						This will permanently remove the doctor from the directory. Past appointments are kept.
					</p>
				</div>
				<button
					type="button"
					onclick={onCancel}
					disabled={isDeleting}
					aria-label="Close"
					class="flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-xl border border-btn-border bg-btn-dark text-text-primary hover:border-btn-border-hover disabled:cursor-not-allowed disabled:opacity-60"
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

			<div class="flex items-center gap-3 rounded-2xl bg-btn-dark px-4 py-3 text-sm">
				<span
					class="flex h-10 w-10 flex-none items-center justify-center rounded-full text-sm font-extrabold text-brand-bg"
					style:background-color={doctor.avatarColor}
				>
					{doctor.initials}
				</span>
				<div class="min-w-0 flex-1">
					<div class="truncate font-semibold text-text-primary">{doctor.name}</div>
					<div class="truncate text-xs text-text-secondary">{doctor.specialty}</div>
				</div>
			</div>

			{#if errorMessage}
				<div
					role="alert"
					class="rounded-2xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
				>
					{errorMessage}
				</div>
			{/if}

			<div class="flex justify-end gap-3">
				<button
					type="button"
					onclick={onCancel}
					disabled={isDeleting}
					class="min-h-11 cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-5 text-sm font-semibold text-text-primary hover:border-btn-border-hover disabled:cursor-not-allowed disabled:opacity-60"
				>
					Cancel
				</button>
				<button
					type="button"
					onclick={onConfirm}
					disabled={isDeleting}
					class="min-h-11 cursor-pointer rounded-3.5 border-0 bg-red-500 px-5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
				>
					{isDeleting ? 'Removing...' : 'Remove doctor'}
				</button>
			</div>
		</div>
	{/if}
</Modal>
