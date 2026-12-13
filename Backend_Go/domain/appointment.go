package domain

import "time"

type Appointment struct {
	ID        int       `json:"id" db:"id"`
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
	Cancelled  int `db:"cancelled"`
}
