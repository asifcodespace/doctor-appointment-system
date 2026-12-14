import type {
	DoctorDirectoryStats,
	DoctorProfile,
	DoctorSpecialtyFilter
} from '#lib/types/doctor';

export const DOCTOR_WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

export const DOCTOR_SPECIALTY_TABS: readonly DoctorSpecialtyFilter[] = [
	'All',
	'Cardiology',
	'General',
	'Dermatology',
	'Pediatrics',
	'Orthopedics'
];

export const MOCK_DOCTOR_STATS: DoctorDirectoryStats = {
	totalDoctors: 12,
	specialtiesCount: 6,
	onDutyToday: 8,
	appointmentsToday: 24,
	onLeave: 2
};

export const MOCK_DOCTORS: DoctorProfile[] = [
	{
		id: 'doc-1',
		initials: 'KH',
		name: 'Dr. Karim Hasan',
		specialty: 'Cardiology',
		specialtyCategory: 'Cardiology',
		avatarColor: '#14B8A6',
		status: 'On duty',
		workingDays: [true, true, true, true, true, false, false],
		appointmentsToday: 8,
		nextFreeSlot: 'Tue 17 Nov · 11:15'
	},
	{
		id: 'doc-2',
		initials: 'NJ',
		name: 'Dr. Nusrat Jahan',
		specialty: 'General medicine',
		specialtyCategory: 'General',
		avatarColor: '#F59E0B',
		status: 'On duty',
		workingDays: [true, true, true, true, true, true, false],
		appointmentsToday: 6,
		nextFreeSlot: 'Today · 16:45'
	},
	{
		id: 'doc-3',
		initials: 'FS',
		name: 'Dr. Farhana Sultana',
		specialty: 'Dermatology',
		specialtyCategory: 'Dermatology',
		avatarColor: '#F472B6',
		status: 'On duty',
		workingDays: [false, true, true, true, true, true, false],
		appointmentsToday: 5,
		nextFreeSlot: 'Wed 18 Nov · 09:45'
	},
	{
		id: 'doc-4',
		initials: 'IC',
		name: 'Dr. Imran Chowdhury',
		specialty: 'Pediatrics',
		specialtyCategory: 'Pediatrics',
		avatarColor: '#A78BFA',
		status: 'Off today',
		workingDays: [true, false, true, false, true, true, false],
		appointmentsToday: 0,
		nextFreeSlot: 'Wed 18 Nov · 10:30'
	},
	{
		id: 'doc-5',
		initials: 'SB',
		name: 'Dr. Shirin Begum',
		specialty: 'Orthopedics',
		specialtyCategory: 'Orthopedics',
		avatarColor: '#38BDF8',
		status: 'On leave',
		workingDays: [true, true, true, true, false, false, false],
		appointmentsToday: 0,
		nextFreeSlot: 'Mon 23 Nov · 09:00'
	},
	{
		id: 'doc-6',
		initials: 'AM',
		name: 'Dr. Anwar Mia',
		specialty: 'General medicine',
		specialtyCategory: 'General',
		avatarColor: '#6D5EF5',
		status: 'On duty',
		workingDays: [true, true, true, false, true, true, true],
		appointmentsToday: 5,
		nextFreeSlot: 'Today · 15:30'
	}
];
