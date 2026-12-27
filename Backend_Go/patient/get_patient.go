package patient

import (
	"database/sql"
	"doctors-app/domain"
	"errors"
)

func (svc *service) GetDetailByID(id int) (*domain.PatientDetail, error) {
	p, err := svc.patientRepo.GetByID(id)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, domain.ErrPatientNotFound
		}
		return nil, err
	}

	visits, err := svc.patientRepo.ListVisitsByPatient(p.ID, p.Phone)
	if err != nil {
		return nil, err
	}

	prescriptions, err := svc.patientRepo.ListPrescriptionsByPatient(p.ID)
	if err != nil {
		return nil, err
	}

	return &domain.PatientDetail{
		Patient:       *p,
		Visits:        visits,
		Prescriptions: prescriptions,
	}, nil
}
