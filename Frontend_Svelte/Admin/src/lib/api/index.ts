export { ApiError } from './client';
export {
	fetchAppointments,
	fetchAppointmentStats,
	fetchWeeklyAppointments,
	updateAppointmentStatus
} from './appointments';
export { fetchDashboardMetrics } from './dashboard';
export { fetchDoctorsOnDuty } from './doctors';
export { fetchServerStatus } from './status';
export type {
	AppointmentStatus,
	Patient,
	Appointment,
	AppointmentStats,
	ServerStatus,
	Pagination,
	PaginatedAppointmentsResult
} from '../types/appointment';
export {
	DEFAULT_DOCTOR,
	withAppointmentDefaults,
	completeAppointmentStats
} from '../utils/appointment';
