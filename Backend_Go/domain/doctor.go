package domain

import (
	"errors"
	"strconv"
	"strings"
)

var (
	ErrDoctorNotFound      = errors.New("doctor not found")
	ErrInvalidDoctorName   = errors.New("doctor name is required")
	ErrInvalidDoctorStatus = errors.New("invalid doctor status")
)

const (
	DoctorStatusOnDuty   = "On duty"
	DoctorStatusOffToday = "Off today"
	DoctorStatusOnLeave  = "On leave"
)

var allowedDoctorStatuses = map[string]struct{}{
	DoctorStatusOnDuty:   {},
	DoctorStatusOffToday: {},
	DoctorStatusOnLeave:  {},
}

var defaultWorkingDays = []bool{true, true, true, true, true, false, false}

type DoctorOnDuty struct {
	ID               int    `db:"id"`
	Name             string `db:"name"`
	Specialty        string `db:"specialty"`
	DailyCapacity    int    `db:"daily_capacity"`
	BookedCount      int    `db:"booked_count"`
	BookedPercentage int    `db:"booked_percentage"`
	BarColor         string `db:"bar_color"`
}

type Doctor struct {
	ID             int
	Name           string
	Specialty      string
	DailyCapacity  int
	IsOnDuty       bool
	Status         string
	BarColor       string
	Qualifications string
	RoomNumber     string
	Phone          string
	Email          string
	PhotoURL       string
	WorkingDays    []bool
	StartsAt       string
	EndsAt         string
	TimePerVisit   string
	SendInvite     bool
}

type DoctorSummary struct {
	ID                int
	Name              string
	Specialty         string
	DailyCapacity     int
	IsOnDuty          bool
	Status            string
	BarColor          string
	Qualifications    string
	RoomNumber        string
	Phone             string
	Email             string
	PhotoURL          string
	WorkingDays       []bool
	StartsAt          string
	EndsAt            string
	TimePerVisit      string
	SendInvite        bool
	AppointmentsToday int
}

type DoctorStats struct {
	TotalDoctors      int `db:"total_doctors"`
	SpecialtiesCount  int `db:"specialties_count"`
	OnDutyToday       int `db:"on_duty_today"`
	AppointmentsToday int `db:"appointments_today"`
	OnLeave           int `db:"on_leave"`
}

func (d *Doctor) Normalize() error {
	d.Name = strings.TrimSpace(d.Name)
	if d.Name == "" {
		return ErrInvalidDoctorName
	}

	d.Specialty = strings.TrimSpace(d.Specialty)
	if d.Specialty == "" {
		d.Specialty = "General Practitioner"
	}

	d.Status = strings.TrimSpace(d.Status)
	if d.Status == "" {
		d.Status = DoctorStatusOnDuty
	}
	if _, ok := allowedDoctorStatuses[d.Status]; !ok {
		return ErrInvalidDoctorStatus
	}
	d.IsOnDuty = d.Status == DoctorStatusOnDuty

	d.BarColor = strings.TrimSpace(d.BarColor)
	if d.BarColor == "" {
		d.BarColor = "#2DD4BF"
	}

	d.Qualifications = strings.TrimSpace(d.Qualifications)
	d.RoomNumber = strings.TrimSpace(d.RoomNumber)
	d.Phone = strings.TrimSpace(d.Phone)
	d.Email = strings.TrimSpace(d.Email)
	d.PhotoURL = strings.TrimSpace(d.PhotoURL)

	d.StartsAt = strings.TrimSpace(d.StartsAt)
	if d.StartsAt == "" {
		d.StartsAt = "09:00"
	}
	d.EndsAt = strings.TrimSpace(d.EndsAt)
	if d.EndsAt == "" {
		d.EndsAt = "17:00"
	}
	d.TimePerVisit = strings.TrimSpace(d.TimePerVisit)
	if d.TimePerVisit == "" {
		d.TimePerVisit = "45 minutes"
	}

	if len(d.WorkingDays) != 7 {
		days := make([]bool, len(defaultWorkingDays))
		copy(days, defaultWorkingDays)
		d.WorkingDays = days
	}

	if d.DailyCapacity <= 0 {
		d.DailyCapacity = calculateDailyCapacity(d.StartsAt, d.EndsAt, d.TimePerVisit)
	}

	return nil
}

func calculateDailyCapacity(startsAt, endsAt, timePerVisit string) int {
	startMin, okStart := parseClockMinutes(startsAt)
	endMin, okEnd := parseClockMinutes(endsAt)
	visitMin := parseVisitDurationMinutes(timePerVisit)
	if !okStart || !okEnd || endMin <= startMin || visitMin <= 0 {
		return 10
	}
	capacity := (endMin - startMin) / visitMin
	if capacity <= 0 {
		return 1
	}
	return capacity
}

func parseClockMinutes(value string) (int, bool) {
	parts := strings.Split(strings.TrimSpace(value), ":")
	if len(parts) != 2 {
		return 0, false
	}
	h, errH := strconv.Atoi(parts[0])
	m, errM := strconv.Atoi(parts[1])
	if errH != nil || errM != nil || h < 0 || h > 23 || m < 0 || m > 59 {
		return 0, false
	}
	return h*60 + m, true
}

func parseVisitDurationMinutes(value string) int {
	fields := strings.Fields(strings.TrimSpace(value))
	if len(fields) == 0 {
		return 0
	}
	n, err := strconv.Atoi(fields[0])
	if err != nil || n <= 0 {
		return 0
	}
	return n
}
