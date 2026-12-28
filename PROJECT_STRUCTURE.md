# Project Architecture & Structure Map

> **Notice for AI Agents**: Read this document on entry to understand the project architecture without burning tokens scanning files. When you modify, add, or delete any components, endpoints, directories, or schemas, you **must update this document** before completing your task. Run `bash scripts/verify-structure.sh` to verify.

---

## 1. Monorepo Overview

| Subsystem | Directory | Tech Stack | Port / URL | Description |
|---|---|---|---|---|
| **Backend API** | `Backend_Go/` | Go 1.24, SQLX, PostgreSQL | `:4000` | REST API handling appointments & server status |
| **Admin Portal** | `Frontend_Svelte/Admin/` | SvelteKit, Svelte 5, Tailwind v4 | `:5174` | Doctor/staff management dashboard |
| **Client Portal** | `Frontend_Svelte/Client/` | SvelteKit, Svelte 5, Tailwind v4 | Vite default | Patient-facing booking & brand website |

---

## 2. Directory Map & Responsibilities

```text
├── AGENTS.md                          # Global AI Agent guidelines & Tailwind v4 conventions
├── CLAUDE.md                          # Agent onboarding instructions (Claude / Cursor mirror)
├── PROJECT_STRUCTURE.md               # [THIS FILE] Canonical architecture & structure map
├── scripts/
│   └── verify-structure.sh           # Structure validator & quick-audit tool for agents
├── Backend_Go/
│   ├── cmd/serve.go                  # Server bootstrap & dependency wiring
│   ├── config/config.go              # Environment & DB config loader
│   ├── domain/
│   │   ├── appointment.go            # Core appointment domain model & read projections
│   │   ├── dashboard.go              # Dashboard KPI metrics & trend domain model
│   │   ├── doctor.go                 # Doctor on-duty & capacity domain model
│   │   └── patient.go                # Patient aggregate, visits, prescriptions, stats & invariants
│   ├── repo/
│   │   ├── appointment.go            # SQL queries for appointments, stats & weekly counts
│   │   ├── dashboard.go              # SQL queries for dashboard KPI metrics & trends
│   │   ├── doctor.go                 # SQL queries for doctors on duty & daily capacity
│   │   └── patient.go                # SQL queries for patients, visit history, prescriptions & stats
│   ├── appointment/                  # Appointment business logic & ports
│   ├── dashboard/                    # Dashboard read-model service & ports
│   ├── doctor/                       # Doctor business logic & ports
│   ├── patient/                      # Patient service (port, service, create/list/stats/get/update/status/find-or-create)
│   ├── rest/
│   │   ├── server.go                 # HTTP server & routing initialization
│   │   ├── middlewares/              # CORS, Preflight, Logger, JWT middlewares
│   │   └── handlers/
│   │       ├── appointment/          # CRUD endpoints for appointments, stats & weekly
│   │       ├── dashboard/            # GET /dashboard/metrics endpoint
│   │       ├── doctor/               # CRUD, stats & on-duty endpoints for doctors
│   │       ├── patient/              # CRUD & status endpoints for patients, stats & full records
│   │       └── server_status/        # GET /server/status endpoint
│   ├── migrations/                   # SQL migration files (appointments, doctors, patients & links)
│   └── infra/db/                     # PostgreSQL connection, migration runner & starter seeding
└── Frontend_Svelte/
    ├── Admin/                        # Admin portal SvelteKit application
    │   ├── src/
    │   │   ├── lib/
    │   │   │   ├── api/              # Modular API client (client.ts, appointments.ts, dashboard.ts, doctors.ts, patients.ts, status.ts, index.ts)
    │   │   │   ├── index.ts          # Barrel export for Admin components, mocks, and types
    │   │   │   ├── types/            # Pure TypeScript types & interfaces
    │   │   │   │   ├── appointment.ts # Appointment, Patient, Stats, ServerStatus, Pagination types
    │   │   │   │   ├── booking.ts    # BookingDoctor, BookingStartStatus, BookingPayload types
    │   │   │   │   │   ├── dashboard.ts  # Types for metrics, charts, donut, list, doctors
    │   │   │   │   ├── doctor.ts     # Types for doctor directory profiles & stats
    │   │   │   │   ├── patient.ts    # Types for patients, statuses, stats, and profile records
    │   │   │   │   └── ui.ts         # Shared UI component types (DropdownOption)
    │   │   │   ├── mocks/            # Seed/mock data & static option lists
    │   │   │   │   ├── index.ts
    │   │   │   │   ├── appointments.ts # Seed appointments, stats, server status, filter tabs
    │   │   │   │   ├── booking.ts    # Booking doctors, time slots, start statuses, cancel reasons
    │   │   │   │   ├── dashboard.ts  # Default dashboard seed data matching design reference
    │   │   │   │   ├── doctors.ts    # Seed doctors directory profiles, stats & filter tabs
    │   │   │   │   └── patients.ts   # Seed patients & form/filter option lists
    │   │   │   ├── state/            # Svelte 5 rune page & layout controllers
    │   │   │   │   ├── index.ts
    │   │   │   │   ├── appointments.svelte.ts # Appointments page state, pagination & handlers
    │   │   │   │   ├── dashboard.svelte.ts    # Dashboard live sync & data state
    │   │   │   │   ├── doctors.svelte.ts      # Doctors directory filtering & modal state
    │   │   │   │   ├── patients.svelte.ts     # Patients filtering, record & modal state
    │   │   │   │   └── serverStatus.svelte.ts # Shared backend status context & polling
    │   │   │   ├── utils/
    │   │   │   │   ├── appointment.ts # Appointment defaults & stats completion helpers
    │   │   │   │   ├── date.ts        # Shared upcoming day strip builder
    │   │   │   │   ├── doctor.ts      # Doctor API-to-profile mapper & initials helper
    │   │   │   │   ├── patient.ts     # Patient record factory helper
    │   │   │   │   ├── status.ts      # Shared status badge & color maps
    │   │   │   │   ├── string.ts      # Shared string helpers (initialsFromName)
    │   │   │   │   └── sync.svelte.ts # Shared periodic sync loop helper
    │   │   │   └── components/
    │   │   │       ├── ui/           # Shared reusable UI primitives
    │   │   │       │   ├── index.ts
    │   │   │       │   ├── Avatar.svelte
    │   │   │       │   ├── DropdownSelect.svelte
    │   │   │       │   ├── FilterTabs.svelte
    │   │   │       │   ├── Modal.svelte
    │   │   │       │   ├── PaginationControls.svelte
    │   │   │       │   ├── SearchInput.svelte
    │   │   │       │   └── ServerErrorBanner.svelte
    │   │   │       ├── dashboard/    # Modular dashboard component suite
    │   │   │       │   ├── index.ts
    │   │   │       │   ├── Sidebar.svelte
    │   │   │       │   ├── header/   # Live greeting, date, pending badge & CTA
    │   │   │       │   │   ├── index.ts
    │   │   │       │   │   ├── Header.svelte
    │   │   │       │   │   └── helpers.ts
    │   │   │       │   ├── stat-cards/ # Live KPI cards with dynamic sparklines
    │   │   │       │   │   ├── index.ts
    │   │   │       │   │   ├── StatCards.svelte
    │   │   │       │   │   └── helpers.ts
    │   │   │       │   ├── weekly-chart/ # Live Mon–Sun appointments bar chart
    │   │   │       │   │   ├── index.ts
    │   │   │       │   │   ├── WeeklyChart.svelte
    │   │   │       │   │   └── helpers.ts
    │   │   │       │   ├── status-donut/ # Live dynamic SVG status donut
    │   │   │       │   │   ├── index.ts
    │   │   │       │   │   ├── StatusDonut.svelte
    │   │   │       │   │   └── helpers.ts
    │   │   │       │   ├── upcoming-list/ # Live upcoming appointments list with empty state & deep-link
    │   │   │       │   │   ├── index.ts
    │   │   │       │   │   ├── UpcomingList.svelte
    │   │   │       │   │   └── helpers.ts
    │   │   │       │   └── doctors-on-duty/ # Live doctors on duty capacity bars
    │   │   │       │       ├── index.ts
    │   │   │       │       ├── DoctorsOnDuty.svelte
    │   │   │       │       └── helpers.ts
    │   │   │       ├── appointments/ # Modular appointments component suite
    │   │   │       │   ├── index.ts
    │   │   │       │   ├── AppointmentsHeader.svelte
    │   │   │       │   ├── AppointmentsStats.svelte
    │   │   │       │   ├── AppointmentStatusBadge.svelte
    │   │   │       │   ├── CancelAppointmentModal.svelte
    │   │   │       │   ├── RescheduleAppointmentModal.svelte
    │   │   │       │   ├── shared/   # Shared date/time slot pickers (Book & Reschedule)
    │   │   │       │   │   ├── DateSlotPicker.svelte
    │   │   │       │   │   └── TimeSlotPicker.svelte
    │   │   │       │   ├── table/    # Table container & row components
    │   │   │       │   │   ├── AppointmentsTable.svelte
    │   │   │       │   │   └── AppointmentTableRow.svelte
    │   │   │       │   ├── booking/  # Booking modal sub-components
    │   │   │       │   │   ├── BookAppointmentModal.svelte
    │   │   │       │   │   ├── BookingPatientCard.svelte
    │   │   │       │   │   ├── BookingDoctorGrid.svelte
    │   │   │       │   │   └── BookingSummarySidebar.svelte
    │   │   │       │   └── details/  # Appointment slide-in drawer sub-components
    │   │   │       │       ├── AppointmentDetailsDrawer.svelte
    │   │   │       │       ├── AppointmentDetailsInfo.svelte
    │   │   │       │       └── AppointmentDetailsActions.svelte
    │   │   │       ├── doctors/      # Modular doctors directory & schedule components
    │   │   │       │   └── directory/
    │   │   │       │       ├── index.ts
    │   │   │       │       ├── DeleteDoctorModal.svelte
    │   │   │       │       ├── DoctorsHeader.svelte
    │   │   │       │       ├── DoctorsStats.svelte
    │   │   │       │       ├── DoctorCard.svelte
    │   │   │       │       └── DoctorFormModal.svelte
    │   │   │       └── patients/     # Modular patients component suite
    │   │   │           ├── index.ts
    │   │   │           ├── PatientsHeader.svelte
    │   │   │           ├── PatientsStats.svelte
    │   │   │           ├── PatientsTable.svelte
    │   │   │           ├── PatientStatusBadge.svelte
    │   │   │           ├── PatientNextAppointmentCard.svelte
    │   │   │           ├── PatientDetailsSidebar.svelte
    │   │   │           ├── PatientFormModal.svelte
    │   │   │           └── record/   # Full patient record view sub-components
    │   │   │               ├── PatientRecordView.svelte
    │   │   │               ├── PatientRecordHeader.svelte
    │   │   │               ├── PatientPersonalDetailsCard.svelte
    │   │   │               ├── PatientVisitHistoryCard.svelte
    │   │   │               ├── PatientAllergiesCard.svelte
    │   │   │               ├── PatientNotesCard.svelte
    │   │   │               └── PatientPrescriptionsCard.svelte
    │   │   └── routes/
    │   │       ├── +layout.svelte            # Shared app shell, Sidebar & server status polling
    │   │       ├── +page.svelte              # Main dashboard view
    │   │       ├── appointments/+page.svelte # Appointments management view
    │   │       ├── doctors/+page.svelte      # Doctors directory & team overview
    │   │       ├── doctors/schedule/+page.svelte # Doctor schedule & availability view
    │   │       └── patients/+page.svelte     # Patients management portal view
    │   └── package.json              # Runs on port 5174 (`npm run dev`)
    └── Client/                       # Patient brand & booking SvelteKit website
        ├── src/                      # Client UI components and pages
        └── package.json              # Client portal package configuration
```

