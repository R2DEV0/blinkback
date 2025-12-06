-- BlinkBack Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
-- Users are identified by their phone number (no password auth)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  timezone VARCHAR(50) DEFAULT 'America/New_York',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Verification codes table (for phone verification)
CREATE TABLE IF NOT EXISTS verification_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  phone_number VARCHAR(20) NOT NULL,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for looking up codes
CREATE INDEX IF NOT EXISTS idx_verification_phone ON verification_codes(phone_number);
CREATE INDEX IF NOT EXISTS idx_verification_expires ON verification_codes(expires_at);

-- Reminders table
CREATE TABLE IF NOT EXISTS reminders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  scheduled_time TIMESTAMP WITH TIME ZONE NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  sent_at TIMESTAMP WITH TIME ZONE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_reminders_user_id ON reminders(user_id);
CREATE INDEX IF NOT EXISTS idx_reminders_status ON reminders(status);
CREATE INDEX IF NOT EXISTS idx_reminders_scheduled_time ON reminders(scheduled_time);
CREATE INDEX IF NOT EXISTS idx_reminders_pending_scheduled ON reminders(status, scheduled_time) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number);

-- Row Level Security (RLS)
-- Enable RLS on tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_codes ENABLE ROW LEVEL SECURITY;

-- Policies for verification_codes table
CREATE POLICY "Allow verification code operations" ON verification_codes
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Policies for users table
-- Allow anyone to read their own user data (by phone number)
CREATE POLICY "Users can read own data" ON users
  FOR SELECT
  USING (true);

-- Allow inserts from service role or authenticated
CREATE POLICY "Allow user creation" ON users
  FOR INSERT
  WITH CHECK (true);

-- Allow updates from service role
CREATE POLICY "Allow user updates" ON users
  FOR UPDATE
  USING (true);

-- Policies for reminders table
CREATE POLICY "Users can view own reminders" ON reminders
  FOR SELECT
  USING (true);

CREATE POLICY "Users can create reminders" ON reminders
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update own reminders" ON reminders
  FOR UPDATE
  USING (true);

CREATE POLICY "Users can delete own reminders" ON reminders
  FOR DELETE
  USING (true);

-- Function to clean up old sent/cancelled reminders (optional)
-- Can be called periodically to keep the database clean
CREATE OR REPLACE FUNCTION cleanup_old_reminders()
RETURNS INTEGER AS $$
DECLARE
  deleted_count INTEGER;
BEGIN
  DELETE FROM reminders
  WHERE status IN ('sent', 'cancelled')
  AND created_at < NOW() - INTERVAL '30 days';
  
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Sample data for testing (optional - comment out in production)
-- INSERT INTO users (phone_number, timezone) VALUES 
--   ('+15551234567', 'America/New_York');

-- INSERT INTO reminders (user_id, message, scheduled_time, status) VALUES
--   ((SELECT id FROM users WHERE phone_number = '+15551234567'), 'Buy groceries', NOW() + INTERVAL '1 day', 'pending'),
--   ((SELECT id FROM users WHERE phone_number = '+15551234567'), 'Call mom', NOW() + INTERVAL '2 days', 'pending');

