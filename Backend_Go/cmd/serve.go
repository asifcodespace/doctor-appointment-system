package cmd

import (
	"doctors-app/appointment"
	"doctors-app/config"
	"doctors-app/dashboard"
	"doctors-app/doctor"
	"doctors-app/infra/db"
	"doctors-app/patient"
	"doctors-app/repo"
	"doctors-app/rest"
	appointmentHandler "doctors-app/rest/handlers/appointment"
	dashboardHandler "doctors-app/rest/handlers/dashboard"
	doctorHandler "doctors-app/rest/handlers/doctor"
	patientHandler "doctors-app/rest/handlers/patient"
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

	err = db.SeedDefaultData(dbCon)
	if err != nil {
		fmt.Println(err)
		os.Exit(1)
	}
	// repos
	appointmentRepo := repo.NewAppointmentRepo(dbCon)
	dashboardRepo := repo.NewDashboardRepo(dbCon)
	doctorRepo := repo.NewDoctorRepo(dbCon)
	patientRepo := repo.NewPatientRepo(dbCon)

	// domains
	patientSvc := patient.NewService(patientRepo)
	appointmentSvc := appointment.NewService(appointmentRepo, patientSvc)
	dashboardSvc := dashboard.NewService(dashboardRepo)
	doctorSvc := doctor.NewService(doctorRepo)

	//handlers
	apptHandler := appointmentHandler.NewHandler(appointmentSvc)
	dashHandler := dashboardHandler.NewHandler(dashboardSvc)
	docHandler := doctorHandler.NewHandler(doctorSvc)
	patHandler := patientHandler.NewHandler(patientSvc)
	serverstatusHndlr := srvrstatusHandler.NewHandler()

	server := rest.NewServer(
		cnf,
		apptHandler,
		dashHandler,
		docHandler,
		patHandler,
		serverstatusHndlr,
	)
	server.Start()

}
