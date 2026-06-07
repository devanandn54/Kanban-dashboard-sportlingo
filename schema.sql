-- ============================================================
-- Next Play Board — Supabase SQL Schema
-- Run this in your Supabase project's SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── Tasks ────────────────────────────────────────────────────
CREATE TABLE tasks (
  id          uuid        DEFAULT uuid_generate_v4() PRIMARY KEY,
  title       text        NOT NULL,
  description text,
  status      text        NOT NULL DEFAULT 'todo'
              CHECK (status IN ('todo','in_progress','in_review','done')),
  priority    text        NOT NULL DEFAULT 'normal'
              CHECK (priority IN ('low','normal','high')),
  due_date    date,
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  assignees   uuid[]      DEFAULT '{}',
  labels      text[]      DEFAULT '{}',
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- ── Comments ─────────────────────────────────────────────────
CREATE TABLE comments (
  id          uuid        DEFAULT uuid_generate_v4() PRIMARY KEY,
  task_id     uuid        NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body        text        NOT NULL,
  created_at  timestamptz DEFAULT now()
);

-- ── Activity Log ─────────────────────────────────────────────
CREATE TABLE activity_log (
  id          uuid        DEFAULT uuid_generate_v4() PRIMARY KEY,
  task_id     uuid        NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  action      text        NOT NULL,
  from_value  text,
  to_value    text,
  created_at  timestamptz DEFAULT now()
);

-- ── Team Members ─────────────────────────────────────────────
CREATE TABLE team_members (
  id          uuid        DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        text        NOT NULL,
  color       text        NOT NULL DEFAULT 'a',
  created_at  timestamptz DEFAULT now()
);

-- ── Row Level Security ────────────────────────────────────────
ALTER TABLE tasks        ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments     ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own tasks"
  ON tasks FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own comments"
  ON comments FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own activity"
  ON activity_log FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own team"
  ON team_members FOR ALL USING (auth.uid() = user_id);

-- ── updated_at trigger ────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Done! ─────────────────────────────────────────────────────
-- Remember to enable Anonymous sign-ins in:
-- Supabase Dashboard > Authentication > Providers > Anonymous
