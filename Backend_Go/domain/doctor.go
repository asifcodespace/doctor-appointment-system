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
