export { ApiError } from './client';
export {
	createAppointment,
	fetchAppointments,
	fetchAppointmentStats,
	fetchWeeklyAppointments,
	updateAppointmentStatus
} from './appointments';
export { fetchDashboardMetrics } from './dashboard';
export {
	createDoctor,
	deleteDoctor,
	fetchDoctors,
	fetchDoctorsOnDuty,
	fetchDoctorStats,
	updateDoctor,
	type DoctorListItem,
	type DoctorPayload
} from './doctors';
export {
	createPatient,
	fetchPatientById,
	fetchPatients,
	fetchPatientStats,
	updatePatient,
	updatePatientStatus,
	type PaginatedPatientsResult,
	type PatientPayload
} from './patients';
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
