package dashboard

import "doctors-app/domain"

type service struct {
	dashboardRepo DashboardRepo
}

func NewService(dashboardRepo DashboardRepo) Service {
	return &service{
		dashboardRepo: dashboardRepo,
	}
}

func (svc *service) Metrics() (domain.DashboardMetrics, error) {
	return svc.dashboardRepo.Metrics()
}
