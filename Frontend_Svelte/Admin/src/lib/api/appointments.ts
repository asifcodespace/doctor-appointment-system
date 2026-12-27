import type {
	Appointment,
	AppointmentStats,
	AppointmentStatus,
	PaginatedAppointmentsResult,
	Pagination
} from '../types/appointment';
import type { WeeklyAppointmentsResponse } from '../types/dashboard';
import { withAppointmentDefaults } from '../utils/appointment';
import { BASE_URL, handleResponse } from './client';

/**
 * Fetch appointments for today (and upcoming), with server-side pagination and search support.
 *
 * GET /appointments?search=...&page=...&limit=...
 *
 * Backend returns:
 *   { data: { appointments: [...] }, pagination: { page, limit, totalItems, totalPages } }
 */
export async function fetchAppointments(params?: {
	status?: AppointmentStatus | 'All';
	search?: string;
	page?: number;
	limit?: number;
}): Promise<PaginatedAppointmentsResult> {
	const url = new URL(`${BASE_URL}/appointments`);

	if (params?.status && params.status !== 'All') {
		url.searchParams.set('status', params.status);
	}
	if (params?.search?.trim()) {
		url.searchParams.set('search', params.search.trim());
	}
	if (params?.page && params.page > 0) {
		url.searchParams.set('page', params.page.toString());
	}
	if (params?.limit && params.limit > 0) {
		url.searchParams.set('limit', params.limit.toString());
	}

	const res = await fetch(url.toString(), {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	interface AppointmentsApiResponse {
		appointments?: Array<Partial<Appointment>>;
		data?: { appointments?: Array<Partial<Appointment>> } | Array<Partial<Appointment>>;
		pagination?: {
			page?: number;
			limit?: number;
			totalItems?: number;
			totalPages?: number;
		};
	}

	const data = await handleResponse<AppointmentsApiResponse>(res);
	const items = Array.isArray(data.data)
		? data.data
		: (data.data?.appointments ?? data.appointments ?? []);

	const appointments = items.map((apt) => withAppointmentDefaults(apt));
	const serverTotalItems = data.pagination?.totalItems ?? appointments.length;
	const serverLimit = data.pagination?.limit ?? params?.limit ?? 10;
	// Calculate total pages safely in frontend even if backend sends totalcnt / limit (which yields 0 when totalcnt < limit or truncates)
	const calculatedTotalPages = serverLimit > 0
		? Math.max(1, Math.ceil(serverTotalItems / serverLimit))
		: 1;

	const pagination: Pagination = {
		page: data.pagination?.page ?? params?.page ?? 1,
		limit: serverLimit,
		totalItems: serverTotalItems,
		totalPages:
			data.pagination?.totalPages && data.pagination.totalPages > 0
				? Math.max(data.pagination.totalPages, calculatedTotalPages)
				: calculatedTotalPages
	};

	return {
		appointments,
		pagination
	};
}

/**
 * Fetch the summary stats shown in the four stat-cards.
 *
 * GET /appointments/stats
 *
 * The server returns totalToday. Doctor count and status buckets are omitted
 * when they are not stored; completeAppointmentStats fills those defaults.
 */
export async function fetchAppointmentStats(): Promise<Partial<AppointmentStats>> {
	const res = await fetch(`${BASE_URL}/appointments/stats`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<Partial<AppointmentStats>>(res);
}

/**
 * Fetch appointment counts for each day in the current Mon–Sun week.
 *
 * GET /appointments/weekly
 */
export async function fetchWeeklyAppointments(): Promise<WeeklyAppointmentsResponse> {
	const res = await fetch(`${BASE_URL}/appointments/weekly`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<WeeklyAppointmentsResponse>(res);
}

export async function createAppointment(payload: {
	patientId?: string;
	name: string;
	phone: string;
	reason?: string;
	message?: string;
	status?: AppointmentStatus;
}): Promise<unknown> {
	const res = await fetch(`${BASE_URL}/appointments`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(payload)
	});

	return handleResponse<unknown>(res);
}

/**
 * Update the status of a single appointment (e.g. Confirm / Cancel).
 *
 * PATCH /appointments/:id/status
 * Body: { status: AppointmentStatus }
 *
 * Returns the updated appointment.
 */
export async function updateAppointmentStatus(
	id: string,
	status: AppointmentStatus
): Promise<Appointment> {
	const res = await fetch(`${BASE_URL}/appointments/${id}/status`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify({ status })
	});

	const data = await handleResponse<Partial<Appointment>>(res);
	return withAppointmentDefaults(data);
}
