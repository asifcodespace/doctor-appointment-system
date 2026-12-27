import {
	createAppointment,
	createPatient,
	fetchPatientById,
	fetchPatients,
	fetchPatientStats,
	fetchServerStatus,
	updatePatient,
	updatePatientStatus
} from '#lib/api';
import { PATIENT_FILTER_TABS } from '#lib/mocks/patients';
import type { BookingPayload } from '#lib/types/booking';
import type { PatientRecord, PatientStats, PatientStatus } from '#lib/types/patient';
import type { ServerStatusController } from './serverStatus.svelte';

export type PatientFilterTab = (typeof PATIENT_FILTER_TABS)[number];

const EMPTY_PATIENT_STATS: PatientStats = {
	totalPatients: 0,
	newThisMonth: 0,
	newSinceDateText: 'This month',
	followUpsDue: 0,
	inactiveCount: 0
};

export class PatientsController {
	allPatients = $state<PatientRecord[]>([]);
	stats = $state<PatientStats>({ ...EMPTY_PATIENT_STATS });
	searchQuery = $state('');
	activeTab = $state<PatientFilterTab>('All');
	selectedPatientId = $state<string>('');
	selectedPatientDetail = $state<PatientRecord | null>(null);
	isLoading = $state(false);
	isSaving = $state(false);
	isRecordScreenOpen = $state(false);
	isBookingOpen = $state(false);
	bookingPatient = $state<PatientRecord | null>(null);
	isPatientFormOpen = $state(false);
	editPatient = $state<PatientRecord | null>(null);
	apiError = $state<string | null>(null);

	private searchDebounceTimeout: ReturnType<typeof setTimeout> | undefined;
	private serverStatus: ServerStatusController;

	constructor(serverStatus: ServerStatusController) {
		this.serverStatus = serverStatus;
	}

	filteredPatients = $derived(this.allPatients);

	selectedPatient = $derived(
		this.selectedPatientDetail && this.selectedPatientDetail.id === this.selectedPatientId
			? this.selectedPatientDetail
			: (this.allPatients.find((p) => p.id === this.selectedPatientId) ?? this.allPatients[0])
	);

	loadData = async () => {
		this.isLoading = true;
		try {
			const [patientsResult, statsResult, srv] = await Promise.all([
				fetchPatients({
					search: this.searchQuery,
					status: this.activeTab === 'All' ? undefined : this.activeTab,
					page: 1,
					limit: 100
				}),
				fetchPatientStats(),
				fetchServerStatus()
			]);

			this.allPatients = patientsResult.patients;
			this.stats = statsResult;
			this.serverStatus.markConnected(srv);
			this.apiError = null;

			if (!this.allPatients.some((p) => p.id === this.selectedPatientId)) {
				this.selectedPatientId = this.allPatients[0]?.id ?? '';
				this.selectedPatientDetail = null;
			}

			if (this.isRecordScreenOpen && this.selectedPatientId) {
				void this.loadPatientDetail(this.selectedPatientId);
			}
		} catch (err) {
			this.serverStatus.markDisconnected();
			this.apiError = err instanceof Error ? err.message : 'Failed to reach the server.';
		} finally {
			this.isLoading = false;
		}
	};

	loadPatientDetail = async (id: string) => {
		if (!id) return;
		try {
			const detail = await fetchPatientById(id);
			if (this.selectedPatientId === id) {
				this.selectedPatientDetail = detail;
			}
			this.allPatients = this.allPatients.map((p) =>
				p.id === id ? { ...p, ...detail } : p
			);
			this.apiError = null;
		} catch (err) {
			this.apiError = err instanceof Error ? err.message : 'Failed to load patient record.';
		}
	};

	handleSearchInput = (e: Event) => {
		const target = e.target as HTMLInputElement;
		this.searchQuery = target.value;
		clearTimeout(this.searchDebounceTimeout);
		this.searchDebounceTimeout = setTimeout(() => {
			void this.loadData();
		}, 300);
	};

	handleTabChange = (tab: PatientFilterTab) => {
		this.activeTab = tab;
		void this.loadData();
	};

