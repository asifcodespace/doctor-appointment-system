package doctor

import "doctors-app/domain"

type service struct {
	doctorRepo DoctorRepo
}

func NewService(doctorRepo DoctorRepo) Service {
	return &service{
		doctorRepo: doctorRepo,
	}
}

func (svc *service) ListOnDuty() ([]domain.DoctorOnDuty, error) {
	return svc.doctorRepo.ListOnDuty()
}
