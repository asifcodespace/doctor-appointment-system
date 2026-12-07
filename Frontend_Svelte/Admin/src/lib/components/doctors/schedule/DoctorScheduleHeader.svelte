<script lang="ts">
	import type { DoctorScheduleProfile } from '#lib/types/doctorSchedule';

	let {
		doctor,
		onEditAvailability,
		onBookAppointment
	}: {
		doctor: DoctorScheduleProfile;
		onEditAvailability: () => void;
		onBookAppointment: () => void;
	} = $props();
</script>

<header class="flex flex-wrap items-center justify-between gap-4">
	<div class="flex items-center gap-4.5">
		<span
			class="flex h-17 w-17 shrink-0 items-center justify-center rounded-full bg-teal-500 text-5.5 font-extrabold text-brand-bg"
		>
			{doctor.initials}
		</span>
		<div>
			<a
				href="/appointments"
				class="text-3.25 font-semibold text-brand-teal no-underline hover:underline"
			>
				← Back to doctors
			</a>
			<h1 class="mt-1 text-7.5 font-extrabold tracking-tight text-white">
				{doctor.name}
			</h1>
			<p class="mt-1 text-sm text-text-secondary">
				{doctor.department} · Schedule
			</p>
		</div>
	</div>

	<div class="flex flex-wrap items-center gap-3">
		<span
			class="rounded-full bg-status-green/14 px-3.5 py-1.75 text-3.25 font-bold text-status-green"
		>
			{doctor.status}
		</span>
		<button
			type="button"
			onclick={onEditAvailability}
			class="min-h-11.5 cursor-pointer rounded-3.5 border border-btn-border bg-btn-dark px-5 text-sm font-semibold text-text-primary transition-colors hover:border-btn-border-hover hover:bg-brand-active"
		>
			Edit availability
		</button>
		<button
			type="button"
			onclick={onBookAppointment}
			class="min-h-11.5 cursor-pointer rounded-3.5 border-0 bg-brand-teal px-5.5 text-sm font-bold text-brand-bg transition-opacity hover:opacity-90"
		>
			Book appointment
		</button>
	</div>
</header>