---

## 3. Active REST API Endpoints (`Backend_Go` on `:4000`)

| Method | Endpoint | Handler | Description |
|---|---|---|---|
| `GET` | `/server/status` | `server_status.GetStatus` | Health check, returns `{connected: true, lastSyncSeconds: 0, timestamp: ...}` |
| `GET` | `/appointments` | `appointment.GetAppointments` | List appointments (supports `?search=`, `?page=`, `?limit=`) |
| `GET` | `/appointments/stats` | `appointment.GetAppointmentStats` | Returns `{totalToday, confirmed, pending, checkedIn, cancelled, completed}` |
| `GET` | `/appointments/weekly` | `appointment.GetWeeklyAppointments` | Returns Mon–Sun counts for current ISO week `{startDate, endDate, days}` |
| `GET` | `/dashboard/metrics` | `dashboard.GetMetrics` | Returns KPI values, week-over-week comparisons, and 7-day trend series |
| `GET` | `/doctors` | `doctor.List` | Returns doctors directory with live today's appointment counts (supports `?search=`, `?specialty=`) |
| `GET` | `/doctors/stats` | `doctor.Stats` | Returns `{totalDoctors, specialtiesCount, onDutyToday, appointmentsToday, onLeave}` |
| `GET` | `/doctors/on-duty` | `doctor.ListOnDuty` | Returns on-duty doctors with live daily capacity & booked counts |
| `POST` | `/doctors` | `doctor.Create` | Create a new doctor profile |
| `PUT` | `/doctors/:id` | `doctor.Update` | Update a doctor profile and return the updated record |
| `DELETE` | `/doctors/:id` | `doctor.Delete` | Remove a doctor profile (existing appointments keep history with `doctor_id = NULL`) |
| `GET` | `/patients` | `patient.GetPatients` | List patients (supports `?search=`, `?status=`, `?page=`, `?limit=`) |
| `GET` | `/patients/stats` | `patient.GetPatientStats` | Returns `{totalPatients, newThisMonth, newSinceDateText, followUpsDue, inactiveCount}` |
| `GET` | `/patients/:id` | `patient.GetPatient` | Returns full patient record with visit history & prescriptions (accepts `PT-3100` or `3100`) |
| `POST` | `/patients` | `patient.CreatePatient` | Create a new patient record |
| `PUT` | `/patients/:id` | `patient.UpdatePatient` | Update patient details and return updated record |
| `PATCH` | `/patients/:id/status` | `patient.UpdateStatus` | Update patient status (`Active`, `Follow-up`, `New`, `Inactive`) |
| `POST` | `/appointments` | `appointment.CreateAppointment` | Create appointment booking (supports optional `patientId` & `status`; auto-links/creates patient by `phone` when `patientId` is omitted) |
| `PATCH` | `/appointments/:id/status` | `appointment.UpdateStatus` | Update appointment status and return the appointment |

