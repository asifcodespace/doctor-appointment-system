package doctor

import (
	"doctors-app/util"
	"net/http"
	"strings"
)

type listDoctorsResponse struct {
	Doctors []doctorListItemResponse `json:"doctors"`
}

func (h *Handler) List(w http.ResponseWriter, r *http.Request) {
	reqQuery := r.URL.Query()
	search := strings.TrimSpace(reqQuery.Get("search"))
	specialty := strings.TrimSpace(reqQuery.Get("specialty"))
	if strings.EqualFold(specialty, "All") {
		specialty = ""
	}

	doctors, err := h.svc.List(search, specialty)
	if err != nil {
		writeDoctorError(w, err)
		return
	}

	items := make([]doctorListItemResponse, 0, len(doctors))
	for _, d := range doctors {
		items = append(items, toDoctorResponse(d))
	}

	util.SendData(w, http.StatusOK, listDoctorsResponse{Doctors: items})
}
