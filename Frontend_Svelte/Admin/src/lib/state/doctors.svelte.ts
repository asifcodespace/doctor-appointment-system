import { MOCK_DOCTORS, MOCK_DOCTOR_STATS } from '#lib/mocks/doctors';
import type {
	DoctorDirectoryStats,
	DoctorProfile,
	DoctorSpecialtyFilter
} from '#lib/types/doctor';
import { initialsFromName } from '#lib/utils/string';

export function createDoctorsState() {
	let doctors = $state<DoctorProfile[]>(MOCK_DOCTORS);
	let stats = $state<DoctorDirectoryStats>(MOCK_DOCTOR_STATS);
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
					? { ...d, ...payload, initials: initialsFromName(payload.name) }
					: d
			);
		} else {
			const newDoc: DoctorProfile = {
				...payload,
				id: `doc-${Date.now()}`,
				initials: initialsFromName(payload.name)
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
		openAddModal,
		openEditModal,
		closeFormModal,
		saveDoctor
	};
}
