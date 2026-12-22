import type { Appointment } from '#lib/types/appointment';
import type {
	DoctorScheduleProfile,
	TimeOffEntry,
	WeekDaySchedule,
	WorkingHoursConfig
} from '#lib/types/doctorSchedule';

export const DEFAULT_DOCTOR_PROFILE: DoctorScheduleProfile = {
	id: 'doc-kh',
	name: 'Dr Nafis Tarafder',
	initials: 'NT',
	department: 'General Practitioner',
	status: 'On duty'
};

export const DEFAULT_WORKING_HOURS: WorkingHoursConfig = {
	days: [
		{ label: 'M', active: true },
		{ label: 'T', active: true },
		{ label: 'W', active: true },
		{ label: 'T', active: true },
		{ label: 'F', active: true },
		{ label: 'S', active: false },
		{ label: 'S', active: false }
	],
	hoursRange: '09:00 – 17:00',
	lunchRange: '12:00 – 14:00',
	slotDurationMinutes: 45
};

export const DEFAULT_TIME_OFF: TimeOffEntry[] = [
	{
		id: 'to-1',
		dateLabel: 'Sat 28 Nov',
		reason: 'Conference',
		type: 'Conference',
		fromDate: 'Sat 28 Nov',
		untilDate: '',
		fullDays: true,
		fromTime: '09:00',
		untilTime: '17:00',
		note: '',
		blockBookings: true
	},
	{
		id: 'to-2',
		dateLabel: '24 – 26 Dec',
		reason: 'Leave',
		type: 'Leave',
		fromDate: '24 Dec',
		untilDate: '26 Dec',
		fullDays: true,
		fromTime: '09:00',
		untilTime: '17:00',
		note: '',
		blockBookings: true
	}
];

function makeAppointment(
	id: string,
	name: string,
	_phone: string,
	time: string,
	date: string,
	reason: string,
	status: Appointment['status']
): Appointment {
	const initials = name
		.split(' ')
		.map((part) => part[0] ?? '')
		.join('')
		.slice(0, 2)
		.toUpperCase();
	return {
		id,
		patient: {
			name,
			id: `#${id.toUpperCase()}`,
			initials,
			avatarBg: '#14B8A6'
		},
		doctor: 'Dr Nafis Tarafder',
		dateTime: `${date} · ${time}`,
		type: reason,
		status
	};
}

export const DEFAULT_WEEK_SCHEDULE: WeekDaySchedule[] = [
	{
		id: '2026-11-16',
		dayShort: 'Mon',
		dayNumber: '16',
		fullDateLabel: 'Monday, 16 November',
		workingHours: '09:00 – 17:00',
		bookedCount: 8,
		isOff: false,
		slots: [
			{
				id: 'mon-0900',
				time: '09:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-101',
					'Amina Rahman',
					'+880 1711-223344',
					'09:00',
					'2026-11-16',
					'General checkup',
					'Confirmed'
				)
			},
			{ id: 'mon-0945', time: '09:45', type: 'free' },
			{
				id: 'mon-1030',
				time: '10:30',
				type: 'booked',
				appointment: makeAppointment(
					'apt-102',
					'Sadia Akter',
					'+880 1712-334455',
					'10:30',
					'2026-11-16',
					'Blood pressure review',
					'Confirmed'
				)
			},
			{
				id: 'mon-1115',
				time: '11:15',
				type: 'booked',
				appointment: makeAppointment(
					'apt-103',
					'Mahin Hossain',
					'+880 1713-445566',
					'11:15',
					'2026-11-16',
					'Chest pain consult',
					'Checked in'
				)
			},
			{ id: 'mon-1200', time: '12:00', type: 'break', label: 'Lunch break' },
			{
				id: 'mon-1400',
				time: '14:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-104',
					'Tanvir Islam',
					'+880 1714-556677',
					'14:00',
					'2026-11-16',
					'Follow-up',
					'Pending'
				)
			},
			{ id: 'mon-1445', time: '14:45', type: 'free' },
			{
				id: 'mon-1530',
				time: '15:30',
				type: 'booked',
				appointment: makeAppointment(
					'apt-105',
					'Rafi Khan',
					'+880 1715-667788',
					'15:30',
					'2026-11-16',
					'ECG test',
					'Confirmed'
				)
			},
			{ id: 'mon-1615', time: '16:15', type: 'free' }
		]
	},
	{
		id: '2026-11-17',
		dayShort: 'Tue',
		dayNumber: '17',
		fullDateLabel: 'Tuesday, 17 November',
		workingHours: '09:00 – 17:00',
		bookedCount: 6,
		isOff: false,
		slots: [
			{
				id: 'tue-0900',
				time: '09:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-201',
					'Nusrat Jahan',
					'+880 1811-112233',
					'09:00',
					'2026-11-17',
					'Echocardiogram review',
					'Confirmed'
				)
			},
			{
				id: 'tue-0945',
				time: '09:45',
				type: 'booked',
				appointment: makeAppointment(
					'apt-202',
					'Farhan Ahmed',
					'+880 1812-223344',
					'09:45',
					'2026-11-17',
					'Arrhythmia follow-up',
					'Checked in'
				)
			},
			{ id: 'tue-1030', time: '10:30', type: 'free' },
			{ id: 'tue-1200', time: '12:00', type: 'break', label: 'Lunch break' },
			{
				id: 'tue-1400',
				time: '14:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-203',
					'Zarin Tasnim',
					'+880 1813-334455',
					'14:00',
					'2026-11-17',
					'Routine cardiac check',
					'Pending'
				)
			},
			{ id: 'tue-1445', time: '14:45', type: 'free' }
		]
	},
	{
		id: '2026-11-18',
		dayShort: 'Wed',
		dayNumber: '18',
		fullDateLabel: 'Wednesday, 18 November',
		workingHours: '09:00 – 17:00',
		bookedCount: 7,
		isOff: false,
		slots: [
			{
				id: 'wed-0900',
				time: '09:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-301',
					'Imran Siddiqui',
					'+880 1911-445566',
					'09:00',
					'2026-11-18',
					'Hypertension consult',
					'Confirmed'
				)
			},
			{ id: 'wed-0945', time: '09:45', type: 'free' },
			{ id: 'wed-1200', time: '12:00', type: 'break', label: 'Lunch break' },
			{
				id: 'wed-1400',
				time: '14:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-302',
					'Mehedi Hasan',
					'+880 1912-556677',
					'14:00',
					'2026-11-18',
					'Stress test',
					'Confirmed'
				)
			}
		]
	},
	{
		id: '2026-11-19',
		dayShort: 'Thu',
		dayNumber: '19',
		fullDateLabel: 'Thursday, 19 November',
		workingHours: '09:00 – 17:00',
		bookedCount: 5,
		isOff: false,
		slots: [
			{
				id: 'thu-1030',
				time: '10:30',
				type: 'booked',
				appointment: makeAppointment(
					'apt-401',
					'Lamia Chowdhury',
					'+880 1611-667788',
					'10:30',
					'2026-11-19',
					'Post-op follow-up',
					'Confirmed'
				)
			},
			{ id: 'thu-1200', time: '12:00', type: 'break', label: 'Lunch break' },
			{ id: 'thu-1445', time: '14:45', type: 'free' }
		]
	},
	{
		id: '2026-11-20',
		dayShort: 'Fri',
		dayNumber: '20',
		fullDateLabel: 'Friday, 20 November',
		workingHours: '09:00 – 17:00',
		bookedCount: 4,
		isOff: false,
		slots: [
			{
				id: 'fri-0900',
				time: '09:00',
				type: 'booked',
				appointment: makeAppointment(
					'apt-501',
					'Tariqul Islam',
					'+880 1511-778899',
					'09:00',
					'2026-11-20',
					'Lipid profile review',
					'Pending'
				)
			},
			{ id: 'fri-1200', time: '12:00', type: 'break', label: 'Lunch break' },
			{ id: 'fri-1530', time: '15:30', type: 'free' }
		]
	},
	{
		id: '2026-11-21',
		dayShort: 'Sat',
		dayNumber: '21',
		fullDateLabel: 'Saturday, 21 November',
		workingHours: 'Day off',
		bookedCount: 0,
		isOff: true,
		slots: []
	},
	{
		id: '2026-11-22',
		dayShort: 'Sun',
		dayNumber: '22',
		fullDateLabel: 'Sunday, 22 November',
		workingHours: 'Day off',
		bookedCount: 0,
		isOff: true,
		slots: []
	}
];

