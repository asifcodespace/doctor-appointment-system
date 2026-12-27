package repo

import (
	"doctors-app/domain"
	"doctors-app/patient"
	"time"

	"github.com/jmoiron/sqlx"
	"github.com/lib/pq"
)

type PatientRepo interface {
	patient.PatientRepo
}

type patientRepo struct {
	db *sqlx.DB
}

func NewPatientRepo(db *sqlx.DB) PatientRepo {
	return &patientRepo{
		db: db,
	}
}

type patientRow struct {
	ID                     int            `db:"id"`
	Name                   string         `db:"name"`
	Age                    int            `db:"age"`
	Gender                 string         `db:"gender"`
	BloodGroup             string         `db:"blood_group"`
	Phone                  string         `db:"phone"`
	Email                  string         `db:"email"`
	Address                string         `db:"address"`
	Status                 string         `db:"status"`
	AllergiesAndConditions pq.StringArray `db:"allergies_and_conditions"`
	DoctorNotes            string         `db:"doctor_notes"`
	TotalVisits            int            `db:"total_visits"`
	LastVisitAt            *time.Time     `db:"last_visit_at"`
	NextAppointmentAt      *time.Time     `db:"next_appointment_at"`
	NextAppointmentDoctor  string         `db:"next_appointment_doctor"`
	NextAppointmentReason  string         `db:"next_appointment_reason"`
	CreatedAt              time.Time      `db:"created_at"`
	UpdatedAt              time.Time      `db:"updated_at"`
}

func (row patientRow) toDomain() domain.Patient {
	allergies := make([]string, len(row.AllergiesAndConditions))
	copy(allergies, row.AllergiesAndConditions)

	return domain.Patient{
		ID:                     row.ID,
		Name:                   row.Name,
		Age:                    row.Age,
		Gender:                 row.Gender,
		BloodGroup:             row.BloodGroup,
		Phone:                  row.Phone,
		Email:                  row.Email,
		Address:                row.Address,
		Status:                 row.Status,
		AllergiesAndConditions: allergies,
		DoctorNotes:            row.DoctorNotes,
		TotalVisits:            row.TotalVisits,
		LastVisitAt:            row.LastVisitAt,
		NextAppointmentAt:      row.NextAppointmentAt,
		NextAppointmentDoctor:  row.NextAppointmentDoctor,
		NextAppointmentReason:  row.NextAppointmentReason,
		CreatedAt:              row.CreatedAt,
		UpdatedAt:              row.UpdatedAt,
	}
}

const patientSelectCTE = `
	WITH primary_doctor AS (
		SELECT name FROM doctors WHERE is_on_duty = TRUE ORDER BY id ASC LIMIT 1
	),
	patient_metrics AS (
		SELECT
			p.id,
			p.name,
			p.age,
			p.gender,
			p.blood_group,
			p.phone,
			p.email,
			p.address,
			p.status,
			p.allergies_and_conditions,
			p.doctor_notes,
			p.created_at,
			p.updated_at,
			COALESCE((
				SELECT COUNT(*)::int
				FROM appointments a
				WHERE (a.patient_id = p.id OR (a.patient_id IS NULL AND p.phone <> '' AND a.phone = p.phone))
					AND a.status <> 'Cancelled'
			), 0) AS total_visits,
			(
				SELECT MAX(a.created_at)
				FROM appointments a
				WHERE (a.patient_id = p.id OR (a.patient_id IS NULL AND p.phone <> '' AND a.phone = p.phone))
					AND a.status <> 'Cancelled'
			) AS last_visit_at,
			next_appt.created_at AS next_appointment_at,
			COALESCE(next_appt.doctor_name, '') AS next_appointment_doctor,
			COALESCE(next_appt.reason, '') AS next_appointment_reason
		FROM patients p
		LEFT JOIN LATERAL (
			SELECT
				a.created_at,
				COALESCE(d.name, (SELECT name FROM primary_doctor), 'General Clinic') AS doctor_name,
				COALESCE(a.reason, 'General consultation') AS reason
			FROM appointments a
			LEFT JOIN doctors d ON d.id = a.doctor_id
			WHERE (a.patient_id = p.id OR (a.patient_id IS NULL AND p.phone <> '' AND a.phone = p.phone))
				AND a.status IN ('Confirmed', 'Pending', 'Checked in')
				AND a.created_at::date >= CURRENT_DATE
			ORDER BY a.created_at ASC, a.id ASC
			LIMIT 1
		) next_appt ON TRUE
	)
`

func (r *patientRepo) Create(p domain.Patient) (*domain.Patient, error) {
	query := `
		INSERT INTO patients (
			name,
			age,
			gender,
			blood_group,
			phone,
			email,
			address,
			status,
			allergies_and_conditions,
			doctor_notes
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8, $9, $10
		)
		RETURNING id
	`

	var id int
	err := r.db.QueryRow(
		query,
		p.Name,
		p.Age,
		p.Gender,
		p.BloodGroup,
		p.Phone,
		p.Email,
		p.Address,
		p.Status,
		pq.StringArray(p.AllergiesAndConditions),
		p.DoctorNotes,
	).Scan(&id)
	if err != nil {
		return nil, err
	}

	return r.GetByID(id)
}

