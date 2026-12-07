import { fetchAppointments, fetchAppointmentStats, fetchServerStatus } from '#lib/api';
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

			if (
				st.status === 'fulfilled' &&
				typeof st.value.totalToday === 'number' &&
				st.value.totalToday > 0
			) {
				const liveTotal = st.value.totalToday;
				this.data.statusSummary.totalToday = liveTotal;
				if (this.data.metrics[0]) {
					this.data.metrics[0].value = liveTotal;
				}
			}

			if (apptsResult.status === 'fulfilled' && apptsResult.value.appointments.length > 0) {
				this.data.upcomingAppointments = apptsResult.value.appointments
					.slice(0, 4)
					.map((apt) => {
						const timeMatch = apt.dateTime.match(/\d{2}:\d{2}/);
						const time = timeMatch ? timeMatch[0] : apt.dateTime;

						return {
							time,
							patientName: apt.patient.name,
							doctorName: apt.doctor,
							status: apt.status,
							statusColor: getAppointmentStatusStyle(apt.status).color
						};
					});
			}
		} catch {
			this.serverStatus.markDisconnected();
		}
	};
}
