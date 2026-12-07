import {
	INITIAL_PATIENTS,
	INITIAL_PATIENT_STATS,
	PATIENT_FILTER_TABS
} from '#lib/mocks/patients';
import type { BookingPayload } from '#lib/types/booking';
import type { PatientRecord, PatientStats, PatientStatus } from '#lib/types/patient';
import { createNewPatientRecord } from '#lib/utils/patient';

export type PatientFilterTab = (typeof PATIENT_FILTER_TABS)[number];

export class PatientsController {
	allPatients = $state<PatientRecord[]>(INITIAL_PATIENTS);
	stats = $state<PatientStats>({ ...INITIAL_PATIENT_STATS });
	searchQuery = $state('');
	activeTab = $state<PatientFilterTab>('All');
	selectedPatientId = $state<string>(INITIAL_PATIENTS[0]?.id ?? '');
	isRecordScreenOpen = $state(false);
	isBookingOpen = $state(false);
	bookingPatient = $state<PatientRecord | null>(null);
	isPatientFormOpen = $state(false);
	editPatient = $state<PatientRecord | null>(null);

	filteredPatients = $derived(
		this.allPatients.filter((p) => {
			if (this.activeTab === 'Follow-up' && p.status !== 'Follow-up') return false;
			if (this.activeTab === 'New' && p.status !== 'New') return false;

			if (this.searchQuery.trim()) {
				const q = this.searchQuery.toLowerCase().trim();
				return (
					p.name.toLowerCase().includes(q) ||
					p.id.toLowerCase().includes(q) ||
					p.notes.toLowerCase().includes(q)
				);
			}

			return true;
		})
	);

	selectedPatient = $derived(
		this.allPatients.find((p) => p.id === this.selectedPatientId) ?? this.allPatients[0]
	);

	openAddPatient = () => {
		this.editPatient = null;
		this.isPatientFormOpen = true;
	};

	openEditPatient = (patient: PatientRecord) => {
		this.editPatient = patient;
		this.isPatientFormOpen = true;
	};

	closePatientForm = () => {
		this.isPatientFormOpen = false;
		this.editPatient = null;
	};

	savePatientForm = (data: Partial<PatientRecord>) => {
		if (this.editPatient) {
			const targetId = this.editPatient.id;
			this.allPatients = this.allPatients.map((p) =>
				p.id === targetId ? { ...p, ...data } : p
			);
		} else {
			const newPatient = createNewPatientRecord(data, this.allPatients.length);
			this.allPatients = [newPatient, ...this.allPatients];
			this.selectedPatientId = newPatient.id;
			this.stats = {
				...this.stats,
				totalPatients: this.stats.totalPatients + 1,
				newThisMonth: this.stats.newThisMonth + 1
			};
		}
		this.closePatientForm();
	};

	openFullRecord = (patient: PatientRecord) => {
		this.selectedPatientId = patient.id;
		this.isRecordScreenOpen = true;
	};

	updatePatientStatus = (newStatus: PatientStatus) => {
		this.allPatients = this.allPatients.map((p) =>
			p.id === this.selectedPatientId ? { ...p, status: newStatus } : p
		);
	};

	openBooking = (patient: PatientRecord) => {
		this.bookingPatient = patient;
		this.isBookingOpen = true;
	};

	closeBooking = () => {
		this.isBookingOpen = false;
		this.bookingPatient = null;
	};

	confirmBooking = (payload: BookingPayload) => {
		// TODO: wire to real API when backend is ready
		console.log('Booking confirmed from patients page:', payload);
		this.closeBooking();
	};
}
