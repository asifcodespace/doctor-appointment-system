import {
	createDoctor,
	deleteDoctor,
	fetchDoctors,
	fetchDoctorStats,
	fetchServerStatus,
	updateDoctor
} from '#lib/api';
import type {
	DoctorDirectoryStats,
	DoctorProfile,
	DoctorSpecialtyFilter
} from '#lib/types/doctor';
import { mapDoctorItemToProfile } from '#lib/utils/doctor';
import type { ServerStatusController } from './serverStatus.svelte';

const EMPTY_DOCTOR_STATS: DoctorDirectoryStats = {
	totalDoctors: 0,
	specialtiesCount: 0,
	onDutyToday: 0,
	appointmentsToday: 0,
	onLeave: 0
};

export function createDoctorsState(serverStatus: ServerStatusController) {
	let doctors = $state<DoctorProfile[]>([]);
	let stats = $state<DoctorDirectoryStats>({ ...EMPTY_DOCTOR_STATS });
	let isLoading = $state(false);
	let isSaving = $state(false);
	let isDeleting = $state(false);
	let apiError = $state<string | null>(null);
	let formError = $state<string | null>(null);
	let deleteError = $state<string | null>(null);
	let searchQuery = $state('');
	let selectedSpecialty = $state<DoctorSpecialtyFilter>('All');
	let formModalOpen = $state(false);
	let editingDoctor = $state<DoctorProfile | null>(null);
	let deletingDoctor = $state<DoctorProfile | null>(null);
	let searchDebounceTimeout: ReturnType<typeof setTimeout> | undefined;

	const filteredDoctors = $derived(doctors);

	async function loadData() {
		isLoading = true;
		try {
			const [doctorItems, doctorStats, srv] = await Promise.all([
				fetchDoctors({
					search: searchQuery,
					specialty: selectedSpecialty === 'All' ? undefined : selectedSpecialty
				}),
				fetchDoctorStats(),
				fetchServerStatus()
			]);
			doctors = doctorItems.map(mapDoctorItemToProfile);
			stats = doctorStats;
			serverStatus.markConnected(srv);
			apiError = null;
		} catch (err) {
			serverStatus.markDisconnected();
			apiError = err instanceof Error ? err.message : 'Failed to reach the server.';
		} finally {
			isLoading = false;
		}
	}

	function handleSearchInput(e: Event) {
		const target = e.target as HTMLInputElement;
		searchQuery = target.value;
		clearTimeout(searchDebounceTimeout);
		searchDebounceTimeout = setTimeout(() => {
			void loadData();
		}, 300);
	}

	function handleSpecialtyChange(tab: DoctorSpecialtyFilter) {
		selectedSpecialty = tab;
		void loadData();
	}

	function openAddModal() {
		editingDoctor = null;
		formError = null;
		formModalOpen = true;
	}

	function openEditModal(doctor: DoctorProfile) {
		editingDoctor = doctor;
		formError = null;
		formModalOpen = true;
	}

	function closeFormModal() {
		formModalOpen = false;
		editingDoctor = null;
		formError = null;
	}

	function requestDeleteDoctor(doctor: DoctorProfile) {
		closeFormModal();
		deleteError = null;
		deletingDoctor = doctor;
	}

	function cancelDeleteDoctor() {
		if (isDeleting) return;
		deletingDoctor = null;
		deleteError = null;
	}

	async function confirmDeleteDoctor() {
		if (!deletingDoctor || isDeleting) return;
		isDeleting = true;
		deleteError = null;
		try {
			await deleteDoctor(deletingDoctor.id);
			deletingDoctor = null;
			await loadData();
		} catch (err) {
			deleteError = err instanceof Error ? err.message : 'Failed to remove doctor.';
		} finally {
			isDeleting = false;
		}
	}

	async function saveDoctor(payload: Omit<DoctorProfile, 'id' | 'initials'> & { id?: string }) {
		if (!payload.name.trim() || isSaving) return;
		isSaving = true;
		formError = null;
		try {
			const body = {
				name: payload.name.trim(),
				specialty: payload.specialty,
				status: payload.status,
				barColor: payload.avatarColor,
				qualifications: payload.qualifications,
				roomNumber: payload.roomNumber,
				phone: payload.phone,
				email: payload.email,
				photoUrl: payload.photoUrl,
				workingDays: payload.workingDays,
				startsAt: payload.startsAt ?? '09:00',
				endsAt: payload.endsAt ?? '17:00',
				timePerVisit: payload.timePerVisit ?? '45 minutes',
				sendInvite: payload.sendInvite ?? false
			};

			if (payload.id) {
				await updateDoctor(payload.id, body);
			} else {
				await createDoctor(body);
			}

			closeFormModal();
			await loadData();
		} catch (err) {
			formError = err instanceof Error ? err.message : 'Failed to save doctor.';
		} finally {
			isSaving = false;
		}
	}

	return {
		get doctors() {
			return doctors;
		},
		get filteredDoctors() {
			return filteredDoctors;
		},
		get stats() {
			return stats;
		},
		get isLoading() {
			return isLoading;
		},
		get isSaving() {
			return isSaving;
		},
		get isDeleting() {
			return isDeleting;
		},
		get apiError() {
			return apiError;
		},
		get formError() {
			return formError;
		},
		get deleteError() {
			return deleteError;
		},
		get searchQuery() {
			return searchQuery;
		},
		set searchQuery(value: string) {
			searchQuery = value;
		},
		get selectedSpecialty() {
			return selectedSpecialty;
		},
		set selectedSpecialty(value: DoctorSpecialtyFilter) {
			selectedSpecialty = value;
		},
		get formModalOpen() {
			return formModalOpen;
		},
		get editingDoctor() {
			return editingDoctor;
		},
		get deletingDoctor() {
			return deletingDoctor;
		},
		loadData,
		handleSearchInput,
		handleSpecialtyChange,
		openAddModal,
		openEditModal,
		closeFormModal,
		requestDeleteDoctor,
		cancelDeleteDoctor,
		confirmDeleteDoctor,
		saveDoctor
	};
}
