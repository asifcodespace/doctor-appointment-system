package repo

import (
	"doctors-app/appointment"
	"doctors-app/domain"
	"strings"

	"github.com/jmoiron/sqlx"
)

type AppointmentRepo interface {
	appointment.AppointmentRepo
}

type appointmentRepo struct {
	db *sqlx.DB
}

func NewAppointmentRepo(db *sqlx.DB) AppointmentRepo {
	return &appointmentRepo{
		db: db,
	}
}

func (r *appointmentRepo) Create(a domain.Appointment) (*domain.Appointment, error) {
	status := strings.TrimSpace(a.Status)
	if status == "" {
		status = "Pending"
	}

	query := `
		INSERT INTO appointments (
			patient_id,
			name,
			phone,
			reason,
			message,
			status
		) VALUES (
			$1,
			$2,
			$3,
			$4,
			$5,
			$6
		)
		RETURNING id, status, created_at
	`

	row := r.db.QueryRow(query, a.PatientID, a.Name, a.Phone, a.Reason, a.Message, status)
	err := row.Scan(&a.ID, &a.Status, &a.CreatedAt)
	if err != nil {
		return nil, err
	}

	return &a, nil
}

func (r *appointmentRepo) List(search string, status string, page, limit int64) ([]domain.Appointment, error) {
	offset := (page - 1) * limit

	query := `
		SELECT
			id,
			patient_id,
			name,
			phone,
			reason,
			message,
			status,
			created_at
		FROM appointments
		WHERE (
			$1 = ''
			OR name ILIKE $2 ESCAPE '\'
			OR phone ILIKE $2 ESCAPE '\'
			OR COALESCE(reason, '') ILIKE $2 ESCAPE '\'
			OR COALESCE(message, '') ILIKE $2 ESCAPE '\'
		)
		AND ($5 = '' OR status = $5)
		ORDER BY created_at DESC, id DESC
		LIMIT $3 OFFSET $4
	`

	rows, err := r.db.Queryx(query, search, likePattern(search), limit, offset, status)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	appointments := make([]domain.Appointment, 0)
	for rows.Next() {
		var item domain.Appointment
		if err := rows.StructScan(&item); err != nil {
			return nil, err
		}
		appointments = append(appointments, item)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return appointments, nil
}

func (r *appointmentRepo) TotalCount(search string, status string) (int64, error) {
	query := `
		SELECT COUNT(*)
		FROM appointments
		WHERE (
			$1 = ''
			OR name ILIKE $2 ESCAPE '\'
			OR phone ILIKE $2 ESCAPE '\'
			OR COALESCE(reason, '') ILIKE $2 ESCAPE '\'
			OR COALESCE(message, '') ILIKE $2 ESCAPE '\'
		)
		AND ($3 = '' OR status = $3)
	`

	var count int64
	if err := r.db.Get(&count, query, search, likePattern(search), status); err != nil {
		return 0, err
	}

	return count, nil
}

func (r *appointmentRepo) CountToday() (int, error) {
	query := `
		SELECT COUNT(*)
		FROM appointments
		WHERE created_at::date = CURRENT_DATE
	`

	var count int
	if err := r.db.Get(&count, query); err != nil {
		return 0, err
	}

	return count, nil
}

func (r *appointmentRepo) Stats() (domain.AppointmentStats, error) {
	query := `
		SELECT
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE) AS total_today,
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE AND status = 'Confirmed') AS confirmed,
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE AND status = 'Pending') AS pending,
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE AND status = 'Checked in') AS checked_in,
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE AND status = 'Cancelled') AS cancelled,
			COUNT(*) FILTER (WHERE created_at::date = CURRENT_DATE AND status = 'Completed') AS completed
		FROM appointments
	`

	var stats domain.AppointmentStats
	if err := r.db.Get(&stats, query); err != nil {
		return domain.AppointmentStats{}, err
	}

	return stats, nil
}

func (r *appointmentRepo) WeeklySummary() (domain.WeeklyAppointmentsSummary, error) {
	query := `
		WITH week_days AS (
			SELECT generate_series(
				date_trunc('week', CURRENT_DATE)::date,
				date_trunc('week', CURRENT_DATE)::date + 6,
				interval '1 day'
			)::date AS day_date
		)
		SELECT
			TRIM(TO_CHAR(wd.day_date, 'Dy')) AS day,
			TO_CHAR(wd.day_date, 'YYYY-MM-DD') AS day_date,
			COUNT(a.id)::int AS count,
			(wd.day_date = CURRENT_DATE) AS is_today
		FROM week_days wd
		LEFT JOIN appointments a
			ON a.created_at::date = wd.day_date
		GROUP BY wd.day_date
		ORDER BY wd.day_date ASC
	`

	days := make([]domain.WeeklyAppointmentDay, 0, 7)
	if err := r.db.Select(&days, query); err != nil {
		return domain.WeeklyAppointmentsSummary{}, err
	}

	summary := domain.WeeklyAppointmentsSummary{
		Days: days,
	}
	if len(days) > 0 {
		summary.StartDate = days[0].Date
		summary.EndDate = days[len(days)-1].Date
	}

	return summary, nil
}

func (r *appointmentRepo) GetByID(id int) (*domain.Appointment, error) {
	query := `
		SELECT
			id,
			patient_id,
			name,
			phone,
			reason,
			message,
			status,
			created_at
		FROM appointments
		WHERE id = $1
	`

	var item domain.Appointment
	if err := r.db.Get(&item, query, id); err != nil {
		return nil, err
	}

	return &item, nil
}

func (r *appointmentRepo) UpdateStatus(id int, status string) (*domain.Appointment, error) {
	query := `
		UPDATE appointments
		SET status = $1, updated_at = CURRENT_TIMESTAMP
		WHERE id = $2
		RETURNING id, patient_id, name, phone, reason, message, status, created_at
	`

	var item domain.Appointment
	if err := r.db.Get(&item, query, status, id); err != nil {
		return nil, err
	}

	return &item, nil
}

func likePattern(search string) string {
	replacer := strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`)
	return "%" + replacer.Replace(search) + "%"
}
