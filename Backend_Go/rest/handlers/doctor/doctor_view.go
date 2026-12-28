package doctor

import (
	"doctors-app/domain"
	"doctors-app/util"
	"errors"
	"net/http"
	"strconv"
)

type doctorListItemResponse struct {
	ID                string `json:"id"`
	Name              string `json:"name"`
	Specialty         string `json:"specialty"`
	DailyCapacity     int    `json:"dailyCapacity"`
	IsOnDuty          bool   `json:"isOnDuty"`
	Status            string `json:"status"`
	BarColor          string `json:"barColor"`
	Qualifications    string `json:"qualifications,omitempty"`
	RoomNumber        string `json:"roomNumber,omitempty"`
	Phone             string `json:"phone,omitempty"`
	Email             string `json:"email,omitempty"`
	PhotoURL          string `json:"photoUrl,omitempty"`
	WorkingDays       []bool `json:"workingDays"`
	StartsAt          string `json:"startsAt"`
	EndsAt            string `json:"endsAt"`
	TimePerVisit      string `json:"timePerVisit"`
	SendInvite        bool   `json:"sendInvite"`
	AppointmentsToday int    `json:"appointmentsToday"`
}

type doctorFormRequest struct {
	Name           string `json:"name"`
	Specialty      string `json:"specialty"`
	DailyCapacity  int    `json:"dailyCapacity"`
	Status         string `json:"status"`
	BarColor       string `json:"barColor"`
	Qualifications string `json:"qualifications"`
	RoomNumber     string `json:"roomNumber"`
	Phone          string `json:"phone"`
	Email          string `json:"email"`
	PhotoURL       string `json:"photoUrl"`
	WorkingDays    []bool `json:"workingDays"`
	StartsAt       string `json:"startsAt"`
	EndsAt         string `json:"endsAt"`
	TimePerVisit   string `json:"timePerVisit"`
	SendInvite     bool   `json:"sendInvite"`
}

func (req doctorFormRequest) toDomain(id int) domain.Doctor {
	return domain.Doctor{
		ID:             id,
		Name:           req.Name,
		Specialty:      req.Specialty,
		DailyCapacity:  req.DailyCapacity,
		Status:         req.Status,
		BarColor:       req.BarColor,
		Qualifications: req.Qualifications,
		RoomNumber:     req.RoomNumber,
		Phone:          req.Phone,
		Email:          req.Email,
		PhotoURL:       req.PhotoURL,
		WorkingDays:    req.WorkingDays,
		StartsAt:       req.StartsAt,
		EndsAt:         req.EndsAt,
		TimePerVisit:   req.TimePerVisit,
		SendInvite:     req.SendInvite,
	}
}

func toDoctorResponse(d domain.DoctorSummary) doctorListItemResponse {
	days := make([]bool, len(d.WorkingDays))
	copy(days, d.WorkingDays)

	return doctorListItemResponse{
		ID:                strconv.Itoa(d.ID),
		Name:              d.Name,
		Specialty:         d.Specialty,
		DailyCapacity:     d.DailyCapacity,
		IsOnDuty:          d.IsOnDuty,
		Status:            d.Status,
		BarColor:          d.BarColor,
		Qualifications:    d.Qualifications,
		RoomNumber:        d.RoomNumber,
		Phone:             d.Phone,
		Email:             d.Email,
		PhotoURL:          d.PhotoURL,
		WorkingDays:       days,
		StartsAt:          d.StartsAt,
		EndsAt:            d.EndsAt,
		TimePerVisit:      d.TimePerVisit,
		SendInvite:        d.SendInvite,
		AppointmentsToday: d.AppointmentsToday,
	}
}

func writeDoctorError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, domain.ErrDoctorNotFound):
		util.SendError(w, http.StatusNotFound, err.Error())
	case errors.Is(err, domain.ErrInvalidDoctorName),
		errors.Is(err, domain.ErrInvalidDoctorStatus):
		util.SendError(w, http.StatusBadRequest, err.Error())
	default:
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
	}
}
