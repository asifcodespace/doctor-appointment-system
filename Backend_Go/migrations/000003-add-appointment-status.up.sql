-- +migrate Up
ALTER TABLE appointments
ADD COLUMN IF NOT EXISTS status VARCHAR(50) NOT NULL DEFAULT 'Pending';
