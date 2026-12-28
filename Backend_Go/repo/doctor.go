package repo

import (
	"database/sql"
	"doctors-app/doctor"
	"doctors-app/domain"
	"errors"
	"fmt"
	"strings"

	"github.com/jmoiron/sqlx"
	"github.com/lib/pq"
)

const doctorTodayCountsCTE = `
	WITH primary_doctor AS (
		SELECT id FROM doctors WHERE is_on_duty = TRUE ORDER BY id ASC LIMIT 1
	),
	today_counts AS (
		SELECT
			COALESCE(a.doctor_id, (SELECT id FROM primary_doctor)) AS doctor_id,
			COUNT(*)::int AS appointments_today
		FROM appointments a
		WHERE a.created_at::date = CURRENT_DATE
			AND a.status <> 'Cancelled'
		GROUP BY COALESCE(a.doctor_id, (SELECT id FROM primary_doctor))
	)
`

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

type doctorSummaryRow struct {
	ID                int          `db:"id"`
	Name              string       `db:"name"`
	Specialty         string       `db:"specialty"`
	DailyCapacity     int          `db:"daily_capacity"`
	IsOnDuty          bool         `db:"is_on_duty"`
	Status            string       `db:"status"`
	BarColor          string       `db:"bar_color"`
	Qualifications    string       `db:"qualifications"`
	RoomNumber        string       `db:"room_number"`
	Phone             string       `db:"phone"`
	Email             string       `db:"email"`
	PhotoURL          string       `db:"photo_url"`
	WorkingDays       pq.BoolArray `db:"working_days"`
	StartsAt          string       `db:"starts_at"`
	EndsAt            string       `db:"ends_at"`
	TimePerVisit      string       `db:"time_per_visit"`
	SendInvite        bool         `db:"send_invite"`
	AppointmentsToday int          `db:"appointments_today"`
}

func (row doctorSummaryRow) toDomain() domain.DoctorSummary {
	days := make([]bool, len(row.WorkingDays))
	copy(days, row.WorkingDays)
	if len(days) != 7 {
		days = []bool{true, true, true, true, true, false, false}
	}

	return domain.DoctorSummary{
		ID:                row.ID,
		Name:              row.Name,
		Specialty:         row.Specialty,
		DailyCapacity:     row.DailyCapacity,
		IsOnDuty:          row.IsOnDuty,
		Status:            row.Status,
		BarColor:          row.BarColor,
		Qualifications:    row.Qualifications,
		RoomNumber:        row.RoomNumber,
		Phone:             row.Phone,
		Email:             row.Email,
		PhotoURL:          row.PhotoURL,
		WorkingDays:       days,
		StartsAt:          row.StartsAt,
		EndsAt:            row.EndsAt,
		TimePerVisit:      row.TimePerVisit,
		SendInvite:        row.SendInvite,
		AppointmentsToday: row.AppointmentsToday,
	}
}

func specialtyPattern(specialty string) string {
	s := strings.ToLower(strings.TrimSpace(specialty))
	switch {
	case s == "" || s == "all":
		return ""
	case strings.Contains(s, "cardio"):
		return "%cardio%"
	case strings.Contains(s, "derma"):
		return "%derma%"
	case strings.Contains(s, "pediatr"):
		return "%pediatr%"
	case strings.Contains(s, "ortho"):
		return "%ortho%"
	case strings.Contains(s, "general"):
		return "%general%"
	default:
		return "%" + s + "%"
	}
}

