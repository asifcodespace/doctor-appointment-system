import type { PatientRecord } from '../types/patient';

const PATIENT_AVATAR_COLORS = [
	'#34D399',
	'#60A5FA',
	'#F472B6',
	'#A78BFA',
	'#FBBF24',
	'#FB923C'
];

/** Build a new PatientRecord with sensible defaults when adding a patient. */
export function createNewPatientRecord(
	data: Partial<PatientRecord>,
	existingCount: number
): PatientRecord {
	const id = `PT-${3100 + existingCount}`;

	return {
		id,
		name: data.name ?? 'New Patient',
		initials: data.initials ?? 'NP',
		avatarBg: PATIENT_AVATAR_COLORS[existingCount % PATIENT_AVATAR_COLORS.length],
		age: data.age ?? 0,
		gender: data.gender ?? 'Female',
		bloodGroup: data.bloodGroup ?? 'Not known',
		phone: data.phone ?? '',
		email: data.email ?? '',
		address: data.address ?? '',
		totalVisits: 0,
		lastVisit: 'Not visited',
		nextAppointmentText: 'Not booked',
		status: data.status ?? 'New',
		patientSince: new Date().getFullYear().toString(),
		notes: '',
		allergiesAndConditions: data.allergiesAndConditions ?? []
	};
}
