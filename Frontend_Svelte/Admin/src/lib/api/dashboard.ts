import type { DashboardMetricsResponse } from '../types/dashboard';
import { BASE_URL, handleResponse } from './client';

/**
 * Fetch KPI card values, week-over-week comparisons, and 7-day trend series.
 *
 * GET /dashboard/metrics
 */
export async function fetchDashboardMetrics(): Promise<DashboardMetricsResponse> {
	const res = await fetch(`${BASE_URL}/dashboard/metrics`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<DashboardMetricsResponse>(res);
}
