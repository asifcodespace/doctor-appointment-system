import type { DoctorOnDuty } from '../types/dashboard';
import type { DoctorDirectoryStats, DoctorStatus } from '../types/doctor';
import { BASE_URL, handleResponse } from './client';

export interface DoctorListItem {
	id: string;
	name: string;
	specialty: string;
	dailyCapacity: number;
	isOnDuty: boolean;
	status: DoctorStatus;
	barColor: string;
	qualifications?: string;
	roomNumber?: string;
	phone?: string;
	email?: string;
	photoUrl?: string;
	workingDays: boolean[];
	startsAt: string;
	endsAt: string;
	timePerVisit: string;
	sendInvite: boolean;
	appointmentsToday: number;
}

export interface DoctorPayload {
	name: string;
	specialty: string;
	status: DoctorStatus;
	barColor?: string;
	qualifications?: string;
	roomNumber?: string;
	phone?: string;
	email?: string;
	photoUrl?: string;
	workingDays: boolean[];
	startsAt: string;
	endsAt: string;
	timePerVisit: string;
	sendInvite: boolean;
}

interface DoctorsListResponse {
	doctors?: DoctorListItem[];
}

interface DoctorsOnDutyResponse {
	doctors?: DoctorOnDuty[];
}

/**
 * Fetch doctors with today's appointment counts and optional server-side filters.
 *
 * GET /doctors?search=&specialty=
 */
export async function fetchDoctors(params?: {
	search?: string;
	specialty?: string;
}): Promise<DoctorListItem[]> {
	const query = new URLSearchParams();
	if (params?.search?.trim()) query.set('search', params.search.trim());
	if (params?.specialty && params.specialty !== 'All') {
		query.set('specialty', params.specialty);
	}
	const qs = query.toString();

	const res = await fetch(`${BASE_URL}/doctors${qs ? `?${qs}` : ''}`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	const data = await handleResponse<DoctorsListResponse>(res);
	return data.doctors ?? [];
}

/**
 * Create a new doctor profile.
 *
 * POST /doctors
 */
export async function createDoctor(payload: DoctorPayload): Promise<DoctorListItem> {
	const res = await fetch(`${BASE_URL}/doctors`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(payload)
	});

	return handleResponse<DoctorListItem>(res);
}

/**
 * Update an existing doctor profile.
 *
 * PUT /doctors/:id
 */
export async function updateDoctor(id: string, payload: DoctorPayload): Promise<DoctorListItem> {
	const res = await fetch(`${BASE_URL}/doctors/${encodeURIComponent(id)}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include',
		body: JSON.stringify(payload)
	});

	return handleResponse<DoctorListItem>(res);
}

/**
 * Remove a doctor profile. Existing appointments keep their history (doctor_id becomes NULL).
 *
 * DELETE /doctors/:id
 */
export async function deleteDoctor(id: string): Promise<{ id: string }> {
	const res = await fetch(`${BASE_URL}/doctors/${encodeURIComponent(id)}`, {
		method: 'DELETE',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<{ id: string }>(res);
}

/**
 * Fetch doctor directory summary statistics.
 *
 * GET /doctors/stats
 */
export async function fetchDoctorStats(): Promise<DoctorDirectoryStats> {
	const res = await fetch(`${BASE_URL}/doctors/stats`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<DoctorDirectoryStats>(res);
}

/**
 * Fetch doctors currently on duty with live daily booking capacity.
 *
 * GET /doctors/on-duty
 */
export async function fetchDoctorsOnDuty(): Promise<DoctorOnDuty[]> {
	const res = await fetch(`${BASE_URL}/doctors/on-duty`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	const data = await handleResponse<DoctorsOnDutyResponse>(res);
	return data.doctors ?? [];
}
