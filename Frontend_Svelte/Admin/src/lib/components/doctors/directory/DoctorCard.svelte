<script lang="ts">
	import { DOCTOR_WEEKDAY_LABELS } from '#lib/mocks/doctors';
	import type { DoctorProfile, DoctorStatus } from '#lib/types/doctor';

	interface Props {
		doctor: DoctorProfile;
		onEdit: (doctor: DoctorProfile) => void;
	}

	let { doctor, onEdit }: Props = $props();

	const statusClasses: Record<DoctorStatus, string> = {
		'On duty': 'bg-emerald-400/15 text-[#34D399]',
		'Off today': 'bg-[#C3CBDD]/12 text-[#C3CBDD]',
		'On leave': 'bg-amber-400/15 text-[#FBBF24]'
	};
</script>

<article class="flex flex-col gap-4.5 rounded-3xl border border-brand-border bg-brand-card p-5.5">
	<div class="flex items-center gap-3.5">
		<span
			class="flex h-14 w-14 flex-none items-center justify-center rounded-full text-lg font-extrabold text-brand-bg"
			style:background-color={doctor.avatarColor}
		>
			{doctor.initials}
		</span>

		<div class="min-w-0 flex-1">
			<div class="truncate text-base font-bold text-white">{doctor.name}</div>
			<div class="truncate text-xs text-text-secondary">{doctor.specialty}</div>
		</div>

		<span
			class="whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold {statusClasses[doctor.status]}"
		>
			{doctor.status}
		</span>
	</div>

	<div class="flex flex-col gap-2">
		<span class="text-xs text-text-secondary">Working days</span>
		<div class="flex gap-1.5">
			{#each DOCTOR_WEEKDAY_LABELS as label, idx}
				{@const active = doctor.workingDays[idx]}
				<span
					class="flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold {active
						? 'border-brand-teal bg-brand-active text-brand-teal'
						: 'border-btn-border bg-transparent text-[#8794B0]'}"
				>
					{label}
				</span>
			{/each}
		</div>
	</div>

	<div class="grid grid-cols-[1fr_1.6fr] gap-3 border-t border-[#1F2842] pt-3.5">
		<div>
			<div class="text-xs text-text-secondary">Today</div>
			<div class="font-bold text-[#F1F5FF]">{doctor.appointmentsToday} appointments</div>
		</div>
		<div>
			<div class="text-xs text-text-secondary">Next free slot</div>
			<div class="font-bold text-[#F1F5FF]">{doctor.nextFreeSlot}</div>
		</div>
	</div>

	<div class="grid grid-cols-[1.4fr_1fr] gap-2.5">
		<a
			href="/doctors/schedule"
			class="flex min-h-11.5 items-center justify-center rounded-xl border border-btn-border bg-[#1B2340] text-sm font-semibold text-[#E8ECF5] no-underline transition hover:border-[#2DD4BF]/60"
		>
			View schedule
		</a>
		<button
			type="button"
			onclick={() => onEdit(doctor)}
			class="min-h-11.5 cursor-pointer rounded-xl border border-btn-border bg-brand-card text-sm font-semibold text-[#E8ECF5] transition hover:bg-[#1B2340]"
		>
			Edit
		</button>
	</div>
</article>
