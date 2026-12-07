import { getContext, setContext } from 'svelte';
import { fetchServerStatus, type ServerStatus } from '#lib/api';
import { SEED_SERVER_STATUS } from '#lib/mocks/appointments';

const SERVER_STATUS_CTX = Symbol('server-status');

export class ServerStatusController {
	status = $state<ServerStatus>({ ...SEED_SERVER_STATUS });
	lastSyncTime = $state<number | null>(null);

	markConnected(nextStatus?: ServerStatus) {
		this.status = {
			...(nextStatus ?? this.status),
			connected: true,
			lastSyncSeconds: 0
		};
		this.lastSyncTime = Date.now();
	}

	markDisconnected() {
		this.status = {
			...this.status,
			connected: false
		};
	}

	tickElapsed() {
		if (this.lastSyncTime !== null && this.status.connected) {
			this.status.lastSyncSeconds = Math.max(
				0,
				Math.floor((Date.now() - this.lastSyncTime) / 1000)
			);
		}
	}

	async refresh() {
		try {
			const srv = await fetchServerStatus();
			this.markConnected(srv);
		} catch {
			this.markDisconnected();
		}
	}

	async refreshIfStale(staleAfterMs = 14000) {
		if (this.lastSyncTime === null || Date.now() - this.lastSyncTime >= staleAfterMs) {
			await this.refresh();
		}
	}
}

export function provideServerStatus(): ServerStatusController {
	const controller = new ServerStatusController();
	setContext(SERVER_STATUS_CTX, controller);
	return controller;
}

export function useServerStatus(): ServerStatusController {
	return getContext<ServerStatusController>(SERVER_STATUS_CTX);
}
