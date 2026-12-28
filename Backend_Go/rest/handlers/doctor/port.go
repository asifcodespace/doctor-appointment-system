package doctor

import "doctors-app/domain"

type Service interface {
	List(search, specialty string) ([]domain.DoctorSummary, error)
	ListOnDuty() ([]domain.DoctorOnDuty, error)
	Stats() (domain.DoctorStats, error)
	Create(d domain.Doctor) (*domain.DoctorSummary, error)
	Update(d domain.Doctor) (*domain.DoctorSummary, error)
	Delete(id int) error
}
