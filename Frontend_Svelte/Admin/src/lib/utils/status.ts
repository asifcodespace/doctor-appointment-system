import type { AppointmentStatus } from '#lib/types/appointment';
import type { BookingStartStatus } from '#lib/types/booking';
import type { PatientStatus } from '#lib/types/patient';

export interface StatusStyle {
	color: string;
	bg: string;
}

const APPOINTMENT_STATUS_STYLES: Record<AppointmentStatus, StatusStyle> = {
	Confirmed: { color: 'var(--color-status-green)', bg: 'rgba(52, 211, 153, 0.14)' },
	Pending: { color: 'var(--color-status-amber)', bg: 'rgba(251, 191, 36, 0.14)' },
	'Checked in': { color: 'var(--color-status-blue)', bg: 'rgba(125, 211, 252, 0.14)' },
	Cancelled: { color: 'var(--color-status-red)', bg: 'rgba(252, 165, 165, 0.14)' },
	Completed: { color: 'var(--color-status-purple)', bg: 'rgba(167, 139, 250, 0.14)' }
};

const DEFAULT_STATUS_STYLE: StatusStyle = {
	color: 'var(--color-text-secondary)',
	bg: 'rgba(255, 255, 255, 0.08)'
};

export function getAppointmentStatusStyle(status: AppointmentStatus): StatusStyle {
	return APPOINTMENT_STATUS_STYLES[status] ?? DEFAULT_STATUS_STYLE;
}

const PATIENT_STATUS_STYLES: Record<PatientStatus, StatusStyle> = {
	Active: { color: 'var(--color-status-green)', bg: 'rgba(52, 211, 153, 0.14)' },
	'Follow-up': { color: 'var(--color-status-amber)', bg: 'rgba(251, 191, 36, 0.14)' },
	New: { color: 'var(--color-status-blue)', bg: 'rgba(125, 211, 252, 0.14)' },
	Inactive: { color: 'var(--color-text-secondary)', bg: 'rgba(255, 255, 255, 0.08)' }
};

export function getPatientStatusStyle(status: PatientStatus): StatusStyle {
	return PATIENT_STATUS_STYLES[status] ?? DEFAULT_STATUS_STYLE;
}

export const PATIENT_BADGE_CLASSES: Record<
	PatientStatus,
	{ dot: string; bg: string; text: string }
> = {
	Active: {
		dot: 'bg-status-green',
		bg: 'bg-status-green/14',
		text: 'text-status-green'
	},
	'Follow-up': {
		dot: 'bg-status-amber',
		bg: 'bg-status-amber/14',
		text: 'text-status-amber'
	},
	New: {
		dot: 'bg-status-blue',
		bg: 'bg-status-blue/14',
		text: 'text-status-blue'
	},
	Inactive: {
		dot: 'bg-status-inactive',
		bg: 'bg-status-inactive/12',
		text: 'text-status-inactive'
	}
};

export const BOOKING_START_STATUS_COLORS: Record<BookingStartStatus, string> = {
	Confirmed: 'var(--color-status-green)',
	Pending: 'var(--color-status-amber)',
	'Follow-up': 'var(--color-status-blue)'
};
