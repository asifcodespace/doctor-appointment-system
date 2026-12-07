import type { Appointment, AppointmentStats, ServerStatus } from '#lib/types/appointment';

export const DEFAULT_APPOINTMENT_PAGE_LIMIT = 10;

export const APPOINTMENT_FILTER_TABS = ['All', 'Pending', 'Confirmed'] as const;

export const SEED_APPOINTMENTS: Appointment[] = [];

export const SEED_APPOINTMENT_STATS: AppointmentStats = {
	totalToday: 0,
	doctorCount: 1,
	confirmed: 0,
	pending: 0,
	cancelled: 0
};

export const SEED_SERVER_STATUS: ServerStatus = {
	connected: false,
	lastSyncSeconds: 0
};
