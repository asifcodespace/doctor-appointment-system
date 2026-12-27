import { fetchDoctors, fetchDoctorStats, fetchServerStatus } from '#lib/api';
import type {
	DoctorDirectoryStats,
	DoctorProfile,
	DoctorSpecialtyFilter
} from '#lib/types/doctor';
import { doctorInitials, mapDoctorItemToProfile } from '#lib/utils/doctor';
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
	let apiError = $state<string | null>(null);
	let searchQuery = $state('');
	let selectedSpecialty = $state<DoctorSpecialtyFilter>('All');
	let formModalOpen = $state(false);
	let editingDoctor = $state<DoctorProfile | null>(null);

	const filteredDoctors = $derived.by(() => {
		const query = searchQuery.trim().toLowerCase();
		return doctors.filter((doc) => {
			const matchesSpecialty =
				selectedSpecialty === 'All' || doc.specialtyCategory === selectedSpecialty;
			const matchesQuery =
				!query ||
				doc.name.toLowerCase().includes(query) ||
				doc.specialty.toLowerCase().includes(query);
			return matchesSpecialty && matchesQuery;
		});
	});

	async function loadData() {
		isLoading = true;
		try {
			const [doctorItems, doctorStats, srv] = await Promise.all([
				fetchDoctors(),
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

	function openAddModal() {
		editingDoctor = null;
		formModalOpen = true;
	}

	function openEditModal(doctor: DoctorProfile) {
		editingDoctor = doctor;
		formModalOpen = true;
	}

	function closeFormModal() {
		formModalOpen = false;
		editingDoctor = null;
	}

	function saveDoctor(payload: Omit<DoctorProfile, 'id' | 'initials'> & { id?: string }) {
		if (payload.id) {
			doctors = doctors.map((d) =>
				d.id === payload.id
					? { ...d, ...payload, initials: doctorInitials(payload.name) }
					: d
			);
		} else {
			const newDoc: DoctorProfile = {
				...payload,
				id: `doc-${Date.now()}`,
				initials: doctorInitials(payload.name)
			};
			doctors = [newDoc, ...doctors];
			stats = { ...stats, totalDoctors: stats.totalDoctors + 1 };
		}
		closeFormModal();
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
		get apiError() {
			return apiError;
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
		loadData,
		openAddModal,
		openEditModal,
		closeFormModal,
		saveDoctor
	};
}
