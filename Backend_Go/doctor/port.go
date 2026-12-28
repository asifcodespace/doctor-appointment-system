package doctor

import (
	"doctors-app/domain"
	doctorHandler "doctors-app/rest/handlers/doctor"
)

type Service interface {
	doctorHandler.Service
}

type DoctorRepo interface {
	List(search, specialty string) ([]domain.DoctorSummary, error)
	ListOnDuty() ([]domain.DoctorOnDuty, error)
	Stats() (domain.DoctorStats, error)
	Create(d domain.Doctor) (*domain.DoctorSummary, error)
	Update(d domain.Doctor) (*domain.DoctorSummary, error)
	Delete(id int) error
}