const MONTH_NAMES = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

const WEEKDAY_NAMES = [
	'Sunday',
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday'
];

/**
 * Builds a 7-day schedule and week label for a given week offset relative to
 * the base week (Monday, 16 November 2026).
 */
export function buildWeekSchedule(weekOffset: number): {
	weekLabel: string;
	days: WeekDaySchedule[];
} {
	if (weekOffset === 0) {
		return {
			weekLabel: 'Week of 16 November',
			days: DEFAULT_WEEK_SCHEDULE
		};
	}

	const baseMonday = new Date(2026, 10, 16); // 16 November 2026
	baseMonday.setDate(baseMonday.getDate() + weekOffset * 7);

	const weekLabel = `Week of ${baseMonday.getDate()} ${MONTH_NAMES[baseMonday.getMonth()]}`;

	const days: WeekDaySchedule[] = DEFAULT_WEEK_SCHEDULE.map((template, index) => {
		const date = new Date(baseMonday);
		date.setDate(baseMonday.getDate() + index);

		const dayNumber = String(date.getDate());
		const monthName = MONTH_NAMES[date.getMonth()];
		const fullDayName = WEEKDAY_NAMES[date.getDay()];
		const fullDateLabel = `${fullDayName}, ${dayNumber} ${monthName}`;

		// Shift booked/free status slightly for non-off days so adjacent weeks feel distinct
		const slots = template.slots.map((slot, slotIdx) => {
			if (slot.type !== 'booked' && slot.type !== 'free') return slot;
			const shouldSwap = Math.abs(weekOffset) % 2 === 1 && (slotIdx + Math.abs(weekOffset)) % 3 === 0;
			if (shouldSwap && slot.type === 'booked' && weekOffset > 0) {
				return {
					id: `${slot.id}-w${weekOffset}`,
					time: slot.time,
					type: 'free' as const
				};
			}
			if (slot.type === 'booked' && slot.appointment) {
				return {
					...slot,
					id: `${slot.id}-w${weekOffset}`,
					appointment: {
						...slot.appointment,
						id: `${slot.appointment.id}-w${weekOffset}`,
						dateTime: `${template.dayShort} ${dayNumber} · ${slot.time}`
					}
				};
			}
			return {
				...slot,
				id: `${slot.id}-w${weekOffset}`
			};
		});

		const bookedCount = template.isOff
			? 0
			: slots.filter((s) => s.type === 'booked').length;

		return {
			...template,
			id: `w${weekOffset}-${template.dayShort.toLowerCase()}-${dayNumber}`,
			dayNumber,
			fullDateLabel,
			bookedCount,
			slots
		};
	});

	return { weekLabel, days };
}
