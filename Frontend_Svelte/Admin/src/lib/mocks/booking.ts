import type { BookingDoctor, BookingStartStatus } from '#lib/types/booking';

export const BOOKING_DOCTORS: BookingDoctor[] = [
	{
		id: 'dr-kh',
		name: 'Dr. Karim Hasan',
		specialty: 'Cardiology',
		initials: 'KH',
		avatarBg: '#2DD4BF',
		nextFree: 'Tue 17 Nov'
	},
	{
		id: 'dr-nj',
		name: 'Dr. Nusrat Jahan',
		specialty: 'General medicine',
		initials: 'NJ',
		avatarBg: '#E6C27A',
		nextFree: 'Tue 17 Nov'
	},
	{
		id: 'dr-fs',
		name: 'Dr. Farhana Sultana',
		specialty: 'Dermatology',
		initials: 'FS',
		avatarBg: '#F472B6',
		nextFree: 'Wed 18 Nov'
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
