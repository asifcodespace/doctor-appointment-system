import type { BookingDoctor, BookingStartStatus } from '#lib/types/booking';

export const BOOKING_DOCTORS: BookingDoctor[] = [
	{
		id: 'dr-nt',
		name: 'Dr Nafis Tarafder',
		specialty: 'General Practitioner',
		initials: 'NT',
		avatarBg: '#2DD4BF',
		nextFree: 'Today'
	}
];

export const APPOINTMENT_TIME_SLOTS = [
	'09:00',
	'09:45',
	'10:30',
	'11:15',
	'14:00',
	'14:45',
	'15:30',
	'16:15'
] as const;

export const BOOKING_START_STATUSES: BookingStartStatus[] = ['Confirmed', 'Pending', 'Follow-up'];

export const CANCEL_REASONS = [
	'Patient requested',
	'Doctor unavailable',
	'Duplicate booking',
	'Other'
] as const;
