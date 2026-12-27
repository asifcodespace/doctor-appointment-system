package patient

import (
	"doctors-app/domain"
	patientHandler "doctors-app/rest/handlers/patient"
)

type Service interface {
	patientHandler.Service
	FindOrCreateByPhone(name, phone string) (*domain.Patient, error)
}

type PatientRepo interface {
	Create(patient domain.Patient) (*domain.Patient, error)
	List(search string, status string, page, limit int64) ([]domain.Patient, error)
	TotalCount(search string, status string) (int64, error)
	Stats() (domain.PatientStats, error)
	GetByID(id int) (*domain.Patient, error)
	GetByPhone(phone string) (*domain.Patient, error)
	Update(patient domain.Patient) (*domain.Patient, error)
	UpdateStatus(id int, status string) (*domain.Patient, error)
	ListVisitsByPatient(patientID int, phone string) ([]domain.PatientVisit, error)
	ListPrescriptionsByPatient(patientID int) ([]domain.PatientPrescription, error)
}
