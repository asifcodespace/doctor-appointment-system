-- +migrate Down
ALTER TABLE appointments
DROP COLUMN IF EXISTS status;
