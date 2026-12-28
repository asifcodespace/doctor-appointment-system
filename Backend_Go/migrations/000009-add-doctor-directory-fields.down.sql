-- +migrate Down
ALTER TABLE doctors
    DROP COLUMN IF EXISTS status,
    DROP COLUMN IF EXISTS qualifications,
    DROP COLUMN IF EXISTS room_number,
    DROP COLUMN IF EXISTS phone,
    DROP COLUMN IF EXISTS email,
    DROP COLUMN IF EXISTS photo_url,
    DROP COLUMN IF EXISTS working_days,
    DROP COLUMN IF EXISTS starts_at,
    DROP COLUMN IF EXISTS ends_at,
    DROP COLUMN IF EXISTS time_per_visit,
    DROP COLUMN IF EXISTS send_invite;
