import type { DashboardMetricsResponse, StatCardData } from '#lib/types/dashboard';

const SPARKLINE_WIDTH = 96;
const SPARKLINE_HEIGHT = 34;
const SPARKLINE_PAD_Y = 4;

export function buildSparklinePoints(values: number[]): string {
	if (!values.length) {
		return `0,${SPARKLINE_HEIGHT / 2} ${SPARKLINE_WIDTH},${SPARKLINE_HEIGHT / 2}`;
	}

	const series = values.length === 1 ? [values[0], values[0]] : values;
	const min = Math.min(...series);
	const max = Math.max(...series);
	const span = max - min;
	const usableHeight = SPARKLINE_HEIGHT - SPARKLINE_PAD_Y * 2;
	const stepX = SPARKLINE_WIDTH / (series.length - 1);

	return series
		.map((val, idx) => {
			const x = Math.round(idx * stepX * 10) / 10;
			const ratio = span === 0 ? 0.5 : (val - min) / span;
			const y = Math.round((SPARKLINE_HEIGHT - SPARKLINE_PAD_Y - ratio * usableHeight) * 10) / 10;
			return `${x},${y}`;
		})
		.join(' ');
}

function formatAppointmentsDelta(today: number, lastSameDay: number, now = new Date()): string {
	const diff = today - lastSameDay;
	const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now);
	if (diff === 0) return `Same as last ${weekday}`;
	const sign = diff > 0 ? '+' : '';
	return `${sign}${diff} vs last ${weekday}`;
}

function formatNewPatientsDelta(thisWeek: number, lastWeek: number): string {
	const diff = thisWeek - lastWeek;
	if (diff === 0) return 'Same as last week';
	const sign = diff > 0 ? '+' : '';
	return `${sign}${diff} vs last week`;
}

function formatPendingSubtext(todayPending: number, totalPending: number): string {
	if (totalPending <= 0) return 'All requests reviewed';
	if (todayPending > 0) return 'Needs your attention';
	return `${totalPending} pending overall`;
}

function formatCancellationDelta(current: number, previous: number): string {
	if (current === previous) return `Steady at ${previous}%`;
	if (current < previous) return `Down from ${previous}%`;
	return `Up from ${previous}%`;
}

export function buildStatCards(metrics: DashboardMetricsResponse, now = new Date()): StatCardData[] {
	return [
		{
			label: 'Appointments today',
			value: metrics.appointmentsToday,
			changeText: formatAppointmentsDelta(
				metrics.appointmentsToday,
				metrics.appointmentsLastSameDay,
				now
			),
			color: 'var(--color-brand-teal)',
			polylinePoints: buildSparklinePoints(metrics.trends.appointments)
		},
		{
			label: 'New patients',
			value: metrics.newPatientsThisWeek,
			changeText: formatNewPatientsDelta(
				metrics.newPatientsThisWeek,
				metrics.newPatientsLastWeek
			),
			color: 'var(--color-brand-gold)',
			polylinePoints: buildSparklinePoints(metrics.trends.newPatients)
		},
		{
			label: 'Awaiting approval',
			value: metrics.awaitingApprovalToday,
			changeText: formatPendingSubtext(
				metrics.awaitingApprovalToday,
				metrics.awaitingApprovalTotal
			),
			color: 'var(--color-status-amber)',
			polylinePoints: buildSparklinePoints(metrics.trends.pending)
		},
		{
			label: 'Cancellation rate',
			value: `${metrics.cancellationRateCurrent}%`,
			changeText: formatCancellationDelta(
				metrics.cancellationRateCurrent,
				metrics.cancellationRatePrevious
			),
			color: 'var(--color-status-blue)',
			polylinePoints: buildSparklinePoints(metrics.trends.cancellationRate)
		}
	];
}
