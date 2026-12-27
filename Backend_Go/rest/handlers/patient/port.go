package patient

import "doctors-app/domain"

type Service interface {
	Create(patient domain.Patient) (*domain.Patient, error)
	List(search string, status string, page, limit int64) ([]domain.Patient, error)
	TotalCount(search string, status string) (int64, error)
	Stats() (domain.PatientStats, error)
	GetDetailByID(id int) (*domain.PatientDetail, error)
	Update(patient domain.Patient) (*domain.Patient, error)
	UpdateStatus(id int, status string) (*domain.Patient, error)
}
