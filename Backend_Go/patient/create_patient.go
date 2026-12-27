package patient

import "doctors-app/domain"

func (svc *service) Create(patient domain.Patient) (*domain.Patient, error) {
	if err := patient.NormalizeAndValidate(true); err != nil {
		return nil, err
	}
	return svc.patientRepo.Create(patient)
}
