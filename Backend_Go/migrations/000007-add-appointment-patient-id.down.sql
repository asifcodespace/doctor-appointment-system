-- +migrate Down
DROP INDEX IF EXISTS idx_appointments_patient_id;
ALTER TABLE appointments
DROP COLUMN IF EXISTS patient_id;
