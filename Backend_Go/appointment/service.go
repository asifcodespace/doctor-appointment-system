package appointment

import (
	"doctors-app/domain"
	"strings"
)

type service struct {
	appointmentRepo AppointmentRepo
	patientLinker   PatientLinker
}

func NewService(appointmentRepo AppointmentRepo, patientLinker PatientLinker) Service {
	return &service{
		appointmentRepo: appointmentRepo,
		patientLinker:   patientLinker,
	}
}

func (svc *service) Create(appointment domain.Appointment) (*domain.Appointment, error) {
	if appointment.PatientID == nil && svc.patientLinker != nil && strings.TrimSpace(appointment.Phone) != "" {
		patient, err := svc.patientLinker.FindOrCreateByPhone(appointment.Name, appointment.Phone)
		if err != nil {
			return nil, err
		}
		if patient != nil {
			appointment.PatientID = &patient.ID
		}
	}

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
