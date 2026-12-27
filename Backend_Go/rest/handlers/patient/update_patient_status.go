package patient

import (
	"doctors-app/util"
	"encoding/json"
	"net/http"
)

type updateStatusRequest struct {
	Status string `json:"status"`
}

func (h *Handler) UpdateStatus(w http.ResponseWriter, r *http.Request) {
	id, err := parsePatientID(r.PathValue("id"))
	if err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid patient id")
		return
	}

	var req updateStatusRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	updated, err := h.svc.UpdateStatus(id, req.Status)
	if err != nil {
		writeDomainError(w, err)
		return
	}

	util.SendData(w, http.StatusOK, toPatientView(*updated))
}
