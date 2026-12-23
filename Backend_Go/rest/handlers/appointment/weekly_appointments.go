package appointment

import (
	"doctors-app/util"
	"net/http"
)

type weeklyDayResponse struct {
	Day         string `json:"day"`
	Date        string `json:"date"`
	Count       int    `json:"count"`
	IsHighlight bool   `json:"isHighlight"`
}

type weeklyAppointmentsResponse struct {
	StartDate string              `json:"startDate"`
	EndDate   string              `json:"endDate"`
	Days      []weeklyDayResponse `json:"days"`
}

func (h *Handler) GetWeeklyAppointments(w http.ResponseWriter, r *http.Request) {
	summary, err := h.svc.WeeklySummary()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	days := make([]weeklyDayResponse, 0, len(summary.Days))
	for _, d := range summary.Days {
		days = append(days, weeklyDayResponse{
			Day:         d.Day,
			Date:        d.Date,
			Count:       d.Count,
			IsHighlight: d.IsToday,
		})
	}

	util.SendData(w, http.StatusOK, weeklyAppointmentsResponse{
		StartDate: summary.StartDate,
		EndDate:   summary.EndDate,
		Days:      days,
	})
}
