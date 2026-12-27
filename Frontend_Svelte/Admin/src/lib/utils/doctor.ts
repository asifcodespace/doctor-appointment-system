import type { DoctorListItem } from '#lib/api/doctors';
import type { DoctorProfile, DoctorSpecialtyFilter } from '#lib/types/doctor';
import { initialsFromName } from './string';

const DEFAULT_WORKING_DAYS = [true, true, true, true, true, false, false];

function normalizeSpecialtyCategory(
	specialty: string
): Exclude<DoctorSpecialtyFilter, 'All'> {
	const normalized = specialty.trim().toLowerCase();
	if (normalized.includes('cardio')) return 'Cardiology';
	if (normalized.includes('derma')) return 'Dermatology';
	if (normalized.includes('pediatr')) return 'Pediatrics';
	if (normalized.includes('ortho')) return 'Orthopedics';
	return 'General';
}

export function doctorInitials(name: string): string {
	const cleaned = name.replace(/^\s*dr\.?\s+/i, '').trim();
	return initialsFromName(cleaned || name, 'DR');
}

export function mapDoctorItemToProfile(item: DoctorListItem): DoctorProfile {
	const hasCapacityLeft = item.appointmentsToday < item.dailyCapacity;
	return {
		id: item.id,
		initials: doctorInitials(item.name),
		name: item.name,
		specialty: item.specialty,
		specialtyCategory: normalizeSpecialtyCategory(item.specialty),
		avatarColor: item.barColor || '#2DD4BF',
		status: item.isOnDuty ? 'On duty' : 'Off today',
		workingDays: [...DEFAULT_WORKING_DAYS],
		appointmentsToday: item.appointmentsToday,
		nextFreeSlot: !item.isOnDuty
			? 'Off today'
			: hasCapacityLeft
				? `Today · ${item.dailyCapacity - item.appointmentsToday} left`
				: 'Full today'
	};
}
