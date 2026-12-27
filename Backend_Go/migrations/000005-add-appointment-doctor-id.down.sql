-- +migrate Down
ALTER TABLE appointments
DROP COLUMN IF EXISTS doctor_id;
