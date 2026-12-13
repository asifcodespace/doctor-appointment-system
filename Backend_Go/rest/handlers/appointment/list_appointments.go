package appointment

import (
	"doctors-app/util"
	"net/http"
	"strconv"
	"strings"
)

type listAppointmentsResponse struct {
	Appointments []appointmentView `json:"appointments"`
}

func (h *Handler) GetAppointments(w http.ResponseWriter, r *http.Request) {
	reqQuery := r.URL.Query()

	search := strings.TrimSpace(reqQuery.Get("search"))
	status := strings.TrimSpace(reqQuery.Get("status"))
	if status == "All" {
		status = ""
	}

	page, _ := strconv.ParseInt(reqQuery.Get("page"), 10, 64)
	limit, _ := strconv.ParseInt(reqQuery.Get("limit"), 10, 64)

	if page <= 0 {
		page = 1
	}
	if limit <= 0 {
		limit = 10
	}
	if limit > 100 {
		limit = 100
	}

	items, err := h.svc.List(search, status, page, limit)
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	views := make([]appointmentView, 0, len(items))
	for _, item := range items {
		views = append(views, toAppointmentView(item))
	}

	totalCnt, err := h.svc.TotalCount(search, status)
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	util.SendPage(w, listAppointmentsResponse{Appointments: views}, page, limit, totalCnt)
}
