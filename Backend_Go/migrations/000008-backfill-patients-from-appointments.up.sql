-- +migrate Up
INSERT INTO patients (name, phone, status, created_at, updated_at)
SELECT
    ranked.name,
    ranked.phone,
    'New',
    ranked.first_seen,
    CURRENT_TIMESTAMP
FROM (
    SELECT DISTINCT ON (TRIM(a.phone))
        COALESCE(NULLIF(TRIM(a.name), ''), 'New Patient') AS name,
        TRIM(a.phone) AS phone,
        MIN(a.created_at) OVER (PARTITION BY TRIM(a.phone)) AS first_seen
    FROM appointments a
    WHERE a.patient_id IS NULL
        AND TRIM(a.phone) <> ''
    ORDER BY TRIM(a.phone), a.created_at DESC, a.id DESC
) ranked
WHERE NOT EXISTS (
    SELECT 1
    FROM patients p
    WHERE TRIM(p.phone) = ranked.phone
);

UPDATE appointments a
SET patient_id = p.id
FROM patients p
WHERE a.patient_id IS NULL
    AND TRIM(a.phone) <> ''
    AND TRIM(p.phone) = TRIM(a.phone);
