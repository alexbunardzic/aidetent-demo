-- Migration: add email column to users table
-- Up:
ALTER TABLE users ADD COLUMN email TEXT;

-- Down:
-- ALTER TABLE users DROP COLUMN email;
