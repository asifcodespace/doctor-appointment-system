package patient

import (
	"database/sql"
	"doctors-app/domain"
	"errors"
	"strings"
)

func (svc *service) UpdateStatus(id int, status string) (*domain.Patient, error) {
	status = strings.TrimSpace(status)
	if !domain.IsValidPatientStatus(status) {
		return nil, domain.ErrInvalidPatientStatus
	}

	updated, err := svc.patientRepo.UpdateStatus(id, status)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, domain.ErrPatientNotFound
		}
		return nil, err
	}
	return updated, nil
}
