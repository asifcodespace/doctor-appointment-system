import { DEFAULT_DOCTOR } from '#lib/utils/appointment';
import type { Appointment } from '#lib/types/appointment';
import type { UpcomingAppointmentItem } from '#lib/types/dashboard';
import { getAppointmentStatusStyle } from '#lib/utils/status';

export function toUpcomingItems(
	appointments: Appointment[],
	limit = 4
): UpcomingAppointmentItem[] {
	return appointments.slice(0, limit).map((apt) => {
		const timeMatch = apt.dateTime.match(/\d{2}:\d{2}/);
		const time = timeMatch ? timeMatch[0] : apt.dateTime;

		return {
			id: apt.id,
			time,
			patientName: apt.patient.name,
			doctorName: apt.doctor?.trim() || DEFAULT_DOCTOR,
			status: apt.status,
			statusColor: getAppointmentStatusStyle(apt.status).color
		};
	});
}
