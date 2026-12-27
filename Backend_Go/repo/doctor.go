package repo

import (
	"doctors-app/doctor"
	"doctors-app/domain"

	"github.com/jmoiron/sqlx"
)

type DoctorRepo interface {
	doctor.DoctorRepo
}

type doctorRepo struct {
	db *sqlx.DB
}

func NewDoctorRepo(db *sqlx.DB) DoctorRepo {
	return &doctorRepo{
		db: db,
	}
}

func (r *doctorRepo) ListOnDuty() ([]domain.DoctorOnDuty, error) {
	query := `
		WITH primary_doctor AS (
			SELECT id FROM doctors WHERE is_on_duty = TRUE ORDER BY id ASC LIMIT 1
		),
		today_counts AS (
			SELECT
				COALESCE(a.doctor_id, (SELECT id FROM primary_doctor)) AS doctor_id,
				COUNT(*)::int AS booked_count
			FROM appointments a
			WHERE a.created_at::date = CURRENT_DATE
				AND a.status <> 'Cancelled'
			GROUP BY COALESCE(a.doctor_id, (SELECT id FROM primary_doctor))
		)
		SELECT
			d.id,
			d.name,
			d.specialty,
			d.daily_capacity,
			COALESCE(tc.booked_count, 0)::int AS booked_count,
			LEAST(
				100,
				COALESCE(ROUND(COALESCE(tc.booked_count, 0) * 100.0 / NULLIF(d.daily_capacity, 0))::int, 0)
			)::int AS booked_percentage,
			d.bar_color
		FROM doctors d
		LEFT JOIN today_counts tc ON tc.doctor_id = d.id
		WHERE d.is_on_duty = TRUE
		ORDER BY d.id ASC
	`

	doctors := make([]domain.DoctorOnDuty, 0)
	if err := r.db.Select(&doctors, query); err != nil {
		return nil, err
	}

	return doctors, nil
}
