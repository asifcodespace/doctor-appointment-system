import type { DoctorOnDuty } from '../types/dashboard';
import { BASE_URL, handleResponse } from './client';

interface DoctorsOnDutyResponse {
	doctors?: DoctorOnDuty[];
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
