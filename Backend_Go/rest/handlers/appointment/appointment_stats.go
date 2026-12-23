package appointment

import (
	"doctors-app/util"
	"net/http"
)

// statsResponse includes counts the appointments table can support.
// Doctor count is not stored, so the Admin UI defaults it.
type statsResponse struct {
	TotalToday int `json:"totalToday"`
	Confirmed  int `json:"confirmed"`
	Pending    int `json:"pending"`
	CheckedIn  int `json:"checkedIn"`
	Cancelled  int `json:"cancelled"`
	Completed  int `json:"completed"`
}

func (h *Handler) GetAppointmentStats(w http.ResponseWriter, r *http.Request) {
	stats, err := h.svc.Stats()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	util.SendData(w, http.StatusOK, statsResponse{
		TotalToday: stats.TotalToday,
		Confirmed:  stats.Confirmed,
		Pending:    stats.Pending,
		CheckedIn:  stats.CheckedIn,
		Cancelled:  stats.Cancelled,
		Completed:  stats.Completed,
	})
}
