-- +migrate Down
DROP TABLE IF EXISTS patient_prescriptions;
DROP TABLE IF EXISTS patients;
