import type { DoctorOnDuty } from '#lib/types/dashboard';

export function formatCapacityLabel(doc: DoctorOnDuty): string {
	if (typeof doc.bookedCount === 'number' && typeof doc.dailyCapacity === 'number') {
		return `${doc.specialty} · ${doc.bookedCount}/${doc.dailyCapacity} booked`;
	}
	return `${doc.specialty} · ${doc.bookedPercentage}% booked`;
}

export function clampPercentage(value: number): number {
	return Math.max(0, Math.min(100, Math.round(value)));
}
