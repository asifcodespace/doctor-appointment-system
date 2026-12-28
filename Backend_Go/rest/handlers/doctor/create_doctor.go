package doctor

import (
	"doctors-app/util"
	"encoding/json"
	"net/http"
)

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	var req doctorFormRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	created, err := h.svc.Create(req.toDomain(0))
	if err != nil {
		writeDoctorError(w, err)
		return
	}

	util.SendData(w, http.StatusCreated, toDoctorResponse(*created))
}
