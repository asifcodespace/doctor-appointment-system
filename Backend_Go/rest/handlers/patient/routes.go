package patient

import (
	middleware "doctors-app/rest/middlewares"
	"net/http"
)

func (h *Handler) RegisterRoutes(mux *http.ServeMux, manager *middleware.Manager) {
	mux.Handle(
		"GET /patients",
		manager.With(
			http.HandlerFunc(h.GetPatients),
		),
	)
	mux.Handle(
		"GET /patients/stats",
		manager.With(
			http.HandlerFunc(h.GetPatientStats),
		),
	)
	mux.Handle(
		"GET /patients/{id}",
		manager.With(
			http.HandlerFunc(h.GetPatient),
		),
	)
	mux.Handle(
		"POST /patients",
		manager.With(
			http.HandlerFunc(h.CreatePatient),
		),
	)
	mux.Handle(
		"PUT /patients/{id}",
		manager.With(
			http.HandlerFunc(h.UpdatePatient),
		),
	)
	mux.Handle(
		"PATCH /patients/{id}/status",
		manager.With(
			http.HandlerFunc(h.UpdateStatus),
		),
	)
}
