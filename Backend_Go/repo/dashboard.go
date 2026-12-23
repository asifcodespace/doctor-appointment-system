package repo

import (
	"doctors-app/dashboard"
	"doctors-app/domain"

	"github.com/jmoiron/sqlx"
)

type DashboardRepo interface {
	dashboard.DashboardRepo
}

type dashboardRepo struct {
	db *sqlx.DB
}

func NewDashboardRepo(db *sqlx.DB) DashboardRepo {
	return &dashboardRepo{
		db: db,
	}
}

func (r *dashboardRepo) Metrics() (domain.DashboardMetrics, error) {
	summaryQuery := `
		WITH first_visits AS (
			SELECT
				phone,
				MIN(created_at::date) AS first_date
			FROM appointments
			GROUP BY phone
		),
		bounds AS (
			SELECT
				CURRENT_DATE AS today,
				date_trunc('week', CURRENT_DATE)::date AS week_start,
				date_trunc('week', CURRENT_DATE)::date - 7 AS prev_week_start
		)
		SELECT
			(SELECT COUNT(*)::int FROM appointments, bounds WHERE created_at::date = bounds.today) AS appointments_today,
			(SELECT COUNT(*)::int FROM appointments, bounds WHERE created_at::date = bounds.today - 7) AS appointments_last_same_day,
			(SELECT COUNT(*)::int FROM first_visits, bounds WHERE first_date >= bounds.week_start AND first_date <= bounds.today) AS new_patients_this_week,
			(SELECT COUNT(*)::int FROM first_visits, bounds WHERE first_date >= bounds.prev_week_start AND first_date < bounds.week_start) AS new_patients_last_week,
			(SELECT COUNT(*)::int FROM appointments, bounds WHERE created_at::date = bounds.today AND status = 'Pending') AS awaiting_approval_today,
			(SELECT COUNT(*)::int FROM appointments WHERE status = 'Pending') AS awaiting_approval_total,
			COALESCE((
				SELECT ROUND(
					COUNT(*) FILTER (WHERE status = 'Cancelled') * 100.0 / NULLIF(COUNT(*), 0)
				)::int
				FROM appointments, bounds
				WHERE created_at::date >= bounds.week_start AND created_at::date <= bounds.today
			), 0) AS cancellation_rate_current,
			COALESCE((
				SELECT ROUND(
					COUNT(*) FILTER (WHERE status = 'Cancelled') * 100.0 / NULLIF(COUNT(*), 0)
				)::int
				FROM appointments, bounds
				WHERE created_at::date >= bounds.prev_week_start AND created_at::date < bounds.week_start
			), 0) AS cancellation_rate_previous
	`

	var metrics domain.DashboardMetrics
	if err := r.db.Get(&metrics, summaryQuery); err != nil {
		return domain.DashboardMetrics{}, err
	}

	trendQuery := `
		WITH days AS (
			SELECT generate_series(
				CURRENT_DATE - 6,
				CURRENT_DATE,
				interval '1 day'
			)::date AS day_date
		),
		first_visits AS (
			SELECT
				phone,
				MIN(created_at::date) AS first_date
			FROM appointments
			GROUP BY phone
		),
		daily_appts AS (
			SELECT
				created_at::date AS day_date,
				COUNT(*)::int AS total,
				COUNT(*) FILTER (WHERE status = 'Pending')::int AS pending,
				COUNT(*) FILTER (WHERE status = 'Cancelled')::int AS cancelled
			FROM appointments
			WHERE created_at::date >= CURRENT_DATE - 6 AND created_at::date <= CURRENT_DATE
			GROUP BY created_at::date
		),
		daily_new AS (
			SELECT
				first_date AS day_date,
				COUNT(*)::int AS new_patients
			FROM first_visits
			WHERE first_date >= CURRENT_DATE - 6 AND first_date <= CURRENT_DATE
			GROUP BY first_date
		)
		SELECT
			TO_CHAR(d.day_date, 'YYYY-MM-DD') AS day_date,
			COALESCE(da.total, 0)::int AS appointments,
			COALESCE(dn.new_patients, 0)::int AS new_patients,
			COALESCE(da.pending, 0)::int AS pending,
			COALESCE(ROUND(COALESCE(da.cancelled, 0) * 100.0 / NULLIF(da.total, 0))::int, 0) AS cancellation_rate
		FROM days d
		LEFT JOIN daily_appts da ON da.day_date = d.day_date
		LEFT JOIN daily_new dn ON dn.day_date = d.day_date
		ORDER BY d.day_date ASC
	`

	trends := make([]domain.DailyMetricTrend, 0, 7)
	if err := r.db.Select(&trends, trendQuery); err != nil {
		return domain.DashboardMetrics{}, err
	}
	metrics.Trends = trends

	return metrics, nil
}
