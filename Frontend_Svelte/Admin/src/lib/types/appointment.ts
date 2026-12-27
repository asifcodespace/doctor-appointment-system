export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Checked in' | 'Cancelled' | 'Completed';

export interface Patient {
	name: string;
	/** e.g. "#APT-2041" — the display ID shown under the name */
	id: string;
	initials: string;
	avatarBg: string;
}

export interface Appointment {
	id: string;
	patientId?: string;
	patient: Patient;
	doctor: string;
	/** Human-readable date+time string, e.g. "Today · 09:30" */
	dateTime: string;
	type: string;
	status: AppointmentStatus;
}

export interface AppointmentStats {
	totalToday: number;
	doctorCount: number;
	confirmed: number;
	pending: number;
	checkedIn?: number;
	cancelled: number;
	completed?: number;
}

export interface ServerStatus {
	connected: boolean;
	/** Seconds since the last successful sync */
	lastSyncSeconds: number;
	timestamp?: number;
}

export interface Pagination {
	page: number;
	limit: number;
	totalItems: number;
	totalPages: number;
}

export interface PaginatedAppointmentsResult {
	appointments: Appointment[];
	pagination: Pagination;
}
