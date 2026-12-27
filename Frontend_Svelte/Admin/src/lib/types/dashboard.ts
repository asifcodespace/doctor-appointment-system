import type { ServerStatus } from '#lib/api';

export interface StatCardData {
	label: string;
	value: string | number;
	changeText: string;
	color: string;
	polylinePoints: string;
}

export interface WeeklyBar {
	day: string;
	date?: string;
	count: number;
	isHighlight?: boolean;
}

export interface WeeklyAppointmentsResponse {
	startDate: string;
	endDate: string;
	days: WeeklyBar[];
}

export interface DashboardMetricsTrends {
	appointments: number[];
	newPatients: number[];
	pending: number[];
	cancellationRate: number[];
}

export interface DashboardMetricsResponse {
	appointmentsToday: number;
	appointmentsLastSameDay: number;
	newPatientsThisWeek: number;
	newPatientsLastWeek: number;
	awaitingApprovalToday: number;
	awaitingApprovalTotal: number;
	cancellationRateCurrent: number;
	cancellationRatePrevious: number;
	trends: DashboardMetricsTrends;
}

export interface StatusSegment {
	label: 'Confirmed' | 'Pending' | 'Checked in' | 'Cancelled' | 'Completed';
	count: number;
	color: string;
}

export interface UpcomingAppointmentItem {
	id?: string;
	time: string;
	patientName: string;
	doctorName: string;
	status: 'Confirmed' | 'Pending' | 'Checked in' | 'Cancelled' | 'Completed';
	statusColor: string;
}

export interface DoctorOnDuty {
	id?: string;
	name: string;
	specialty: string;
	dailyCapacity?: number;
	bookedCount?: number;
	bookedPercentage: number;
	barColor: string;
}

export interface DashboardData {
	greeting: {
		dateStr: string;
		headline: string;
		subline: string;
	};
	metrics: StatCardData[];
	weeklyAppointments: WeeklyBar[];
	weeklyRange?: {
		startDate: string;
		endDate: string;
	};
	statusSummary: {
		totalToday: number;
		segments: StatusSegment[];
	};
	upcomingAppointments: UpcomingAppointmentItem[];
	doctorsOnDuty: DoctorOnDuty[];
	serverStatus: ServerStatus;
}

