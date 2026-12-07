/**
 * Run an immediate sync and re-sync periodically while the tab is visible.
 * Returns a cleanup function suitable for returning from `onMount`.
 */
export function startPeriodicSync(options: {
	sync: () => Promise<void>;
	isBusy?: () => boolean;
	intervalMs?: number;
}): () => void {
	const { sync, isBusy = () => false, intervalMs = 15000 } = options;

	void sync();

	const syncTimer = setInterval(() => {
		if ((typeof document === 'undefined' || !document.hidden) && !isBusy()) {
			void sync();
		}
	}, intervalMs);

	return () => clearInterval(syncTimer);
}
