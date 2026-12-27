package patient

import (
	"doctors-app/domain"
	"doctors-app/util"
	"errors"
	"net/http"
	"strconv"
	"strings"
)

var patientAvatarColors = []string{
	"#6D5EF5",
	"#14B8A6",
	"#F472B6",
	"#F59E0B",
	"#38BDF8",
	"#A78BFA",
	"#34D399",
}

type nextAppointmentView struct {
	Date       string `json:"date"`
	Time       string `json:"time"`
	Doctor     string `json:"doctor"`
	Department string `json:"department"`
}

type visitHistoryView struct {
	Date   string `json:"date"`
	Title  string `json:"title"`
	Doctor string `json:"doctor"`
	Status string `json:"status"`
}

type prescriptionView struct {
	Name   string `json:"name"`
	Dosage string `json:"dosage"`
	Date   string `json:"date"`
}

type patientView struct {
	ID                     string               `json:"id"`
	Name                   string               `json:"name"`
	Initials               string               `json:"initials"`
	AvatarBg               string               `json:"avatarBg"`
	Age                    int                  `json:"age"`
	Gender                 string               `json:"gender"`
	BloodGroup             string               `json:"bloodGroup"`
	Phone                  string               `json:"phone,omitempty"`
	Email                  string               `json:"email,omitempty"`
	Address                string               `json:"address,omitempty"`
	TotalVisits            int                  `json:"totalVisits"`
	LastVisit              string               `json:"lastVisit"`
	NextAppointmentText    string               `json:"nextAppointmentText"`
	Status                 string               `json:"status"`
	PatientSince           string               `json:"patientSince"`
	NextAppointmentDetails *nextAppointmentView `json:"nextAppointmentDetails,omitempty"`
	Notes                  string               `json:"notes"`
	AllergiesAndConditions []string             `json:"allergiesAndConditions"`
	DoctorNotes            string               `json:"doctorNotes"`
	VisitHistory           []visitHistoryView   `json:"visitHistory,omitempty"`
	Prescriptions          []prescriptionView   `json:"prescriptions,omitempty"`
}

func formatPatientID(id int) string {
	return "PT-" + strconv.Itoa(id)
}

func parsePatientID(raw string) (int, error) {
	cleaned := strings.TrimSpace(raw)
	cleaned = strings.TrimPrefix(strings.ToUpper(cleaned), "PT-")
	id, err := strconv.Atoi(cleaned)
	if err != nil || id <= 0 {
		return 0, errors.New("invalid patient id")
	}
	return id, nil
}

func toPatientView(p domain.Patient) patientView {
	name := strings.TrimSpace(p.Name)
	colorIndex := p.ID % len(patientAvatarColors)
	if colorIndex < 0 {
		colorIndex = -colorIndex
	}

	lastVisit := "Not visited"
	if p.LastVisitAt != nil && !p.LastVisitAt.IsZero() {
		lastVisit = p.LastVisitAt.Format("02 Jan")
	}

	nextAppointmentText := "Not booked"
	var nextDetails *nextAppointmentView
	if p.NextAppointmentAt != nil && !p.NextAppointmentAt.IsZero() {
		nextAppointmentText = p.NextAppointmentAt.Format("02 Jan · 15:04")
		dept := strings.TrimSpace(p.NextAppointmentReason)
		if dept == "" {
			dept = "General consultation"
		}
		doctor := strings.TrimSpace(p.NextAppointmentDoctor)
		if doctor == "" {
			doctor = "General Clinic"
		}
		nextDetails = &nextAppointmentView{
			Date:       p.NextAppointmentAt.Format("Mon 02 Jan"),
			Time:       p.NextAppointmentAt.Format("15:04"),
			Doctor:     doctor,
			Department: dept,
		}
	}

	patientSince := ""
	if !p.CreatedAt.IsZero() {
		patientSince = p.CreatedAt.Format("2006")
	}

	allergies := p.AllergiesAndConditions
	if allergies == nil {
		allergies = []string{}
	}

	return patientView{
		ID:                     formatPatientID(p.ID),
		Name:                   name,
		Initials:               initials(name),
		AvatarBg:               patientAvatarColors[colorIndex],
		Age:                    p.Age,
		Gender:                 p.Gender,
		BloodGroup:             p.BloodGroup,
		Phone:                  p.Phone,
		Email:                  p.Email,
		Address:                p.Address,
		TotalVisits:            p.TotalVisits,
		LastVisit:              lastVisit,
		NextAppointmentText:    nextAppointmentText,
		Status:                 p.Status,
		PatientSince:           patientSince,
		NextAppointmentDetails: nextDetails,
		Notes:                  p.DoctorNotes,
		AllergiesAndConditions: allergies,
		DoctorNotes:            p.DoctorNotes,
	}
}

func toPatientDetailView(detail domain.PatientDetail) patientView {
	view := toPatientView(detail.Patient)

	visits := make([]visitHistoryView, 0, len(detail.Visits))
	for _, v := range detail.Visits {
		visits = append(visits, visitHistoryView{
			Date:   v.Date.Format("02 Jan 2006"),
			Title:  v.Title,
			Doctor: v.Doctor,
			Status: v.Status,
		})
	}
	view.VisitHistory = visits

	prescriptions := make([]prescriptionView, 0, len(detail.Prescriptions))
	for _, rx := range detail.Prescriptions {
		prescriptions = append(prescriptions, prescriptionView{
			Name:   rx.Name,
			Dosage: rx.Dosage,
			Date:   rx.PrescribedDate.Format("02 Jan"),
		})
	}
	view.Prescriptions = prescriptions

	return view
}

func initials(name string) string {
	parts := strings.Fields(name)
	if len(parts) == 0 {
		return "P"
	}
	if len(parts) == 1 {
		runes := []rune(parts[0])
		if len(runes) >= 2 {
			return strings.ToUpper(string(runes[:2]))
		}
		return strings.ToUpper(string(runes))
	}

	first := []rune(parts[0])
	second := []rune(parts[1])
	return strings.ToUpper(string(first[0]) + string(second[0]))
}

func writeDomainError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, domain.ErrPatientNotFound):
		util.SendError(w, http.StatusNotFound, err.Error())
	case errors.Is(err, domain.ErrInvalidPatientName),
		errors.Is(err, domain.ErrInvalidPatientAge),
		errors.Is(err, domain.ErrInvalidPatientGender),
		errors.Is(err, domain.ErrInvalidPatientStatus):
		util.SendError(w, http.StatusBadRequest, err.Error())
	default:
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
	}
}
