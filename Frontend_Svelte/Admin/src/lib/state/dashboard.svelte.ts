import {
	completeAppointmentStats,
	DEFAULT_DOCTOR,
	fetchAppointments,
	fetchAppointmentStats,
	fetchServerStatus
} from '#lib/api';
import { INITIAL_DASHBOARD_DATA } from '#lib/mocks/dashboard';
import type { DashboardData } from '#lib/types/dashboard';
import { getAppointmentStatusStyle } from '#lib/utils/status';
import type { ServerStatusController } from './serverStatus.svelte';

export class DashboardController {
	data = $state<DashboardData>(structuredClone(INITIAL_DASHBOARD_DATA));
	isRefreshing = $state(false);
	private serverStatus: ServerStatusController;

	constructor(serverStatus: ServerStatusController) {
		this.serverStatus = serverStatus;
	}

	loadLiveStatus = async () => {
		try {
			const [srv, st, apptsResult] = await Promise.allSettled([
				fetchServerStatus(),
				fetchAppointmentStats(),
				fetchAppointments({ page: 1, limit: 10 })
			]);

			if (srv.status === 'fulfilled') {
				this.serverStatus.markConnected(srv.value);
			}

			const liveAppointments =
				apptsResult.status === 'fulfilled' ? apptsResult.value.appointments : [];

			if (st.status === 'fulfilled') {
				const stats = completeAppointmentStats(st.value, liveAppointments);
				this.data.statusSummary.totalToday = stats.totalToday;
				this.data.statusSummary.segments = [
					{
						label: 'Confirmed',
						count: stats.confirmed,
						color: '#34D399'
					},
					{
						label: 'Pending',
						count: stats.pending,
						color: '#FBBF24'
					},
					{
						label: 'Cancelled',
						count: stats.cancelled,
						color: '#FCA5A5'
					}
				];
				if (this.data.metrics[0]) {
					this.data.metrics[0].value = stats.totalToday;
				}
				if (this.data.metrics[2]) {
					this.data.metrics[2].value = stats.pending;
				}
			}

			if (apptsResult.status === 'fulfilled') {
				this.data.upcomingAppointments = liveAppointments.slice(0, 4).map((apt) => {
					const timeMatch = apt.dateTime.match(/\d{2}:\d{2}/);
					const time = timeMatch ? timeMatch[0] : apt.dateTime;

					return {
						time,
						patientName: apt.patient.name,
						doctorName: apt.doctor?.trim() || DEFAULT_DOCTOR,
						status: apt.status,
						statusColor: getAppointmentStatusStyle(apt.status).color
					};
				});

				this.data.doctorsOnDuty = [
					{
						name: DEFAULT_DOCTOR,
						specialty: 'General Practitioner',
						bookedPercentage: Math.min(100, liveAppointments.length * 10),
						barColor: '#2DD4BF'
					}
				];
			}
		} catch {
			this.serverStatus.markDisconnected();
		}
	};
}
