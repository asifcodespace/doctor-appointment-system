export interface BookingDoctor {
	id: string;
	name: string;
	specialty: string;
	initials: string;
	avatarBg: string;
	nextFree: string;
}

export type BookingStartStatus = 'Confirmed' | 'Pending' | 'Follow-up';

import type { PatientRecord } from './patient';

export interface BookingPayload {
	patient: PatientRecord | null;
	doctor: BookingDoctor;
	date: string;
	time: string;
	startAs: BookingStartStatus;
	reason: string;
}
