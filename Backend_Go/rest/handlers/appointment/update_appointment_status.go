package appointment

import (
	"database/sql"
	"doctors-app/util"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"
)

type updateStatusRequest struct {
	Status string `json:"status"`
}

var allowedStatuses = map[string]struct{}{
	"Confirmed":  {},
	"Pending":    {},
	"Checked in": {},
	"Cancelled":  {},
	"Completed":  {},
}

func (h *Handler) UpdateStatus(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil || id <= 0 {
		util.SendError(w, http.StatusBadRequest, "Invalid appointment id")
		return
	}

	var req updateStatusRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	status := strings.TrimSpace(req.Status)
	if _, ok := allowedStatuses[status]; !ok {
		util.SendError(w, http.StatusBadRequest, "Invalid appointment status")
		return
	}

	updated, err := h.svc.UpdateStatus(id, status)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			util.SendError(w, http.StatusNotFound, "Appointment not found")
			return
		}
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	util.SendData(w, http.StatusOK, toAppointmentView(*updated))
}