func (r *doctorRepo) List(search, specialty string) ([]domain.DoctorSummary, error) {
	conditions := make([]string, 0, 2)
	args := make([]any, 0, 2)

	if trimmed := strings.TrimSpace(search); trimmed != "" {
		args = append(args, "%"+trimmed+"%")
		idx := len(args)
		conditions = append(conditions, fmt.Sprintf(
			"(d.name ILIKE $%d OR d.specialty ILIKE $%d OR d.qualifications ILIKE $%d OR d.room_number ILIKE $%d)",
			idx, idx, idx, idx,
		))
	}

	if pattern := specialtyPattern(specialty); pattern != "" {
		args = append(args, pattern)
		conditions = append(conditions, fmt.Sprintf("d.specialty ILIKE $%d", len(args)))
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	query := doctorTodayCountsCTE + fmt.Sprintf(`
		SELECT
			d.id,
			d.name,
			d.specialty,
			d.daily_capacity,
			d.is_on_duty,
			d.status,
			d.bar_color,
			d.qualifications,
			d.room_number,
			d.phone,
			d.email,
			d.photo_url,
			d.working_days,
			d.starts_at,
			d.ends_at,
			d.time_per_visit,
			d.send_invite,
			COALESCE(tc.appointments_today, 0)::int AS appointments_today
		FROM doctors d
		LEFT JOIN today_counts tc ON tc.doctor_id = d.id
		%s
		ORDER BY d.id ASC
	`, whereClause)

	rows := make([]doctorSummaryRow, 0)
	if err := r.db.Select(&rows, query, args...); err != nil {
		return nil, err
	}

	doctors := make([]domain.DoctorSummary, 0, len(rows))
	for _, row := range rows {
		doctors = append(doctors, row.toDomain())
	}

	return doctors, nil
}

func (r *doctorRepo) ListOnDuty() ([]domain.DoctorOnDuty, error) {
	query := doctorTodayCountsCTE + `
		SELECT
			d.id,
			d.name,
			d.specialty,
			d.daily_capacity,
			COALESCE(tc.appointments_today, 0)::int AS booked_count,
			LEAST(
				100,
				COALESCE(ROUND(COALESCE(tc.appointments_today, 0) * 100.0 / NULLIF(d.daily_capacity, 0))::int, 0)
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

func (r *doctorRepo) Stats() (domain.DoctorStats, error) {
	query := `
		SELECT
			(SELECT COUNT(*)::int FROM doctors) AS total_doctors,
			(SELECT COUNT(DISTINCT specialty)::int FROM doctors) AS specialties_count,
			(SELECT COUNT(*)::int FROM doctors WHERE is_on_duty = TRUE) AS on_duty_today,
			(SELECT COUNT(*)::int FROM appointments WHERE created_at::date = CURRENT_DATE AND status <> 'Cancelled') AS appointments_today,
			(SELECT COUNT(*)::int FROM doctors WHERE status = 'On leave') AS on_leave
	`

	var stats domain.DoctorStats
	if err := r.db.Get(&stats, query); err != nil {
		return domain.DoctorStats{}, err
	}

	return stats, nil
}

func (r *doctorRepo) Create(d domain.Doctor) (*domain.DoctorSummary, error) {
	query := `
		INSERT INTO doctors (
			name,
			specialty,
			daily_capacity,
			is_on_duty,
			status,
			bar_color,
			qualifications,
			room_number,
			phone,
			email,
			photo_url,
			working_days,
			starts_at,
			ends_at,
			time_per_visit,
			send_invite
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
		RETURNING
			id,
			name,
			specialty,
			daily_capacity,
			is_on_duty,
			status,
			bar_color,
			qualifications,
			room_number,
			phone,
			email,
			photo_url,
			working_days,
			starts_at,
			ends_at,
			time_per_visit,
			send_invite,
			0::int AS appointments_today
	`

	var row doctorSummaryRow
	if err := r.db.Get(
		&row,
		query,
		d.Name,
		d.Specialty,
		d.DailyCapacity,
		d.IsOnDuty,
		d.Status,
		d.BarColor,
		d.Qualifications,
		d.RoomNumber,
		d.Phone,
		d.Email,
		d.PhotoURL,
		pq.BoolArray(d.WorkingDays),
		d.StartsAt,
		d.EndsAt,
		d.TimePerVisit,
		d.SendInvite,
	); err != nil {
		return nil, err
	}

	summary := row.toDomain()
	return &summary, nil
}

func (r *doctorRepo) Update(d domain.Doctor) (*domain.DoctorSummary, error) {
	query := `
		UPDATE doctors
		SET
			name = $2,
			specialty = $3,
			daily_capacity = $4,
			is_on_duty = $5,
			status = $6,
			bar_color = $7,
			qualifications = $8,
			room_number = $9,
			phone = $10,
			email = $11,
			photo_url = $12,
			working_days = $13,
			starts_at = $14,
			ends_at = $15,
			time_per_visit = $16,
			send_invite = $17,
			updated_at = CURRENT_TIMESTAMP
		WHERE id = $1
		RETURNING
			id,
			name,
			specialty,
			daily_capacity,
			is_on_duty,
			status,
			bar_color,
			qualifications,
			room_number,
			phone,
			email,
			photo_url,
			working_days,
			starts_at,
			ends_at,
			time_per_visit,
			send_invite,
			(
				SELECT COUNT(*)::int
				FROM appointments a
				WHERE a.created_at::date = CURRENT_DATE
					AND a.status <> 'Cancelled'
					AND (
						a.doctor_id = doctors.id
						OR (
							a.doctor_id IS NULL
							AND doctors.id = (SELECT id FROM doctors WHERE is_on_duty = TRUE ORDER BY id ASC LIMIT 1)
						)
					)
			) AS appointments_today
	`

	var row doctorSummaryRow
	err := r.db.Get(
		&row,
		query,
		d.ID,
		d.Name,
		d.Specialty,
		d.DailyCapacity,
		d.IsOnDuty,
		d.Status,
		d.BarColor,
		d.Qualifications,
		d.RoomNumber,
		d.Phone,
		d.Email,
		d.PhotoURL,
		pq.BoolArray(d.WorkingDays),
		d.StartsAt,
		d.EndsAt,
		d.TimePerVisit,
		d.SendInvite,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, domain.ErrDoctorNotFound
		}
		return nil, err
	}

	summary := row.toDomain()
	return &summary, nil
}

func (r *doctorRepo) Delete(id int) error {
	res, err := r.db.Exec(`DELETE FROM doctors WHERE id = $1`, id)
	if err != nil {
		return err
	}

	affected, err := res.RowsAffected()
	if err != nil {
		return err
	}
	if affected == 0 {
		return domain.ErrDoctorNotFound
	}

	return nil
}
