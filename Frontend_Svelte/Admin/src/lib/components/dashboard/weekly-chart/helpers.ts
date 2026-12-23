import type { WeeklyBar } from '#lib/types/dashboard';

export const WEEKLY_CHART_LAYOUT = {
	width: 560,
	height: 226,
	baseY: 190,
	maxBarHeight: 150,
	barWidth: 44,
	barRadius: 10,
	xPositions: [34, 110, 186, 262, 338, 414, 490]
} as const;

export interface ComputedWeeklyBar extends WeeklyBar {
	x: number;
	y: number;
	height: number;
	textX: number;
	labelY: number;
	isHighlight: boolean;
}

export function computeWeeklyScale(weeklyData: WeeklyBar[]): number {
	const maxVal = weeklyData.reduce((max, item) => Math.max(max, item.count), 0);
	if (maxVal <= 0) return 10;
	return Math.max(10, Math.ceil(maxVal / 5) * 5);
}

export function computeWeeklyBars(weeklyData: WeeklyBar[]): ComputedWeeklyBar[] {
	const maxCount = computeWeeklyScale(weeklyData);
	const hasExplicitHighlight = weeklyData.some((item) => item.isHighlight === true);

	return weeklyData.map((bar, index) => {
		const rawHeight = (bar.count / maxCount) * WEEKLY_CHART_LAYOUT.maxBarHeight;
		const height = bar.count > 0 ? Math.max(6, Math.round(rawHeight)) : 0;
		const x = WEEKLY_CHART_LAYOUT.xPositions[index] ?? 34 + index * 76;
		const y = WEEKLY_CHART_LAYOUT.baseY - height;
		const textX = x + WEEKLY_CHART_LAYOUT.barWidth / 2;
		const labelY = y - 8;
		const isHighlight = hasExplicitHighlight ? Boolean(bar.isHighlight) : index === 0;

		return {
			...bar,
			x,
			y,
			height,
			textX,
			labelY,
			isHighlight
		};
	});
}

export function formatWeekSubtitle(
	range?: { startDate: string; endDate: string },
	fallback = 'Mon – Sun'
): string {
	if (!range?.startDate || !range?.endDate) return fallback;

	const start = parseIsoDate(range.startDate);
	const end = parseIsoDate(range.endDate);
	if (!start || !end) return fallback;

	const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
	return `${fmt.format(start)} – ${fmt.format(end)}`;
}

function parseIsoDate(iso: string): Date | null {
	const parts = iso.split('-').map(Number);
	if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
	const [year, month, day] = parts;
	return new Date(year, month - 1, day);
}
