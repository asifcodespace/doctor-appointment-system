package doctor

import (
	"doctors-app/domain"
	doctorHandler "doctors-app/rest/handlers/doctor"
)

type Service interface {
	doctorHandler.Service
}

type DoctorRepo interface {
	ListOnDuty() ([]domain.DoctorOnDuty, error)
}