---

## 4. Database Schema (PostgreSQL)

Table: `doctors` (defined in `Backend_Go/migrations/000004-create-doctors.up.sql`, extended in `000009-add-doctor-directory-fields.up.sql`)
- `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`
- `name`: `VARCHAR(255) NOT NULL`
- `specialty`: `VARCHAR(255) NOT NULL DEFAULT 'General Practitioner'`
- `daily_capacity`: `INT NOT NULL DEFAULT 10`
- `is_on_duty`: `BOOLEAN NOT NULL DEFAULT TRUE`
- `status`: `VARCHAR(50) NOT NULL DEFAULT 'On duty'`
- `bar_color`: `VARCHAR(32) NOT NULL DEFAULT '#2DD4BF'`
- `qualifications`: `VARCHAR(255) NOT NULL DEFAULT ''`
- `room_number`: `VARCHAR(50) NOT NULL DEFAULT ''`
- `phone`: `VARCHAR(50) NOT NULL DEFAULT ''`
- `email`: `VARCHAR(255) NOT NULL DEFAULT ''`
- `photo_url`: `TEXT NOT NULL DEFAULT ''`
- `working_days`: `BOOLEAN[] NOT NULL DEFAULT ARRAY[TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, FALSE]`
- `starts_at`: `VARCHAR(10) NOT NULL DEFAULT '09:00'`
- `ends_at`: `VARCHAR(10) NOT NULL DEFAULT '17:00'`
- `time_per_visit`: `VARCHAR(50) NOT NULL DEFAULT '45 minutes'`
- `send_invite`: `BOOLEAN NOT NULL DEFAULT FALSE`
- `created_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
- `updated_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`

Table: `appointments` (defined in `Backend_Go/migrations/000002-create-appointments.up.sql`, extended in `000003`, `000005`, `000007`)
- `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`
- `doctor_id`: `BIGINT REFERENCES doctors(id) ON DELETE SET NULL`
- `patient_id`: `BIGINT REFERENCES patients(id) ON DELETE SET NULL`
- `name`: `VARCHAR(255) NOT NULL`
- `phone`: `VARCHAR(50) NOT NULL`
- `reason`: `VARCHAR(255)`
- `message`: `TEXT`
- `status`: `VARCHAR(50) NOT NULL DEFAULT 'Pending'`
- `created_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
- `updated_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`

