package appointment

import (
	"doctors-app/domain"
	"doctors-app/util"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
)

type ReqCreateAppointment struct {
	PatientID string `json:"patientId"`
	Name      string `json:"name"`
	Phone     string `json:"phone"`
	Reason    string `json:"reason"`
	Message   string `json:"message"`
	Status    string `json:"status"`
}

func (h *Handler) CreateAppointment(w http.ResponseWriter, r *http.Request) {
	var req ReqCreateAppointment
	decoder := json.NewDecoder(r.Body)
	err := decoder.Decode(&req)
	if err != nil {
		fmt.Println(err)
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	req.Name = strings.TrimSpace(req.Name)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Reason = strings.TrimSpace(req.Reason)
	req.Message = strings.TrimSpace(req.Message)
	req.Status = strings.TrimSpace(req.Status)

	if req.Name == "" || req.Phone == "" {
		util.SendError(w, http.StatusBadRequest, "Name and phone are required")
		return
	}

	if req.Status != "" {
		if _, ok := allowedStatuses[req.Status]; !ok {
			util.SendError(w, http.StatusBadRequest, "Invalid appointment status")
			return
		}
	}

	var patientID *int
	if rawID := strings.TrimSpace(req.PatientID); rawID != "" {
		normalized := strings.TrimPrefix(strings.ToUpper(rawID), "PT-")
		parsedID, err := strconv.Atoi(normalized)
		if err != nil || parsedID <= 0 {
			util.SendError(w, http.StatusBadRequest, "Invalid patient id")
			return
		}
		patientID = &parsedID
	}

	createdAppointment, err := h.svc.Create(domain.Appointment{
		PatientID: patientID,
		Name:      req.Name,
		Phone:     req.Phone,
		Reason:    req.Reason,
		Message:   req.Message,
		Status:    req.Status,
	})
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	util.SendData(w, http.StatusCreated, createdAppointment)
}
