import type { ServerStatus } from '../types/appointment';
import { BASE_URL, handleResponse } from './client';

/**
 * Fetch the current server / connection status shown in the sidebar card.
 *
 * GET /server/status
 *
 * Expected response shape:
 *   { connected: boolean, lastSyncSeconds: number }
 */
export async function fetchServerStatus(): Promise<ServerStatus> {
	const res = await fetch(`${BASE_URL}/server/status`, {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
		credentials: 'include'
	});

	return handleResponse<ServerStatus>(res);
}
