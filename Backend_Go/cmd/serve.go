package cmd

import (
	"doctors-app/appointment"
	"doctors-app/config"
	"doctors-app/dashboard"
	"doctors-app/infra/db"
	"doctors-app/repo"
	"doctors-app/rest"
	appointmentHandler "doctors-app/rest/handlers/appointment"
	dashboardHandler "doctors-app/rest/handlers/dashboard"
	srvrstatusHandler "doctors-app/rest/handlers/server_status"
	"fmt"
	"os"
)

func Serve() {
	cnf := config.GetConfig()

	dbCon, err := db.NewConnection(cnf.DB)
	if err != nil {
		fmt.Println(err)
		os.Exit(1)
	}

	err = db.MigrateDB(dbCon, "./migrations")
	if err != nil {
		fmt.Println(err)
		os.Exit(1)
	}
	// repos
	appointmentRepo := repo.NewAppointmentRepo(dbCon)
	dashboardRepo := repo.NewDashboardRepo(dbCon)

	// domains
	appointmentSvc := appointment.NewService(appointmentRepo)
	dashboardSvc := dashboard.NewService(dashboardRepo)

	//handlers
	apptHandler := appointmentHandler.NewHandler(appointmentSvc)
	dashHandler := dashboardHandler.NewHandler(dashboardSvc)
	serverstatusHndlr := srvrstatusHandler.NewHandler()

	server := rest.NewServer(
		cnf,
		apptHandler,
		dashHandler,
		serverstatusHndlr,
	)
	server.Start()

}
