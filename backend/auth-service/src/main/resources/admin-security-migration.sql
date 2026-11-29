-- ============================================================
-- Admin Security Features - Database Migration Script
-- ============================================================
-- This script adds admin security columns to the users table
-- Run this on your MySQL database before restarting the Auth Service
-- ============================================================

USE auth_db;

-- Add admin security columns to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS failed_login_attempts INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS account_locked BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS locked_until DATETIME NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login DATETIME NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS last_password_change DATETIME NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS password_expires_at DATETIME NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS requires_password_change BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS two_factor_enabled BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS two_factor_secret VARCHAR(255) NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at DATETIME DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE users ADD COLUMN IF NOT EXISTS created_by VARCHAR(255) NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;

-- Verify the columns were added
DESCRIBE users;

-- ============================================================
-- Optional: Update existing users with default values
-- ============================================================

-- Set password expiry for existing users (90 days from now)
UPDATE users SET password_expires_at = DATE_ADD(NOW(), INTERVAL 90 DAY) WHERE password_expires_at IS NULL;

-- Set last password change for existing users
UPDATE users SET last_password_change = NOW() WHERE last_password_change IS NULL;

-- Set created_at for existing users
UPDATE users SET created_at = NOW() WHERE created_at IS NULL;

-- ============================================================
-- Verification Queries
-- ============================================================

-- Check the updated schema
SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_DEFAULT 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'users' AND TABLE_SCHEMA = 'auth_db'
ORDER BY ORDINAL_POSITION;

-- Check existing users
SELECT id, username, role, failed_login_attempts, account_locked, is_active, created_at 
FROM users;

-- ============================================================
-- Migration Complete!
-- ============================================================
-- All admin security columns have been added to the users table.
-- You can now restart the Auth Service to use the new features.
-- ============================================================
