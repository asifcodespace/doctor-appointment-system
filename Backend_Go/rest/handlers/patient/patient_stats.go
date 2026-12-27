package patient

import (
	"doctors-app/util"
	"net/http"
	"time"
)

type patientStatsResponse struct {
	TotalPatients    int    `json:"totalPatients"`
	NewThisMonth     int    `json:"newThisMonth"`
	NewSinceDateText string `json:"newSinceDateText"`
	FollowUpsDue     int    `json:"followUpsDue"`
	InactiveCount    int    `json:"inactiveCount"`
}

func (h *Handler) GetPatientStats(w http.ResponseWriter, r *http.Request) {
	stats, err := h.svc.Stats()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	resp := patientStatsResponse{
		TotalPatients:    stats.TotalPatients,
		NewThisMonth:     stats.NewThisMonth,
		NewSinceDateText: "Since 1 " + time.Now().Format("January"),
		FollowUpsDue:     stats.FollowUpsDue,
		InactiveCount:    stats.InactiveCount,
	}

	util.SendData(w, http.StatusOK, resp)
}
