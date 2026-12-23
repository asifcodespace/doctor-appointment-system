package appointment

import "doctors-app/domain"

type Service interface {
	Create(appointment domain.Appointment) (*domain.Appointment, error)
	List(search string, status string, page, limit int64) ([]domain.Appointment, error)
	TotalCount(search string, status string) (int64, error)
	CountToday() (int, error)
	Stats() (domain.AppointmentStats, error)
	WeeklySummary() (domain.WeeklyAppointmentsSummary, error)
	GetByID(id int) (*domain.Appointment, error)
	UpdateStatus(id int, status string) (*domain.Appointment, error)
}