	selectPatient = (patient: PatientRecord) => {
		this.selectedPatientId = patient.id;
		this.selectedPatientDetail = null;
		void this.loadPatientDetail(patient.id);
	};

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

	savePatientForm = async (data: Partial<PatientRecord>) => {
		if (!data.name?.trim() || this.isSaving) return;
		this.isSaving = true;
		try {
			if (this.editPatient) {
				const targetId = this.editPatient.id;
				const updated = await updatePatient(targetId, {
					name: data.name.trim(),
					age: data.age ?? 0,
					gender: data.gender ?? 'Female',
					bloodGroup: data.bloodGroup ?? 'Not known',
					phone: data.phone ?? '',
					email: data.email ?? '',
					address: data.address ?? '',
					status: data.status ?? this.editPatient.status,
					allergiesAndConditions: data.allergiesAndConditions ?? [],
					doctorNotes: this.editPatient.doctorNotes ?? this.editPatient.notes ?? ''
				});
				this.selectedPatientId = updated.id;
				this.selectedPatientDetail = this.selectedPatientDetail
					? { ...this.selectedPatientDetail, ...updated }
					: updated;
			} else {
				const created = await createPatient({
					name: data.name.trim(),
					age: data.age ?? 0,
					gender: data.gender ?? 'Female',
					bloodGroup: data.bloodGroup ?? 'Not known',
					phone: data.phone ?? '',
					email: data.email ?? '',
					address: data.address ?? '',
					status: data.status ?? 'New',
					allergiesAndConditions: data.allergiesAndConditions ?? [],
					doctorNotes: data.doctorNotes ?? data.notes ?? ''
				});
				this.selectedPatientId = created.id;
				this.selectedPatientDetail = created;
			}
			this.closePatientForm();
			await this.loadData();
		} catch (err) {
			this.apiError = err instanceof Error ? err.message : 'Failed to save patient.';
		} finally {
			this.isSaving = false;
		}
	};

	openFullRecord = (patient: PatientRecord) => {
		this.selectedPatientId = patient.id;
		this.isRecordScreenOpen = true;
		void this.loadPatientDetail(patient.id);
	};

	updatePatientStatus = async (newStatus: PatientStatus) => {
		const targetId = this.selectedPatientId;
		if (!targetId) return;

		this.allPatients = this.allPatients.map((p) =>
			p.id === targetId ? { ...p, status: newStatus } : p
		);
		if (this.selectedPatientDetail?.id === targetId) {
			this.selectedPatientDetail = { ...this.selectedPatientDetail, status: newStatus };
		}

		try {
			const updated = await updatePatientStatus(targetId, newStatus);
			this.allPatients = this.allPatients.map((p) =>
				p.id === targetId ? { ...p, ...updated } : p
			);
			if (this.selectedPatientDetail?.id === targetId) {
				this.selectedPatientDetail = { ...this.selectedPatientDetail, ...updated };
			}
			this.stats = await fetchPatientStats();
			this.apiError = null;
		} catch (err) {
			this.apiError = err instanceof Error ? err.message : 'Failed to update patient status.';
			await this.loadData();
		}
	};

	openBooking = (patient: PatientRecord) => {
		this.bookingPatient = patient;
		this.isBookingOpen = true;
	};

	closeBooking = () => {
		this.isBookingOpen = false;
		this.bookingPatient = null;
	};

	confirmBooking = async (payload: BookingPayload) => {
		const patient = payload.patient ?? this.selectedPatient;
		if (!patient) {
			this.closeBooking();
			return;
		}

		const status = payload.startAs === 'Follow-up' ? 'Pending' : payload.startAs;
		const reason =
			payload.reason.trim() ||
			(payload.startAs === 'Follow-up' ? 'Follow-up consultation' : 'General consultation');
		const message = `Scheduled for ${payload.date} at ${payload.time} with ${payload.doctor.name}`;

		try {
			await createAppointment({
				patientId: patient.id,
				name: patient.name,
				phone: patient.phone?.trim() || 'Not provided',
				reason,
				message,
				status
			});
			this.closeBooking();
			await this.loadData();
			await this.loadPatientDetail(patient.id);
		} catch (err) {
			this.apiError = err instanceof Error ? err.message : 'Failed to book appointment.';
		}
	};
}
