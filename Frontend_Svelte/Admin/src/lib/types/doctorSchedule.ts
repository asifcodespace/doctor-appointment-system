import type { Appointment } from './appointment';

export type DoctorDutyStatus = 'On duty' | 'Off duty' | 'On leave';

export interface DoctorScheduleProfile {
	id: string;
	name: string;
	initials: string;
	department: string;
	status: DoctorDutyStatus;
}

export type TimelineSlotType = 'booked' | 'free' | 'break';

export interface TimelineSlot {
	id: string;
	time: string;
	type: TimelineSlotType;
	label?: string;
	appointment?: Appointment;
}

export interface WeekDaySchedule {
	id: string;
	dayShort: string;
	dayNumber: string;
	fullDateLabel: string;
	workingHours: string;
	bookedCount: number;
	isOff: boolean;
	slots: TimelineSlot[];
}

export interface WorkingDayToggle {
	label: string;
	active: boolean;
}

export interface WorkingHoursConfig {
	days: WorkingDayToggle[];
	hoursRange: string;
	lunchRange: string;
	slotDurationMinutes: number;
	bookingWindowWeeks?: number;
	acceptOnlineBookings?: boolean;
}

export interface TimeOffEntry {
	id: string;
	dateLabel: string;
	reason: string;
	type?: string;
	fromDate?: string;
	untilDate?: string;
	fullDays?: boolean;
	fromTime?: string;
	untilTime?: string;
	note?: string;
	blockBookings?: boolean;
}

export interface DaySummaryStats {
	booked: number;
	freeSlots: number;
	checkedIn: number;
	pendingApproval: number;
}
