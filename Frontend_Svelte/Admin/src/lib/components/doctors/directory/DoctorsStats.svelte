<script lang="ts">
	import type { DoctorDirectoryStats } from '#lib/types/doctor';

	interface Props {
		stats: DoctorDirectoryStats;
	}

	let { stats }: Props = $props();
</script>

<section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
	<div class="flex flex-col gap-1 rounded-3xl border border-brand-border bg-brand-card p-5">
		<span class="text-xs font-medium text-text-secondary">Total doctors</span>
		<span class="text-4xl font-bold tracking-tight text-[#F1F5FF]">{stats.totalDoctors}</span>
		<span class="text-xs text-text-secondary">Across {stats.specialtiesCount} specialties</span>
	</div>

	<div class="flex flex-col gap-1 rounded-3xl border border-brand-border bg-brand-card p-5">
		<span class="text-xs font-medium text-text-secondary">On duty today</span>
		<span class="text-4xl font-bold tracking-tight text-[#34D399]">{stats.onDutyToday}</span>
		<span class="text-xs text-text-secondary">Seeing patients now</span>
	</div>

	<div class="flex flex-col gap-1 rounded-3xl border border-brand-border bg-brand-card p-5">
		<span class="text-xs font-medium text-text-secondary">Appointments today</span>
		<span class="text-4xl font-bold tracking-tight text-brand-teal">{stats.appointmentsToday}</span>
		<span class="text-xs text-text-secondary">Booked across all doctors</span>
	</div>

	<div class="flex flex-col gap-1 rounded-3xl border border-brand-border bg-brand-card p-5">
		<span class="text-xs font-medium text-text-secondary">On leave</span>
		<span class="text-4xl font-bold tracking-tight text-[#FBBF24]">{stats.onLeave}</span>
		<span class="text-xs text-text-secondary">Back within a week</span>
	</div>
</section>
