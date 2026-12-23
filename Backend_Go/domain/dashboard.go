package domain

type DailyMetricTrend struct {
	Date             string `db:"day_date"`
	Appointments     int    `db:"appointments"`
	NewPatients      int    `db:"new_patients"`
	Pending          int    `db:"pending"`
	CancellationRate int    `db:"cancellation_rate"`
}

type DashboardMetrics struct {
	AppointmentsToday        int `db:"appointments_today"`
	AppointmentsLastSameDay  int `db:"appointments_last_same_day"`
	NewPatientsThisWeek      int `db:"new_patients_this_week"`
	NewPatientsLastWeek      int `db:"new_patients_last_week"`
	AwaitingApprovalToday    int `db:"awaiting_approval_today"`
	AwaitingApprovalTotal    int `db:"awaiting_approval_total"`
	CancellationRateCurrent  int `db:"cancellation_rate_current"`
	CancellationRatePrevious int `db:"cancellation_rate_previous"`
	Trends                   []DailyMetricTrend
}
