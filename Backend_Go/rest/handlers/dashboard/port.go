package dashboard

import "doctors-app/domain"

type Service interface {
	Metrics() (domain.DashboardMetrics, error)
}
