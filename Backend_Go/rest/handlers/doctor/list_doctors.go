package doctor

import (
	"doctors-app/util"
	"net/http"
	"strconv"
)

type doctorListItemResponse struct {
	ID                string `json:"id"`
	Name              string `json:"name"`
	Specialty         string `json:"specialty"`
	DailyCapacity     int    `json:"dailyCapacity"`
	IsOnDuty          bool   `json:"isOnDuty"`
	BarColor          string `json:"barColor"`
	AppointmentsToday int    `json:"appointmentsToday"`
}

type listDoctorsResponse struct {
	Doctors []doctorListItemResponse `json:"doctors"`
}

func (h *Handler) List(w http.ResponseWriter, r *http.Request) {
	doctors, err := h.svc.List()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	items := make([]doctorListItemResponse, 0, len(doctors))
	for _, d := range doctors {
		items = append(items, doctorListItemResponse{
			ID:                strconv.Itoa(d.ID),
			Name:              d.Name,
			Specialty:         d.Specialty,
			DailyCapacity:     d.DailyCapacity,
			IsOnDuty:          d.IsOnDuty,
			BarColor:          d.BarColor,
			AppointmentsToday: d.AppointmentsToday,
		})
	}

	util.SendData(w, http.StatusOK, listDoctorsResponse{Doctors: items})
}
