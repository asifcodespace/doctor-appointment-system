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

func (svc *service) List() ([]domain.DoctorSummary, error) {
	return svc.doctorRepo.List()
}

func (svc *service) ListOnDuty() ([]domain.DoctorOnDuty, error) {
	return svc.doctorRepo.ListOnDuty()
}

func (svc *service) Stats() (domain.DoctorStats, error) {
	return svc.doctorRepo.Stats()
}
