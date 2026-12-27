import type { DoctorOnDuty } from '../types/dashboard';
import type { DoctorDirectoryStats } from '../types/doctor';
import { BASE_URL, handleResponse } from './client';

export interface DoctorListItem {
	id: string;
	name: string;
	specialty: string;
	dailyCapacity: number;
	isOnDuty: boolean;
	barColor: string;
	appointmentsToday: number;
}

interface DoctorsListResponse {
	doctors?: DoctorListItem[];
}

interface DoctorsOnDutyResponse {
	doctors?: DoctorOnDuty[];
}

/**
 * Fetch all doctors with today's appointment counts.
 *
 * GET /doctors
 */
export async function fetchDoctors(): Promise<DoctorListItem[]> {
	const res = await fetch(`${BASE_URL}/doctors`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	const data = await handleResponse<DoctorsListResponse>(res);
	return data.doctors ?? [];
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
