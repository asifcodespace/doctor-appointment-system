<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import {
		Header,
		StatCards,
		WeeklyChart,
		StatusDonut,
		UpcomingList,
		DoctorsOnDuty
	} from '#lib';
	import { DashboardController, useServerStatus } from '#lib/state';
	import { startPeriodicSync } from '#lib/utils/sync.svelte';

	const ctrl = new DashboardController(useServerStatus());

	onMount(() =>
		startPeriodicSync({
			sync: ctrl.loadLiveStatus,
			isBusy: () => ctrl.isRefreshing
		})
	);
</script>

<main class="box-border flex min-w-0 flex-1 flex-col gap-6.5 p-8 lg:p-10">
	<Header
		dateStr={ctrl.data.greeting.dateStr}
		headline={ctrl.data.greeting.headline}
		subline={ctrl.data.greeting.subline}
		pendingCount={ctrl.pendingCount}
		isLoading={ctrl.isRefreshing}
		onReviewPending={() => goto('/appointments?status=Pending')}
	/>

	<StatCards metrics={ctrl.data.metrics} isLoading={ctrl.isRefreshing} />

	<section class="grid grid-cols-1 gap-4.5 lg:grid-cols-[1.5fr_1fr]">
		<WeeklyChart
			weeklyData={ctrl.data.weeklyAppointments}
			dateRange={ctrl.data.weeklyRange}
			isLoading={ctrl.isRefreshing}
		/>
		<StatusDonut
			totalToday={ctrl.data.statusSummary.totalToday}
			segments={ctrl.data.statusSummary.segments}
			isLoading={ctrl.isRefreshing}
		/>
	</section>

	<section class="grid grid-cols-1 gap-4.5 lg:grid-cols-[1.5fr_1fr]">
		<UpcomingList
			appointments={ctrl.data.upcomingAppointments}
			isLoading={ctrl.isRefreshing}
			onViewAll={() => goto('/appointments')}
			onSelectAppointment={(id) => goto(`/appointments?selected=${encodeURIComponent(id)}`)}
		/>
		<DoctorsOnDuty doctors={ctrl.data.doctorsOnDuty} isLoading={ctrl.isRefreshing} />
	</section>
</main>
