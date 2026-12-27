package doctor

import (
	"doctors-app/util"
	"net/http"
)

type doctorStatsResponse struct {
	TotalDoctors      int `json:"totalDoctors"`
	SpecialtiesCount  int `json:"specialtiesCount"`
	OnDutyToday       int `json:"onDutyToday"`
	AppointmentsToday int `json:"appointmentsToday"`
	OnLeave           int `json:"onLeave"`
}

func (h *Handler) Stats(w http.ResponseWriter, r *http.Request) {
	stats, err := h.svc.Stats()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	util.SendData(w, http.StatusOK, doctorStatsResponse{
		TotalDoctors:      stats.TotalDoctors,
		SpecialtiesCount:  stats.SpecialtiesCount,
		OnDutyToday:       stats.OnDutyToday,
		AppointmentsToday: stats.AppointmentsToday,
		OnLeave:           stats.OnLeave,
	})
}
