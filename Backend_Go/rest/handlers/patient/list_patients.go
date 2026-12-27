package patient

import (
	"doctors-app/util"
	"net/http"
	"strconv"
	"strings"
)

type listPatientsResponse struct {
	Patients []patientView `json:"patients"`
}

func (h *Handler) GetPatients(w http.ResponseWriter, r *http.Request) {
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
		limit = 50
	}
	if limit > 100 {
		limit = 100
	}

	items, err := h.svc.List(search, status, page, limit)
	if err != nil {
		writeDomainError(w, err)
		return
	}

	views := make([]patientView, 0, len(items))
	for _, item := range items {
		views = append(views, toPatientView(item))
	}

	totalCnt, err := h.svc.TotalCount(search, status)
	if err != nil {
		writeDomainError(w, err)
		return
	}

	util.SendPage(w, listPatientsResponse{Patients: views}, page, limit, totalCnt)
}
