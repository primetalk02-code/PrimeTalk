-- Add current_lesson_id column to profiles, referencing lessons table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS current_lesson_id UUID REFERENCES lessons(id) ON DELETE SET NULL;

-- Ensure the lessons table has a 'standby' status (if status is an enum, alter the enum; if text, you can just insert 'standby' later)
-- If status is enum, run:
-- ALTER TYPE lesson_status ADD VALUE IF NOT EXISTS 'standby';
-- Otherwise, no action needed.