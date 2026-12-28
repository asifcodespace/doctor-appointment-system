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
	const workingDays =
		item.workingDays?.length === 7 ? [...item.workingDays] : [...DEFAULT_WORKING_DAYS];
	const status = item.status || (item.isOnDuty ? 'On duty' : 'Off today');

	return {
		id: item.id,
		initials: doctorInitials(item.name),
		name: item.name,
		specialty: item.specialty,
		specialtyCategory: normalizeSpecialtyCategory(item.specialty),
		avatarColor: item.barColor || '#2DD4BF',
		status,
		workingDays,
		appointmentsToday: item.appointmentsToday,
		nextFreeSlot:
			status !== 'On duty'
				? status
				: hasCapacityLeft
					? `Today · ${item.dailyCapacity - item.appointmentsToday} left`
					: 'Full today',
		qualifications: item.qualifications || undefined,
		roomNumber: item.roomNumber || undefined,
		phone: item.phone || undefined,
		email: item.email || undefined,
		photoUrl: item.photoUrl || undefined,
		startsAt: item.startsAt || '09:00',
		endsAt: item.endsAt || '17:00',
		timePerVisit: item.timePerVisit || '45 minutes',
		sendInvite: item.sendInvite
	};
}
