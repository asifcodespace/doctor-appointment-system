package doctor

import (
	"doctors-app/domain"
	doctorHandler "doctors-app/rest/handlers/doctor"
)

type Service interface {
	doctorHandler.Service
}

type DoctorRepo interface {
	List() ([]domain.DoctorSummary, error)
	ListOnDuty() ([]domain.DoctorOnDuty, error)
	Stats() (domain.DoctorStats, error)
}
