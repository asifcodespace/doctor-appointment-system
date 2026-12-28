package doctor

import (
	"doctors-app/util"
	"net/http"
	"strconv"
)

type deleteDoctorResponse struct {
	ID string `json:"id"`
}

func (h *Handler) Delete(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil || id <= 0 {
		util.SendError(w, http.StatusBadRequest, "Invalid doctor id")
		return
	}

	if err := h.svc.Delete(id); err != nil {
		writeDoctorError(w, err)
		return
	}

	util.SendData(w, http.StatusOK, deleteDoctorResponse{ID: strconv.Itoa(id)})
}
