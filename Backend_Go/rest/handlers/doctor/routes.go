package doctor

import (
	middleware "doctors-app/rest/middlewares"
	"net/http"
)

func (h *Handler) RegisterRoutes(mux *http.ServeMux, manager *middleware.Manager) {
	mux.Handle(
		"GET /doctors",
		manager.With(
			http.HandlerFunc(h.List),
		),
	)
	mux.Handle(
		"GET /doctors/stats",
		manager.With(
			http.HandlerFunc(h.Stats),
		),
	)
	mux.Handle(
		"GET /doctors/on-duty",
		manager.With(
			http.HandlerFunc(h.ListOnDuty),
		),
	)
	mux.Handle(
		"POST /doctors",
		manager.With(
			http.HandlerFunc(h.Create),
		),
	)
	mux.Handle(
		"PUT /doctors/{id}",
		manager.With(
			http.HandlerFunc(h.Update),
		),
	)
	mux.Handle(
		"DELETE /doctors/{id}",
		manager.With(
			http.HandlerFunc(h.Delete),
		),
	)
}
