package domain

import (
	"errors"
	"strings"
	"time"
)

var (
	ErrPatientNotFound      = errors.New("patient not found")
	ErrInvalidPatientName   = errors.New("patient name is required")
	ErrInvalidPatientAge    = errors.New("patient age must be between 0 and 150")
	ErrInvalidPatientGender = errors.New("invalid patient gender")
	ErrInvalidPatientStatus = errors.New("invalid patient status")
)

const (
	PatientStatusActive   = "Active"
	PatientStatusFollowUp = "Follow-up"
	PatientStatusNew      = "New"
	PatientStatusInactive = "Inactive"
)

var allowedPatientStatuses = map[string]struct{}{
	PatientStatusActive:   {},
	PatientStatusFollowUp: {},
	PatientStatusNew:      {},
	PatientStatusInactive: {},
}

var allowedPatientGenders = map[string]struct{}{
	"Female": {},
	"Male":   {},
	"Other":  {},
}

func IsValidPatientStatus(status string) bool {
	_, ok := allowedPatientStatuses[status]
	return ok
}

func IsValidPatientGender(gender string) bool {
	_, ok := allowedPatientGenders[gender]
	return ok
}

type Patient struct {
	ID                     int        `db:"id"`
	Name                   string     `db:"name"`
	Age                    int        `db:"age"`
	Gender                 string     `db:"gender"`
	BloodGroup             string     `db:"blood_group"`
	Phone                  string     `db:"phone"`
	Email                  string     `db:"email"`
	Address                string     `db:"address"`
	Status                 string     `db:"status"`
	AllergiesAndConditions []string   `db:"-"`
	DoctorNotes            string     `db:"doctor_notes"`
	TotalVisits            int        `db:"total_visits"`
	LastVisitAt            *time.Time `db:"last_visit_at"`
	NextAppointmentAt      *time.Time `db:"next_appointment_at"`
	NextAppointmentDoctor  string     `db:"next_appointment_doctor"`
	NextAppointmentReason  string     `db:"next_appointment_reason"`
	CreatedAt              time.Time  `db:"created_at"`
	UpdatedAt              time.Time  `db:"updated_at"`
}

func (p *Patient) NormalizeAndValidate(isCreate bool) error {
	p.Name = strings.TrimSpace(p.Name)
	p.Gender = strings.TrimSpace(p.Gender)
	p.BloodGroup = strings.TrimSpace(p.BloodGroup)
	p.Phone = strings.TrimSpace(p.Phone)
	p.Email = strings.TrimSpace(p.Email)
	p.Address = strings.TrimSpace(p.Address)
	p.Status = strings.TrimSpace(p.Status)
	p.DoctorNotes = strings.TrimSpace(p.DoctorNotes)

	if p.Name == "" {
		return ErrInvalidPatientName
	}
	if p.Age < 0 || p.Age > 150 {
		return ErrInvalidPatientAge
	}

	if p.Gender == "" {
		p.Gender = "Female"
	}
	if !IsValidPatientGender(p.Gender) {
		return ErrInvalidPatientGender
	}

	if p.BloodGroup == "" {
		p.BloodGroup = "Not known"
	}

	if p.Status == "" {
		if isCreate {
			p.Status = PatientStatusNew
		} else {
			p.Status = PatientStatusActive
		}
	}
	if !IsValidPatientStatus(p.Status) {
		return ErrInvalidPatientStatus
	}

	cleaned := make([]string, 0, len(p.AllergiesAndConditions))
	for _, item := range p.AllergiesAndConditions {
		trimmed := strings.TrimSpace(item)
		if trimmed != "" {
			cleaned = append(cleaned, trimmed)
		}
	}
	p.AllergiesAndConditions = cleaned

	return nil
}

type PatientVisit struct {
	Date   time.Time `db:"visit_date"`
	Title  string    `db:"title"`
	Doctor string    `db:"doctor"`
	Status string    `db:"status"`
}

type PatientPrescription struct {
	ID             int       `db:"id"`
	PatientID      int       `db:"patient_id"`
	Name           string    `db:"name"`
	Dosage         string    `db:"dosage"`
	PrescribedDate time.Time `db:"prescribed_date"`
}

type PatientStats struct {
	TotalPatients int `db:"total_patients"`
	NewThisMonth  int `db:"new_this_month"`
	FollowUpsDue  int `db:"follow_ups_due"`
	InactiveCount int `db:"inactive_count"`
}

type PatientDetail struct {
	Patient       Patient
	Visits        []PatientVisit
	Prescriptions []PatientPrescription
}
