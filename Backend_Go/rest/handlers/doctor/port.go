package doctor

import "doctors-app/domain"

type Service interface {
	ListOnDuty() ([]domain.DoctorOnDuty, error)
}
