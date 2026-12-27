import {
	completeAppointmentStats,
	fetchAppointments,
	fetchAppointmentStats,
	fetchDashboardMetrics,
	fetchDoctorsOnDuty,
	fetchServerStatus,
	fetchWeeklyAppointments
} from '#lib/api';
import { buildLiveGreeting } from '#lib/components/dashboard/header';
import { buildStatCards } from '#lib/components/dashboard/stat-cards';
import { buildStatusSegments } from '#lib/components/dashboard/status-donut';
import { toUpcomingItems } from '#lib/components/dashboard/upcoming-list';
import { INITIAL_DASHBOARD_DATA } from '#lib/mocks/dashboard';
import type { DashboardData } from '#lib/types/dashboard';
import type { ServerStatusController } from './serverStatus.svelte';

export class DashboardController {
	data = $state<DashboardData>(structuredClone(INITIAL_DASHBOARD_DATA));
	pendingCount = $state(0);
	isRefreshing = $state(false);
	private serverStatus: ServerStatusController;

	constructor(serverStatus: ServerStatusController) {
		this.serverStatus = serverStatus;
		this.data.greeting = buildLiveGreeting(
			this.data.statusSummary.totalToday,
			this.pendingCount
		);
	}

	loadLiveStatus = async () => {
		this.isRefreshing = true;
		try {
			const [srv, st, metricsResult, weeklyResult, doctorsResult, apptsResult] =
				await Promise.allSettled([
					fetchServerStatus(),
					fetchAppointmentStats(),
					fetchDashboardMetrics(),
					fetchWeeklyAppointments(),
					fetchDoctorsOnDuty(),
					fetchAppointments({ page: 1, limit: 10 })
				]);

			if (srv.status === 'fulfilled') {
				this.serverStatus.markConnected(srv.value);
			}

			const liveAppointments =
				apptsResult.status === 'fulfilled' ? apptsResult.value.appointments : [];

			let totalToday = this.data.statusSummary.totalToday;
			let pendingToday = this.pendingCount;

			if (st.status === 'fulfilled') {
				const stats = completeAppointmentStats(st.value, liveAppointments);
				totalToday = stats.totalToday;
				pendingToday = stats.pending;
				this.data.statusSummary.totalToday = stats.totalToday;
				this.data.statusSummary.segments = buildStatusSegments(stats);
			}

			if (metricsResult.status === 'fulfilled') {
				const m = metricsResult.value;
				totalToday = m.appointmentsToday;
				pendingToday = m.awaitingApprovalToday;
				this.pendingCount = m.awaitingApprovalTotal;
				this.data.metrics = buildStatCards(m);
			} else if (st.status === 'fulfilled') {
				this.pendingCount = pendingToday;
				if (this.data.metrics[0]) {
					this.data.metrics[0].value = totalToday;
				}
				if (this.data.metrics[2]) {
					this.data.metrics[2].value = pendingToday;
				}
			}

			this.data.greeting = buildLiveGreeting(totalToday, this.pendingCount);

			if (weeklyResult.status === 'fulfilled' && weeklyResult.value.days.length > 0) {
				this.data.weeklyAppointments = weeklyResult.value.days;
				this.data.weeklyRange = {
					startDate: weeklyResult.value.startDate,
					endDate: weeklyResult.value.endDate
				};
			}

			if (doctorsResult.status === 'fulfilled') {
				this.data.doctorsOnDuty = doctorsResult.value;
			}

			if (apptsResult.status === 'fulfilled') {
				this.data.upcomingAppointments = toUpcomingItems(liveAppointments, 4);
			}
		} catch {
			this.serverStatus.markDisconnected();
		} finally {
			this.isRefreshing = false;
		}
	};
}