func (r *patientRepo) List(search string, status string, page, limit int64) ([]domain.Patient, error) {
	offset := (page - 1) * limit

	query := patientSelectCTE + `
		SELECT *
		FROM patient_metrics
		WHERE (
			$1 = ''
			OR name ILIKE $2 ESCAPE '\'
			OR ('PT-' || id::text) ILIKE $2 ESCAPE '\'
			OR phone ILIKE $2 ESCAPE '\'
			OR email ILIKE $2 ESCAPE '\'
			OR doctor_notes ILIKE $2 ESCAPE '\'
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

	patients := make([]domain.Patient, 0)
	for rows.Next() {
		var row patientRow
		if err := rows.StructScan(&row); err != nil {
			return nil, err
		}
		patients = append(patients, row.toDomain())
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return patients, nil
}

func (r *patientRepo) TotalCount(search string, status string) (int64, error) {
	query := `
		SELECT COUNT(*)
		FROM patients
		WHERE (
			$1 = ''
			OR name ILIKE $2 ESCAPE '\'
			OR ('PT-' || id::text) ILIKE $2 ESCAPE '\'
			OR phone ILIKE $2 ESCAPE '\'
			OR email ILIKE $2 ESCAPE '\'
			OR doctor_notes ILIKE $2 ESCAPE '\'
		)
		AND ($3 = '' OR status = $3)
	`

	var count int64
	if err := r.db.Get(&count, query, search, likePattern(search), status); err != nil {
		return 0, err
	}

	return count, nil
}

func (r *patientRepo) Stats() (domain.PatientStats, error) {
	query := `
		SELECT
			COUNT(*)::int AS total_patients,
			COUNT(*) FILTER (WHERE created_at >= date_trunc('month', CURRENT_DATE))::int AS new_this_month,
			COUNT(*) FILTER (WHERE status = 'Follow-up')::int AS follow_ups_due,
			COUNT(*) FILTER (WHERE status = 'Inactive')::int AS inactive_count
		FROM patients
	`

	var stats domain.PatientStats
	if err := r.db.Get(&stats, query); err != nil {
		return domain.PatientStats{}, err
	}

	return stats, nil
}

func (r *patientRepo) GetByID(id int) (*domain.Patient, error) {
	query := patientSelectCTE + `
		SELECT *
		FROM patient_metrics
		WHERE id = $1
	`

	var row patientRow
	if err := r.db.Get(&row, query, id); err != nil {
		return nil, err
	}

	p := row.toDomain()
	return &p, nil
}

func (r *patientRepo) GetByPhone(phone string) (*domain.Patient, error) {
	query := patientSelectCTE + `
		SELECT *
		FROM patient_metrics
		WHERE TRIM(phone) = TRIM($1) AND TRIM($1) <> ''
		ORDER BY id ASC
		LIMIT 1
	`

	var row patientRow
	if err := r.db.Get(&row, query, phone); err != nil {
		return nil, err
	}

	p := row.toDomain()
	return &p, nil
}

func (r *patientRepo) Update(p domain.Patient) (*domain.Patient, error) {
	query := `
		UPDATE patients
		SET
			name = $1,
			age = $2,
			gender = $3,
			blood_group = $4,
			phone = $5,
			email = $6,
			address = $7,
			status = $8,
			allergies_and_conditions = $9,
			doctor_notes = $10,
			updated_at = CURRENT_TIMESTAMP
		WHERE id = $11
		RETURNING id
	`

	var id int
	err := r.db.QueryRow(
		query,
		p.Name,
		p.Age,
		p.Gender,
		p.BloodGroup,
		p.Phone,
		p.Email,
		p.Address,
		p.Status,
		pq.StringArray(p.AllergiesAndConditions),
		p.DoctorNotes,
		p.ID,
	).Scan(&id)
	if err != nil {
		return nil, err
	}

	return r.GetByID(id)
}

func (r *patientRepo) UpdateStatus(id int, status string) (*domain.Patient, error) {
	query := `
		UPDATE patients
		SET status = $1, updated_at = CURRENT_TIMESTAMP
		WHERE id = $2
		RETURNING id
	`

	var updatedID int
	if err := r.db.QueryRow(query, status, id).Scan(&updatedID); err != nil {
		return nil, err
	}

	return r.GetByID(updatedID)
}

func (r *patientRepo) ListVisitsByPatient(patientID int, phone string) ([]domain.PatientVisit, error) {
	query := `
		WITH primary_doctor AS (
			SELECT name FROM doctors WHERE is_on_duty = TRUE ORDER BY id ASC LIMIT 1
		)
		SELECT
			a.created_at AS visit_date,
			COALESCE(NULLIF(TRIM(a.reason), ''), 'General consultation') AS title,
			COALESCE(d.name, (SELECT name FROM primary_doctor), 'General Clinic') AS doctor,
			a.status
		FROM appointments a
		LEFT JOIN doctors d ON d.id = a.doctor_id
		WHERE a.patient_id = $1
			OR (a.patient_id IS NULL AND $2 <> '' AND a.phone = $2)
		ORDER BY a.created_at DESC, a.id DESC
		LIMIT 25
	`

	visits := make([]domain.PatientVisit, 0)
	if err := r.db.Select(&visits, query, patientID, phone); err != nil {
		return nil, err
	}

	return visits, nil
}

func (r *patientRepo) ListPrescriptionsByPatient(patientID int) ([]domain.PatientPrescription, error) {
	query := `
		SELECT
			id,
			patient_id,
			name,
			dosage,
			prescribed_date
		FROM patient_prescriptions
		WHERE patient_id = $1
		ORDER BY prescribed_date DESC, id DESC
	`

	prescriptions := make([]domain.PatientPrescription, 0)
	if err := r.db.Select(&prescriptions, query, patientID); err != nil {
		return nil, err
	}

	return prescriptions, nil
}
