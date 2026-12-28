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

func (svc *service) List(search, specialty string) ([]domain.DoctorSummary, error) {
	return svc.doctorRepo.List(search, specialty)
}

func (svc *service) ListOnDuty() ([]domain.DoctorOnDuty, error) {
	return svc.doctorRepo.ListOnDuty()
}

func (svc *service) Stats() (domain.DoctorStats, error) {
	return svc.doctorRepo.Stats()
}

func (svc *service) Create(d domain.Doctor) (*domain.DoctorSummary, error) {
	if err := d.Normalize(); err != nil {
		return nil, err
	}
	return svc.doctorRepo.Create(d)
}

func (svc *service) Update(d domain.Doctor) (*domain.DoctorSummary, error) {
	if err := d.Normalize(); err != nil {
		return nil, err
	}
	return svc.doctorRepo.Update(d)
}

func (svc *service) Delete(id int) error {
	return svc.doctorRepo.Delete(id)
}
