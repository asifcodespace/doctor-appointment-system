package domain

import "time"

type Appointment struct {
	ID        int       `json:"id" db:"id"`
	PatientID *int      `json:"patient_id,omitempty" db:"patient_id"`
	Name      string    `json:"name" db:"name"`
	Phone     string    `json:"phone" db:"phone"`
	Reason    string    `json:"reason" db:"reason"`
	Message   string    `json:"message" db:"message"`
	Status    string    `json:"status" db:"status"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
}

type AppointmentStats struct {
	TotalToday int `db:"total_today"`
	Confirmed  int `db:"confirmed"`
	Pending    int `db:"pending"`
	CheckedIn  int `db:"checked_in"`
	Cancelled  int `db:"cancelled"`
	Completed  int `db:"completed"`
}

type WeeklyAppointmentDay struct {
	Day     string `db:"day"`
	Date    string `db:"day_date"`
	Count   int    `db:"count"`
	IsToday bool   `db:"is_today"`
}

type WeeklyAppointmentsSummary struct {
	StartDate string
	EndDate   string
	Days      []WeeklyAppointmentDay
}