Table: `patients` (defined in `Backend_Go/migrations/000006-create-patients.up.sql`)
- `id`: `BIGINT GENERATED ALWAYS AS IDENTITY (START WITH 3100) PRIMARY KEY`
- `name`: `VARCHAR(255) NOT NULL`
- `age`: `INT NOT NULL DEFAULT 0`
- `gender`: `VARCHAR(20) NOT NULL DEFAULT 'Female'`
- `blood_group`: `VARCHAR(20) NOT NULL DEFAULT 'Not known'`
- `phone`: `VARCHAR(50) NOT NULL DEFAULT ''`
- `email`: `VARCHAR(255) NOT NULL DEFAULT ''`
- `address`: `TEXT NOT NULL DEFAULT ''`
- `status`: `VARCHAR(50) NOT NULL DEFAULT 'New'`
- `allergies_and_conditions`: `TEXT[] NOT NULL DEFAULT '{}'`
- `doctor_notes`: `TEXT NOT NULL DEFAULT ''`
- `created_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
- `updated_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`

Table: `patient_prescriptions` (defined in `Backend_Go/migrations/000006-create-patients.up.sql`)
- `id`: `BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`
- `patient_id`: `BIGINT NOT NULL REFERENCES patients(id) ON DELETE CASCADE`
- `name`: `VARCHAR(255) NOT NULL`
- `dosage`: `VARCHAR(255) NOT NULL DEFAULT ''`
- `prescribed_date`: `DATE NOT NULL DEFAULT CURRENT_DATE`
- `created_at`: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`

