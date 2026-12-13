import {
	completeAppointmentStats,
	fetchAppointments,
	fetchAppointmentStats,
	fetchServerStatus,
	updateAppointmentStatus,
	type Appointment,
	type AppointmentStats,
	type AppointmentStatus,
	type Pagination
} from '#lib/api';
import {
	APPOINTMENT_FILTER_TABS,
	DEFAULT_APPOINTMENT_PAGE_LIMIT,
	SEED_APPOINTMENTS,
	SEED_APPOINTMENT_STATS
} from '#lib/mocks/appointments';
import type { BookingPayload } from '#lib/types/booking';
import type { ServerStatusController } from './serverStatus.svelte';

export type AppointmentFilter = (typeof APPOINTMENT_FILTER_TABS)[number];

export class AppointmentsController {
	appointments = $state<Appointment[]>(SEED_APPOINTMENTS);
	stats = $state<AppointmentStats>({ ...SEED_APPOINTMENT_STATS });
	currentPage = $state(1);
	pageLimit = $state(DEFAULT_APPOINTMENT_PAGE_LIMIT);
	pagination = $state<Pagination>({
		page: 1,
		limit: DEFAULT_APPOINTMENT_PAGE_LIMIT,
		totalItems: 0,
		totalPages: 1
	});

	searchQuery = $state('');
	activeFilter = $state<AppointmentFilter>('All');
	isRefreshing = $state(false);
	apiError = $state<string | null>(null);
	isBookingOpen = $state(false);
	selectedAppointment = $state<Appointment | null>(null);
	cancelTarget = $state<Appointment | null>(null);
	rescheduleTarget = $state<Appointment | null>(null);

	filteredAppointments = $derived(
		this.appointments.filter((apt) => {
			if (this.activeFilter === 'Pending' && apt.status !== 'Pending') return false;
			if (this.activeFilter === 'Confirmed' && apt.status !== 'Confirmed') return false;
			return true;
		})
	);

	private searchDebounceTimeout: ReturnType<typeof setTimeout> | undefined;
	private serverStatus: ServerStatusController;

	constructor(serverStatus: ServerStatusController) {
		this.serverStatus = serverStatus;
	}

	loadData = async (targetPage = this.currentPage) => {
		try {
			const [apptsResult, st, srv] = await Promise.all([
				fetchAppointments({
					page: targetPage,
					limit: this.pageLimit,
					search: this.searchQuery
				}),
				fetchAppointmentStats(),
				fetchServerStatus()
			]);
			this.appointments = apptsResult.appointments;
			this.pagination = apptsResult.pagination;
			this.currentPage = apptsResult.pagination.page;
			this.stats = completeAppointmentStats(st, this.appointments);
			this.serverStatus.markConnected(srv);
			this.apiError = null;
		} catch (err) {
			this.serverStatus.markDisconnected();
			this.apiError = err instanceof Error ? err.message : 'Failed to reach the server.';
		}
	};

	goToPage = (page: number) => {
		if (page < 1 || page > this.pagination.totalPages || page === this.currentPage) return;
		this.currentPage = page;
		this.loadData(page);
	};

	handleSearchInput = (e: Event) => {
		const target = e.target as HTMLInputElement;
		this.searchQuery = target.value;
		clearTimeout(this.searchDebounceTimeout);
		this.searchDebounceTimeout = setTimeout(() => {
			this.currentPage = 1;
			this.loadData(1);
		}, 300);
	};

	handleRefresh = async () => {
		if (this.isRefreshing) return;
		this.isRefreshing = true;
		await this.loadData();
		this.isRefreshing = false;
	};

	handleStatusChange = async (id: string, status: AppointmentStatus) => {
		this.appointments = this.appointments.map((apt) =>
			apt.id === id ? { ...apt, status } : apt
		);
		if (this.selectedAppointment?.id === id) {
			this.selectedAppointment = { ...this.selectedAppointment, status };
		}
		this.stats = completeAppointmentStats(this.stats, this.appointments);
		try {
			const updated = await updateAppointmentStatus(id, status);
			this.appointments = this.appointments.map((apt) => (apt.id === id ? updated : apt));
			if (this.selectedAppointment?.id === id) {
				this.selectedAppointment = updated;
			}
			const stats = await fetchAppointmentStats();
			this.stats = completeAppointmentStats(stats, this.appointments);
		} catch {
			await this.loadData();
		}
	};

	handleConfirmCancel = async (payload: {
		id: string;
		reason: string;
		note: string;
		notifyPatient: boolean;
	}) => {
		await this.handleStatusChange(payload.id, 'Cancelled');
		this.cancelTarget = null;
		this.selectedAppointment = null;
	};

	handleConfirmReschedule = (payload: {
		id: string;
		newDate: string;
		newTime: string;
		reason: string;
		notifyPatient: boolean;
	}) => {
		const newDateTime = `${payload.newDate} · ${payload.newTime}`;
		this.appointments = this.appointments.map((a) =>
			a.id === payload.id ? { ...a, dateTime: newDateTime } : a
		);
		if (this.selectedAppointment?.id === payload.id) {
			this.selectedAppointment = { ...this.selectedAppointment, dateTime: newDateTime };
		}
		this.rescheduleTarget = null;
	};

	handleBookingConfirm = (payload: BookingPayload) => {
		// TODO: wire to real API when backend is ready
		console.log('Booking confirmed:', payload);
		this.isBookingOpen = false;
	};
}
