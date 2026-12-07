export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const MONTH_NAMES = [
	'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
	'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
] as const;

export interface UpcomingDay {
	dayName: string;
	dayNum: number;
	monthName: string;
	iso: string;
	full: string;
}

/** Build a strip of `count` consecutive days starting from today. */
export function buildUpcomingDays(count: number): UpcomingDay[] {
	const today = new Date();
	const days: UpcomingDay[] = [];
	for (let i = 0; i < count; i++) {
		const d = new Date(today);
		d.setDate(today.getDate() + i);
		const dayName = DAY_NAMES[d.getDay()];
		const dayNum = d.getDate();
		const monthName = MONTH_NAMES[d.getMonth()];
		days.push({
			dayName,
			dayNum,
			monthName,
			iso: d.toISOString().slice(0, 10),
			full: `${dayName} ${dayNum} ${monthName}`
		});
	}
	return days;
}
