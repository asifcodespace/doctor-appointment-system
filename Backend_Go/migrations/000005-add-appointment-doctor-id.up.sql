-- +migrate Up
ALTER TABLE appointments
ADD COLUMN IF NOT EXISTS doctor_id BIGINT REFERENCES doctors(id) ON DELETE SET NULL;
