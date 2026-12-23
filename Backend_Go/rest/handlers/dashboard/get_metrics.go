package dashboard

import (
	"doctors-app/util"
	"net/http"
)

type metricsTrendsResponse struct {
	Appointments     []int `json:"appointments"`
	NewPatients      []int `json:"newPatients"`
	Pending          []int `json:"pending"`
	CancellationRate []int `json:"cancellationRate"`
}

type metricsResponse struct {
	AppointmentsToday        int                   `json:"appointmentsToday"`
	AppointmentsLastSameDay  int                   `json:"appointmentsLastSameDay"`
	NewPatientsThisWeek      int                   `json:"newPatientsThisWeek"`
	NewPatientsLastWeek      int                   `json:"newPatientsLastWeek"`
	AwaitingApprovalToday    int                   `json:"awaitingApprovalToday"`
	AwaitingApprovalTotal    int                   `json:"awaitingApprovalTotal"`
	CancellationRateCurrent  int                   `json:"cancellationRateCurrent"`
	CancellationRatePrevious int                   `json:"cancellationRatePrevious"`
	Trends                   metricsTrendsResponse `json:"trends"`
}

func (h *Handler) GetMetrics(w http.ResponseWriter, r *http.Request) {
	metrics, err := h.svc.Metrics()
	if err != nil {
		util.SendError(w, http.StatusInternalServerError, "Internal Server Error")
		return
	}

	n := len(metrics.Trends)
	appts := make([]int, 0, n)
	newPatients := make([]int, 0, n)
	pending := make([]int, 0, n)
	cancelRate := make([]int, 0, n)

	for _, t := range metrics.Trends {
		appts = append(appts, t.Appointments)
		newPatients = append(newPatients, t.NewPatients)
		pending = append(pending, t.Pending)
		cancelRate = append(cancelRate, t.CancellationRate)
	}

	util.SendData(w, http.StatusOK, metricsResponse{
		AppointmentsToday:        metrics.AppointmentsToday,
		AppointmentsLastSameDay:  metrics.AppointmentsLastSameDay,
		NewPatientsThisWeek:      metrics.NewPatientsThisWeek,
		NewPatientsLastWeek:      metrics.NewPatientsLastWeek,
		AwaitingApprovalToday:    metrics.AwaitingApprovalToday,
		AwaitingApprovalTotal:    metrics.AwaitingApprovalTotal,
		CancellationRateCurrent:  metrics.CancellationRateCurrent,
		CancellationRatePrevious: metrics.CancellationRatePrevious,
		Trends: metricsTrendsResponse{
			Appointments:     appts,
			NewPatients:      newPatients,
			Pending:          pending,
			CancellationRate: cancelRate,
		},
	})
}
