package patient

import (
	"doctors-app/domain"
	"strings"
)

type service struct {
	patientRepo PatientRepo
}

func NewService(patientRepo PatientRepo) Service {
	return &service{
		patientRepo: patientRepo,
	}
}

func normalizeStatusFilter(status string) (string, error) {
	status = strings.TrimSpace(status)
	if status == "All" {
		return "", nil
	}
	if status != "" && !domain.IsValidPatientStatus(status) {
		return "", domain.ErrInvalidPatientStatus
	}
	return status, nil
}
