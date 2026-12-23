import type {
	Appointment,
	AppointmentStats,
	AppointmentStatus,
	Patient
} from '../types/appointment';
import { initialsFromName } from './string';

/** Used when a booking has no doctor on record. */
export const DEFAULT_DOCTOR = 'Dr Nafis Tarafder';

const DEFAULT_STATUS: AppointmentStatus = 'Pending';
const DEFAULT_TYPE = 'General Check-up';
const DEFAULT_AVATAR_BG = '#6D5EF5';
const KNOWN_STATUSES: AppointmentStatus[] = [
	'Confirmed',
	'Pending',
	'Checked in',
	'Cancelled',
	'Completed'
];

/**
 * Fill fields the appointments table does not store.
 * Patient name, display id, visit type, and time come from the server when present.
 */
export function withAppointmentDefaults(
	apt: Partial<Appointment> & { patient?: Partial<Patient> }
): Appointment {
	const name = apt.patient?.name?.trim() || 'Patient';
	const id = apt.id?.trim() || '0';

	return {
		id,
		patient: {
			name,
			id: apt.patient?.id?.trim() || `#APT-${id}`,
			initials: apt.patient?.initials?.trim() || initialsFromName(name),
			avatarBg: apt.patient?.avatarBg?.trim() || DEFAULT_AVATAR_BG
		},
		doctor: apt.doctor?.trim() || DEFAULT_DOCTOR,
		dateTime: apt.dateTime?.trim() || 'Today',
		type: apt.type?.trim() || DEFAULT_TYPE,
		status:
			apt.status && KNOWN_STATUSES.includes(apt.status) ? apt.status : DEFAULT_STATUS
	};
}

/**
 * Status buckets and doctor count are not stored. When the server omits them,
 * derive status counts from the list and assume the single practice doctor.
 */
export function completeAppointmentStats(
	partial: Partial<AppointmentStats>,
	appointments: Appointment[]
): AppointmentStats {
	const confirmed = appointments.filter((apt) => apt.status === 'Confirmed').length;
	const pending = appointments.filter((apt) => apt.status === 'Pending').length;
	const checkedIn = appointments.filter((apt) => apt.status === 'Checked in').length;
	const cancelled = appointments.filter((apt) => apt.status === 'Cancelled').length;
	const completed = appointments.filter((apt) => apt.status === 'Completed').length;

	return {
		totalToday: partial.totalToday ?? appointments.length,
		doctorCount: partial.doctorCount ?? 1,
		confirmed: partial.confirmed ?? confirmed,
		pending: partial.pending ?? pending,
		checkedIn: partial.checkedIn ?? checkedIn,
		cancelled: partial.cancelled ?? cancelled,
		completed: partial.completed ?? completed
	};
}
