package appointment

import "doctors-app/domain"

type service struct {
	appointmentRepo AppointmentRepo
}

func NewService(appointmentRepo AppointmentRepo) Service {
	return &service{
		appointmentRepo: appointmentRepo,
	}
}

func (svc *service) Create(appointment domain.Appointment) (*domain.Appointment, error) {
	return svc.appointmentRepo.Create(appointment)
}

func (svc *service) List(search string, status string, page, limit int64) ([]domain.Appointment, error) {
	return svc.appointmentRepo.List(search, status, page, limit)
}

func (svc *service) CountToday() (int, error) {
	return svc.appointmentRepo.CountToday()
}

func (svc *service) Stats() (domain.AppointmentStats, error) {
	return svc.appointmentRepo.Stats()
}

func (svc *service) WeeklySummary() (domain.WeeklyAppointmentsSummary, error) {
	return svc.appointmentRepo.WeeklySummary()
}

func (svc *service) TotalCount(search string, status string) (int64, error) {
	return svc.appointmentRepo.TotalCount(search, status)
}

func (svc *service) GetByID(id int) (*domain.Appointment, error) {
	return svc.appointmentRepo.GetByID(id)
}

func (svc *service) UpdateStatus(id int, status string) (*domain.Appointment, error) {
	return svc.appointmentRepo.UpdateStatus(id, status)
}
