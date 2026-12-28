package doctor

import (
	"doctors-app/util"
	"encoding/json"
	"net/http"
	"strconv"
)

func (h *Handler) Update(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil || id <= 0 {
		util.SendError(w, http.StatusBadRequest, "Invalid doctor id")
		return
	}

	var req doctorFormRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	updated, err := h.svc.Update(req.toDomain(id))
	if err != nil {
		writeDoctorError(w, err)
		return
	}

	util.SendData(w, http.StatusOK, toDoctorResponse(*updated))
}
