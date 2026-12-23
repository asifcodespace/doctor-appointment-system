package dashboard

import (
	"doctors-app/domain"
	dashboardHandler "doctors-app/rest/handlers/dashboard"
)

type Service interface {
	dashboardHandler.Service
}

type DashboardRepo interface {
	Metrics() (domain.DashboardMetrics, error)
}
