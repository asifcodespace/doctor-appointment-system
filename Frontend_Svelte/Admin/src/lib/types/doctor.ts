export type DoctorStatus = 'On duty' | 'Off today' | 'On leave';

export type DoctorSpecialtyFilter =
	| 'All'
	| 'Cardiology'
	| 'General'
	| 'Dermatology'
	| 'Pediatrics'
	| 'Orthopedics';

export interface DoctorProfile {
	id: string;
	initials: string;
	name: string;
	specialty: string;
	specialtyCategory: Exclude<DoctorSpecialtyFilter, 'All'>;
	avatarColor: string;
	status: DoctorStatus;
	workingDays: boolean[];
	appointmentsToday: number;
	nextFreeSlot: string;
}

export interface DoctorDirectoryStats {
	totalDoctors: number;
	specialtiesCount: number;
	onDutyToday: number;
	appointmentsToday: number;
	onLeave: number;
}
