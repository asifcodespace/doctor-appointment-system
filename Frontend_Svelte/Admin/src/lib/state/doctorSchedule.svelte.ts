import type { Appointment, AppointmentStatus } from '#lib/types/appointment';
import type { BookingPayload } from '#lib/types/booking';
import type {
	DaySummaryStats,
	DoctorScheduleProfile,
	TimeOffEntry,
	TimelineSlot,
	WeekDaySchedule,
	WorkingHoursConfig
} from '#lib/types/doctorSchedule';
import {
	buildWeekSchedule,
	DEFAULT_DOCTOR_PROFILE,
	DEFAULT_TIME_OFF,
	DEFAULT_WEEK_SCHEDULE,
	DEFAULT_WORKING_HOURS
} from '#lib/mocks/doctorSchedule';

export function createDoctorScheduleState() {
	let doctor = $state<DoctorScheduleProfile>(DEFAULT_DOCTOR_PROFILE);
	let weekOffset = $state(0);
	let weekLabel = $state('Week of 16 November');
	let weekDays = $state<WeekDaySchedule[]>(DEFAULT_WEEK_SCHEDULE);
	let selectedDayId = $state<string>(DEFAULT_WEEK_SCHEDULE[0].id);
	let workingHours = $state<WorkingHoursConfig>(DEFAULT_WORKING_HOURS);
	let timeOff = $state<TimeOffEntry[]>(DEFAULT_TIME_OFF);

	let isLoading = $state(false);
	let errorMessage = $state<string | null>(null);

	let selectedAppointment = $state<Appointment | null>(null);
	let bookModalOpen = $state(false);
	let bookSlotTime = $state<string | null>(null);
	let availabilityModalOpen = $state(false);
	let timeOffModalOpen = $state(false);
	let editingTimeOff = $state<TimeOffEntry | null>(null);
	let deletingTimeOff = $state<TimeOffEntry | null>(null);

	let selectedDay = $derived(
		weekDays.find((d) => d.id === selectedDayId) ?? weekDays[0]
	);

	let daySummary = $derived.by<DaySummaryStats>(() => {
		const slots = selectedDay?.slots ?? [];
		let booked = 0;
		let freeSlots = 0;
		let checkedIn = 0;
		let pendingApproval = 0;

		for (const slot of slots) {
			if (slot.type === 'booked' && slot.appointment) {
				booked += 1;
				if (slot.appointment.status === 'Checked in') checkedIn += 1;
				if (slot.appointment.status === 'Pending') pendingApproval += 1;
			} else if (slot.type === 'free') {
				freeSlots += 1;
			}
		}

		return { booked, freeSlots, checkedIn, pendingApproval };
	});

	function selectDay(dayId: string) {
		selectedDayId = dayId;
	}

	function setWeek(nextOffset: number) {
		const prevIndex = weekDays.findIndex((d) => d.id === selectedDayId);
		const safeIndex = prevIndex >= 0 ? prevIndex : 0;
		weekOffset = nextOffset;
		const generated = buildWeekSchedule(nextOffset);
		weekLabel = generated.weekLabel;
		weekDays = generated.days;
		selectedDayId = generated.days[safeIndex]?.id ?? generated.days[0].id;
	}

	function prevWeek() {
		setWeek(weekOffset - 1);
	}

	function nextWeek() {
		setWeek(weekOffset + 1);
	}

	function goToCurrentWeek() {
		if (weekOffset !== 0) {
			setWeek(0);
		}
	}

	function openAppointmentDetails(slot: TimelineSlot) {
		if (slot.type === 'booked' && slot.appointment) {
			selectedAppointment = slot.appointment;
		}
	}

	function closeAppointmentDetails() {
		selectedAppointment = null;
	}

	function handleStatusChange(id: string, status: AppointmentStatus) {
		weekDays = weekDays.map((day) => ({
			...day,
			slots: day.slots.map((slot) =>
				slot.appointment?.id === id
					? { ...slot, appointment: { ...slot.appointment, status } }
					: slot
			)
		}));
		if (selectedAppointment?.id === id) {
			selectedAppointment = { ...selectedAppointment, status };
		}
	}

	function openBookModal(slotTime?: string) {
		bookSlotTime = slotTime ?? null;
		bookModalOpen = true;
	}

	function closeBookModal() {
		bookModalOpen = false;
		bookSlotTime = null;
	}

	function handleBookingConfirm(payload: BookingPayload) {
		const targetTime = bookSlotTime ?? payload.time;
		const patientName = payload.patient?.name || 'Walk-in Patient';
		const initials = patientName
			.split(' ')
			.map((p) => p[0] ?? '')
			.join('')
			.slice(0, 2)
			.toUpperCase();
		const aptId = `apt-${Date.now()}`;
		const newAppointment: Appointment = {
			id: aptId,
			patient: {
				name: patientName,
				id: `#${aptId.toUpperCase()}`,
				initials,
				avatarBg: '#14B8A6'
			},
			doctor: doctor.name,
			dateTime: `${selectedDay.dayShort} ${selectedDay.dayNumber} · ${targetTime}`,
			type: payload.reason || 'Consultation',
			status: payload.startAs === 'Follow-up' ? 'Confirmed' : payload.startAs
		};

		weekDays = weekDays.map((day) => {
			if (day.id !== selectedDay.id) return day;
			const hasMatchingFree = day.slots.some(
				(s) => s.type === 'free' && s.time === targetTime
			);
			const updatedSlots = hasMatchingFree
				? day.slots.map((s) =>
						s.type === 'free' && s.time === targetTime
							? { ...s, type: 'booked' as const, appointment: newAppointment }
							: s
					)
				: [
						...day.slots,
						{
							id: `slot-${Date.now()}`,
							time: targetTime,
							type: 'booked' as const,
							appointment: newAppointment
						}
					].sort((a, b) => a.time.localeCompare(b.time));

			return {
				...day,
				bookedCount: day.bookedCount + 1,
				slots: updatedSlots
			};
		});

		closeBookModal();
	}

	function retryLoad() {
		errorMessage = null;
		isLoading = true;
		setTimeout(() => {
			isLoading = false;
		}, 350);
	}

	function openAddTimeOff() {
		editingTimeOff = null;
		timeOffModalOpen = true;
	}

	function openEditTimeOff(entry: TimeOffEntry) {
		editingTimeOff = entry;
		timeOffModalOpen = true;
	}

	function closeTimeOffModal() {
		timeOffModalOpen = false;
		editingTimeOff = null;
	}

	function saveTimeOff(entryData: Omit<TimeOffEntry, 'id'>, existingId?: string) {
		if (!entryData.dateLabel.trim() || !entryData.reason.trim()) return;
		if (existingId) {
			timeOff = timeOff.map((item) =>
				item.id === existingId ? { ...item, ...entryData, id: existingId } : item
			);
		} else {
			timeOff = [...timeOff, { ...entryData, id: `to-${Date.now()}` }];
		}
		closeTimeOffModal();
	}

	function requestDeleteTimeOff(entry: TimeOffEntry) {
		deletingTimeOff = entry;
	}

	function cancelDeleteTimeOff() {
		deletingTimeOff = null;
	}

	function confirmDeleteTimeOff() {
		if (!deletingTimeOff) return;
		const targetId = deletingTimeOff.id;
		timeOff = timeOff.filter((item) => item.id !== targetId);
		deletingTimeOff = null;
	}

	return {
		get doctor() {
			return doctor;
		},
		get weekLabel() {
			return weekLabel;
		},
		get isCurrentWeek() {
			return weekOffset === 0;
		},
		get weekDays() {
			return weekDays;
		},
		get selectedDayId() {
			return selectedDayId;
		},
		get selectedDay() {
			return selectedDay;
		},
		get daySummary() {
			return daySummary;
		},
		get workingHours() {
			return workingHours;
		},
		set workingHours(value: WorkingHoursConfig) {
			workingHours = value;
		},
		get timeOff() {
			return timeOff;
		},
		get isLoading() {
			return isLoading;
		},
		get errorMessage() {
			return errorMessage;
		},
		get selectedAppointment() {
			return selectedAppointment;
		},
		get bookModalOpen() {
			return bookModalOpen;
		},
		get availabilityModalOpen() {
			return availabilityModalOpen;
		},
		set availabilityModalOpen(v: boolean) {
			availabilityModalOpen = v;
		},
		get timeOffModalOpen() {
			return timeOffModalOpen;
		},
		set timeOffModalOpen(v: boolean) {
			timeOffModalOpen = v;
		},
		get editingTimeOff() {
			return editingTimeOff;
		},
		get deletingTimeOff() {
			return deletingTimeOff;
		},
		selectDay,
		prevWeek,
		nextWeek,
		goToCurrentWeek,
		openAppointmentDetails,
		closeAppointmentDetails,
		handleStatusChange,
		openBookModal,
		closeBookModal,
		handleBookingConfirm,
		retryLoad,
		openAddTimeOff,
		openEditTimeOff,
		closeTimeOffModal,
		saveTimeOff,
		requestDeleteTimeOff,
		cancelDeleteTimeOff,
		confirmDeleteTimeOff
	};
}