---

## 5. Development Conventions

1. **Tailwind CSS v4 Utilities**:
   - Prefer native numerical utility classes over bracketed arbitrary values.
   - Examples: `z-100` (not `z-[100]`), `min-h-225` (not `min-h-[900px]`), `w-62.5` (not `w-[250px]`), `gap-4.5` (not `gap-[18px]`).
2. **Svelte 5 Runes**:
   - Use `$state(...)`, `$derived(...)`, and `$effect(...)`.
3. **Backend Clean Architecture**:
   - Route -> Handler -> Service (Business logic) -> Repository (DB SQL) -> Domain.
4. **Real-time Admin UI**:
   - Admin UI syncs in real-time with the Go server.
   - Dynamic elapsed counter increments every second.
   - Periodic background sync refreshes data every 15s.

---

## 6. AI Agent Handoff Protocol

Every AI agent working in this repository must follow this protocol:

1. **On Arrival (Read-First)**:
   - Check `AGENTS.md` and `PROJECT_STRUCTURE.md` before exploring code. Do NOT run broad recursive file scans.
2. **During Development**:
   - Respect directory boundaries and conventions.
   - If adding new routes/handlers, wire them in `Backend_Go/rest/handlers/` and register them in `cmd/serve.go`.
   - If adding frontend features, update `#lib/api.ts` types and endpoints.
3. **Before Finishing (Handoff)**:
   - If any directories, files, endpoints, or tables were added, removed, or renamed:
     1. Update the directory map or API table in `PROJECT_STRUCTURE.md`.
     2. Run `bash scripts/verify-structure.sh` to confirm all paths and components are aligned.
     3. Mention any architectural updates in your final summary to the user.

