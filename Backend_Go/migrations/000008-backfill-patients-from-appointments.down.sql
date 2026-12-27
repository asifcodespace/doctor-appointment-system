-- +migrate Down
UPDATE appointments
SET patient_id = NULL
WHERE patient_id IS NOT NULL;
