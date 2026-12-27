package patient

import "doctors-app/domain"

func (svc *service) Stats() (domain.PatientStats, error) {
	return svc.patientRepo.Stats()
}
