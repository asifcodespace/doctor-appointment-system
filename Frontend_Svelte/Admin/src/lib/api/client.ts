/** Change this to the real server origin when the backend is running. */
export const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

export class ApiError extends Error {
	constructor(
		public readonly status: number,
		message: string
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export async function handleResponse<T>(res: Response): Promise<T> {
	if (!res.ok) {
		let message = `HTTP ${res.status}`;
		try {
			const body = await res.json();
			message = body?.message ?? body?.error ?? message;
		} catch {
			// ignore parse errors — keep the status message
		}
		throw new ApiError(res.status, message);
	}
	return res.json() as Promise<T>;
}
