package patient

import (
	"doctors-app/util"
	"net/http"
)

func (h *Handler) GetPatient(w http.ResponseWriter, r *http.Request) {
	id, err := parsePatientID(r.PathValue("id"))
	if err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid patient id")
		return
	}

	detail, err := h.svc.GetDetailByID(id)
	if err != nil {
		writeDomainError(w, err)
		return
	}

	util.SendData(w, http.StatusOK, toPatientDetailView(*detail))
}
