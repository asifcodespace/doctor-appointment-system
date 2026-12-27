package patient

import (
	"database/sql"
	"doctors-app/domain"
	"errors"
)

func (svc *service) Update(patient domain.Patient) (*domain.Patient, error) {
	if err := patient.NormalizeAndValidate(false); err != nil {
		return nil, err
	}

	updated, err := svc.patientRepo.Update(patient)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, domain.ErrPatientNotFound
		}
		return nil, err
	}
	return updated, nil
}
