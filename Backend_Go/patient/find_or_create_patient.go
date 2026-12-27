package patient

import (
	"database/sql"
	"doctors-app/domain"
	"errors"
	"strings"
)

func (svc *service) FindOrCreateByPhone(name, phone string) (*domain.Patient, error) {
	phone = strings.TrimSpace(phone)
	name = strings.TrimSpace(name)
	if phone == "" {
		return nil, nil
	}

	existing, err := svc.patientRepo.GetByPhone(phone)
	if err == nil {
		return existing, nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return nil, err
	}

	if name == "" {
		name = "New Patient"
	}

	return svc.Create(domain.Patient{
		Name:   name,
		Phone:  phone,
		Status: domain.PatientStatusNew,
	})
}
