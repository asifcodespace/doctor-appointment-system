package doctor

import "doctors-app/domain"

type Service interface {
	List() ([]domain.DoctorSummary, error)
	ListOnDuty() ([]domain.DoctorOnDuty, error)
	Stats() (domain.DoctorStats, error)
}
