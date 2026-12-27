package doctor

import (
	"doctors-app/util"
	"net/http"
	"strconv"
)

type doctorOnDutyResponse struct {
	ID               string `json:"id"`
	Name             string `json:"name"`
	Specialty        string `json:"specialty"`
	DailyCapacity    int    `json:"dailyCapacity"`
	BookedCount      int    `json:"bookedCount"`
	BookedPercentage int    `json:"bookedPercentage"`
	BarColor         string `json:"barColor"`
}

type listOnDutyResponse struct {
	Doctors []doctorOnDutyResponse `json:"doctors"`
}

func (h *Handler) ListOnDuty(w http.ResponseWriter, r *http.Request) {
	doctors, err := h.svc.ListOnDuty()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	items := make([]doctorOnDutyResponse, 0, len(doctors))
	for _, d := range doctors {
		items = append(items, doctorOnDutyResponse{
			ID:               strconv.Itoa(d.ID),
			Name:             d.Name,
			Specialty:        d.Specialty,
			DailyCapacity:    d.DailyCapacity,
			BookedCount:      d.BookedCount,
			BookedPercentage: d.BookedPercentage,
			BarColor:         d.BarColor,
		})
	}

	util.SendData(w, http.StatusOK, listOnDutyResponse{Doctors: items})
}
