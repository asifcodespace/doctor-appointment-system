export function formatDashboardDate(now = new Date()): string {
	const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
	const day = now.getDate();
	const month = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(now);
	return `${weekday}, ${day} ${month}`.toUpperCase();
}

export function getTimeGreeting(now = new Date(), name = 'Admin'): string {
	const hour = now.getHours();
	if (hour < 12) return `Good morning, ${name}`;
	if (hour < 17) return `Good afternoon, ${name}`;
	return `Good evening, ${name}`;
}

export function formatHeaderSubline(totalToday: number, pendingCount: number): string {
	const apptLabel = totalToday === 1 ? 'appointment' : 'appointments';
	if (pendingCount <= 0) {
		return `${totalToday} ${apptLabel} today, all caught up on approvals.`;
	}
	return `${totalToday} ${apptLabel} today, ${pendingCount} waiting for your approval.`;
}

export function buildLiveGreeting(totalToday: number, pendingCount: number, now = new Date()) {
	return {
		dateStr: formatDashboardDate(now),
		headline: getTimeGreeting(now),
		subline: formatHeaderSubline(totalToday, pendingCount)
	};
}
