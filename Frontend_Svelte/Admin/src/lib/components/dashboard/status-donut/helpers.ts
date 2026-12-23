import type { AppointmentStats } from '#lib/types/appointment';
import type { StatusSegment } from '#lib/types/dashboard';
import { getAppointmentStatusStyle } from '#lib/utils/status';

export const DONUT_RADIUS = 54;
export const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;
const SEGMENT_GAP = 6;

export interface ComputedDonutArc extends StatusSegment {
	dashArray: string;
	dashOffset: number;
}

export function buildStatusSegments(stats: AppointmentStats): StatusSegment[] {
	const segments: StatusSegment[] = [
		{
			label: 'Confirmed',
			count: stats.confirmed,
			color: getAppointmentStatusStyle('Confirmed').color
		},
		{
			label: 'Pending',
			count: stats.pending,
			color: getAppointmentStatusStyle('Pending').color
		},
		{
			label: 'Cancelled',
			count: stats.cancelled,
			color: getAppointmentStatusStyle('Cancelled').color
		}
	];

	if ((stats.checkedIn ?? 0) > 0) {
		segments.push({
			label: 'Checked in',
			count: stats.checkedIn ?? 0,
			color: getAppointmentStatusStyle('Checked in').color
		});
	}

	if ((stats.completed ?? 0) > 0) {
		segments.push({
			label: 'Completed',
			count: stats.completed ?? 0,
			color: getAppointmentStatusStyle('Completed').color
		});
	}

	return segments;
}

export function computeDonutArcs(segments: StatusSegment[]): ComputedDonutArc[] {
	const activeSegments = segments.filter((seg) => seg.count > 0);
	const total = activeSegments.reduce((sum, seg) => sum + seg.count, 0);

	if (total <= 0) return [];

	const gap = activeSegments.length > 1 ? SEGMENT_GAP : 0;
	let consumed = 0;

	return activeSegments.map((seg) => {
		const rawLength = (seg.count / total) * DONUT_CIRCUMFERENCE;
		const visibleLength = Math.max(2, rawLength - gap);
		const dashOffset = -consumed;
		consumed += rawLength;

		return {
			...seg,
			dashArray: `${visibleLength.toFixed(2)} ${DONUT_CIRCUMFERENCE.toFixed(2)}`,
			dashOffset
		};
	});
}
