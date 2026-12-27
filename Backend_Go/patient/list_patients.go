package patient

import (
	"doctors-app/domain"
	"strings"
)

func (svc *service) List(search string, status string, page, limit int64) ([]domain.Patient, error) {
	search = strings.TrimSpace(search)
	normalizedStatus, err := normalizeStatusFilter(status)
	if err != nil {
		return nil, err
	}
	return svc.patientRepo.List(search, normalizedStatus, page, limit)
}

func (svc *service) TotalCount(search string, status string) (int64, error) {
	search = strings.TrimSpace(search)
	normalizedStatus, err := normalizeStatusFilter(status)
	if err != nil {
		return 0, err
	}
	return svc.patientRepo.TotalCount(search, normalizedStatus)
}
