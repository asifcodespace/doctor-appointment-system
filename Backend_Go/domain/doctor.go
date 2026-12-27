package domain

type DoctorOnDuty struct {
	ID               int    `db:"id"`
	Name             string `db:"name"`
	Specialty        string `db:"specialty"`
	DailyCapacity    int    `db:"daily_capacity"`
	BookedCount      int    `db:"booked_count"`
	BookedPercentage int    `db:"booked_percentage"`
	BarColor         string `db:"bar_color"`
}

type DoctorSummary struct {
	ID                int    `db:"id"`
	Name              string `db:"name"`
	Specialty         string `db:"specialty"`
	DailyCapacity     int    `db:"daily_capacity"`
	IsOnDuty          bool   `db:"is_on_duty"`
	BarColor          string `db:"bar_color"`
	AppointmentsToday int    `db:"appointments_today"`
}

type DoctorStats struct {
	TotalDoctors      int `db:"total_doctors"`
	SpecialtiesCount  int `db:"specialties_count"`
	OnDutyToday       int `db:"on_duty_today"`
	AppointmentsToday int `db:"appointments_today"`
	OnLeave           int `db:"on_leave"`
}
