package patient

import (
	"doctors-app/domain"
	"doctors-app/util"
	"encoding/json"
	"net/http"
)

type patientFormRequest struct {
	Name                   string   `json:"name"`
	Age                    int      `json:"age"`
	Gender                 string   `json:"gender"`
	BloodGroup             string   `json:"bloodGroup"`
	Phone                  string   `json:"phone"`
	Email                  string   `json:"email"`
	Address                string   `json:"address"`
	Status                 string   `json:"status"`
	AllergiesAndConditions []string `json:"allergiesAndConditions"`
	DoctorNotes            string   `json:"doctorNotes"`
}

func (req patientFormRequest) toDomain(id int) domain.Patient {
	return domain.Patient{
		ID:                     id,
		Name:                   req.Name,
		Age:                    req.Age,
		Gender:                 req.Gender,
		BloodGroup:             req.BloodGroup,
		Phone:                  req.Phone,
		Email:                  req.Email,
		Address:                req.Address,
		Status:                 req.Status,
		AllergiesAndConditions: req.AllergiesAndConditions,
		DoctorNotes:            req.DoctorNotes,
	}
}

func (h *Handler) CreatePatient(w http.ResponseWriter, r *http.Request) {
	var req patientFormRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		util.SendError(w, http.StatusBadRequest, "Invalid req body")
		return
	}

	created, err := h.svc.Create(req.toDomain(0))
	if err != nil {
		writeDomainError(w, err)
		return
	}

	util.SendData(w, http.StatusCreated, toPatientView(*created))
}
