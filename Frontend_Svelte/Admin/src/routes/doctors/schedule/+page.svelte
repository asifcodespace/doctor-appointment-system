<script lang="ts">
	import {
		DoctorScheduleHeader,
		WeekDayStrip,
		DayTimeline,
		DaySummaryCard,
		WorkingHoursCard,
		TimeOffCard,
		EditAvailabilityModal,
		AddTimeOffModal,
		DeleteTimeOffModal,
	} from "#lib/components/doctors/schedule";
	import {
		AppointmentDetailsDrawer,
		BookAppointmentModal,
	} from "#lib/components/appointments";
	import { createDoctorScheduleState } from "#lib/state/doctorSchedule.svelte";

	const schedule = createDoctorScheduleState();
</script>

<svelte:head>
	<title>Doctor Schedule | MediDesk Admin</title>
</svelte:head>

<main class="box-border flex min-w-0 flex-1 flex-col gap-5.5 px-10 py-8">
	<DoctorScheduleHeader
		doctor={schedule.doctor}
		onEditAvailability={() => (schedule.availabilityModalOpen = true)}
		onBookAppointment={() => schedule.openBookModal()}
	/>

	<WeekDayStrip
		weekLabel={schedule.weekLabel}
		isCurrentWeek={schedule.isCurrentWeek}
		weekDays={schedule.weekDays}
		selectedDayId={schedule.selectedDayId}
		onSelectDay={schedule.selectDay}
		onPrevWeek={schedule.prevWeek}
		onNextWeek={schedule.nextWeek}
		onThisWeek={schedule.goToCurrentWeek}
	/>

	<div class="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
		<DayTimeline
			day={schedule.selectedDay}
			doctorName={schedule.doctor.name}
			isLoading={schedule.isLoading}
			errorMessage={schedule.errorMessage}
			onRetry={schedule.retryLoad}
			onEditAvailability={() => (schedule.availabilityModalOpen = true)}
			onSelectBooked={schedule.openAppointmentDetails}
			onBookFreeSlot={(time) => schedule.openBookModal(time)}
		/>

		<div class="flex min-w-0 flex-col gap-5">
			<DaySummaryCard summary={schedule.daySummary} />
			<WorkingHoursCard config={schedule.workingHours} />
			<TimeOffCard
				entries={schedule.timeOff}
				onAddTimeOff={schedule.openAddTimeOff}
				onEditTimeOff={schedule.openEditTimeOff}
				onDeleteTimeOff={schedule.requestDeleteTimeOff}
			/>
		</div>
	</div>
</main>

<AppointmentDetailsDrawer
	appointment={schedule.selectedAppointment}
	onClose={schedule.closeAppointmentDetails}
	onStatusChange={schedule.handleStatusChange}
	onReschedule={() => schedule.closeAppointmentDetails()}
	onRequestCancel={() => schedule.closeAppointmentDetails()}
/>

<BookAppointmentModal
	open={schedule.bookModalOpen}
	onClose={schedule.closeBookModal}
	onConfirm={schedule.handleBookingConfirm}
/>

<EditAvailabilityModal
	open={schedule.availabilityModalOpen}
	doctor={schedule.doctor}
	config={schedule.workingHours}
	onClose={() => (schedule.availabilityModalOpen = false)}
	onSave={(updated) => (schedule.workingHours = updated)}
/>

<AddTimeOffModal
	open={schedule.timeOffModalOpen}
	doctor={schedule.doctor}
	editingEntry={schedule.editingTimeOff}
	onClose={schedule.closeTimeOffModal}
	onSave={schedule.saveTimeOff}
/>

<DeleteTimeOffModal
	entry={schedule.deletingTimeOff}
	onCancel={schedule.cancelDeleteTimeOff}
	onConfirm={schedule.confirmDeleteTimeOff}
/>
