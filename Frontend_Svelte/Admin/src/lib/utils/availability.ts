import type { DropdownOption } from '#lib/types/ui';

export const START_TIME_OPTIONS: DropdownOption[] = [
	{ value: '08:00', label: '08:00' },
	{ value: '09:00', label: '09:00' },
	{ value: '10:00', label: '10:00' }
];

export const END_TIME_OPTIONS: DropdownOption[] = [
	{ value: '16:00', label: '16:00' },
	{ value: '17:00', label: '17:00' },
	{ value: '18:00', label: '18:00' }
];

export const LUNCH_FROM_OPTIONS: DropdownOption[] = [
	{ value: '12:00', label: '12:00' },
	{ value: '12:30', label: '12:30' },
	{ value: '13:00', label: '13:00' }
];

export const LUNCH_UNTIL_OPTIONS: DropdownOption[] = [
	{ value: '13:00', label: '13:00' },
	{ value: '13:30', label: '13:30' },
	{ value: '14:00', label: '14:00' }
];

export const VISIT_DURATION_OPTIONS: DropdownOption[] = [
	{ value: '30', label: '30 minutes' },
	{ value: '45', label: '45 minutes' },
	{ value: '60', label: '60 minutes' }
];

export const BOOKING_WINDOW_OPTIONS: DropdownOption[] = [
	{ value: '2', label: '2 weeks ahead' },
	{ value: '4', label: '4 weeks ahead' },
	{ value: '8', label: '8 weeks ahead' }
];

/** Splits a time range like "09:00 – 17:00" or "09:00 - 17:00" into start and end strings. */
export function parseTimeRange(
	range: string,
	fallbackStart: string,
	fallbackEnd: string
): { start: string; end: string } {
	const parts = range.split(/[–-]/).map((part) => part.trim());
	if (parts.length === 2 && parts[0] && parts[1]) {
		return { start: parts[0], end: parts[1] };
	}
	return { start: fallbackStart, end: fallbackEnd };
}

/** Formats start and end times into the canonical "HH:MM – HH:MM" range string. */
export function formatTimeRange(start: string, end: string): string {
	return `${start} – ${end}`;
}
