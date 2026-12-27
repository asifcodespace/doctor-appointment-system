import type { Pagination } from '../types/appointment';
import type { PatientRecord, PatientStats, PatientStatus } from '../types/patient';
import { BASE_URL, handleResponse } from './client';

export interface PaginatedPatientsResult {
	patients: PatientRecord[];
	pagination: Pagination;
}

export interface PatientPayload {
	name: string;
	age?: number;
	gender?: PatientRecord['gender'];
	bloodGroup?: string;
	phone?: string;
	email?: string;
	address?: string;
	status?: PatientStatus;
	allergiesAndConditions?: string[];
	doctorNotes?: string;
}

export async function fetchPatients(params?: {
	search?: string;
	status?: PatientStatus | 'All';
	page?: number;
	limit?: number;
}): Promise<PaginatedPatientsResult> {
	const url = new URL(`${BASE_URL}/patients`);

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

	interface PatientsApiResponse {
		data?: { patients?: PatientRecord[] };
		pagination?: Partial<Pagination>;
	}

	const data = await handleResponse<PatientsApiResponse>(res);
	const patients = data.data?.patients ?? [];
	const serverTotalItems = data.pagination?.totalItems ?? patients.length;
	const serverLimit = data.pagination?.limit ?? params?.limit ?? 50;
	const calculatedTotalPages =
		serverLimit > 0 ? Math.max(1, Math.ceil(serverTotalItems / serverLimit)) : 1;

	return {
		patients,
		pagination: {
			page: data.pagination?.page ?? params?.page ?? 1,
			limit: serverLimit,
			totalItems: serverTotalItems,
			totalPages:
				data.pagination?.totalPages && data.pagination.totalPages > 0
					? Math.max(data.pagination.totalPages, calculatedTotalPages)
					: calculatedTotalPages
		}
	};
}

export async function fetchPatientStats(): Promise<PatientStats> {
	const res = await fetch(`${BASE_URL}/patients/stats`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<PatientStats>(res);
}

export async function fetchPatientById(id: string): Promise<PatientRecord> {
	const res = await fetch(`${BASE_URL}/patients/${encodeURIComponent(id)}`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<PatientRecord>(res);
}

export async function createPatient(payload: PatientPayload): Promise<PatientRecord> {
	const res = await fetch(`${BASE_URL}/patients`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(payload)
	});

	return handleResponse<PatientRecord>(res);
}

export async function updatePatient(id: string, payload: PatientPayload): Promise<PatientRecord> {
	const res = await fetch(`${BASE_URL}/patients/${encodeURIComponent(id)}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(payload)
	});

	return handleResponse<PatientRecord>(res);
}

export async function updatePatientStatus(
	id: string,
	status: PatientStatus
): Promise<PatientRecord> {
	const res = await fetch(`${BASE_URL}/patients/${encodeURIComponent(id)}/status`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify({ status })
	});

	return handleResponse<PatientRecord>(res);
}
