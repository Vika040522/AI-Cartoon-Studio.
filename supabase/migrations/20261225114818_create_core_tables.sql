/*
# AI Cartoon Studio — core tables

1. New Tables
- `projects` — user's cartoon or series projects: title, kind (cartoon/series),
  synopsis, visual style, status (draft/generating/ready), generation progress 0-100.
- `episodes` — series episodes belonging to a project: number, title, synopsis,
  status, duration.
- `characters` — AI-generated characters owned by a user, optionally linked to a
  project: name, role, description, appearance prompt, assigned voice, image url.

2. Security
- RLS enabled on all three tables, owner-scoped via auth.uid().
- Grants only to `authenticated` (the app requires sign-in).
- `episodes` and `characters` are scoped through the owning project where linked;
  characters without a project are scoped by their own user_id.
- user_id columns default to auth.uid() so client inserts may omit them.
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  kind text NOT NULL DEFAULT 'cartoon' CHECK (kind IN ('cartoon', 'series')),
  synopsis text NOT NULL DEFAULT '',
  style text NOT NULL DEFAULT '3d',
  language text NOT NULL DEFAULT 'ru',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'generating', 'ready')),
  progress integer NOT NULL DEFAULT 0,
  poster_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS episodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  number integer NOT NULL,
  title text NOT NULL,
  synopsis text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'generating', 'ready')),
  duration_sec integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS characters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  appearance text NOT NULL DEFAULT '',
  voice_id text NOT NULL DEFAULT '',
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS projects_user_idx ON projects (user_id);
CREATE INDEX IF NOT EXISTS episodes_project_idx ON episodes (project_id);
CREATE INDEX IF NOT EXISTS characters_user_idx ON characters (user_id);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON episodes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON characters TO authenticated;

DROP POLICY IF EXISTS "select_own_projects" ON projects;
CREATE POLICY "select_own_projects" ON projects FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_projects" ON projects;
CREATE POLICY "insert_own_projects" ON projects FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_projects" ON projects;
CREATE POLICY "update_own_projects" ON projects FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_projects" ON projects;
CREATE POLICY "delete_own_projects" ON projects FOR DELETE
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "select_own_episodes" ON episodes;
CREATE POLICY "select_own_episodes" ON episodes FOR SELECT
TO authenticated USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = episodes.project_id AND projects.user_id = auth.uid())
);

DROP POLICY IF EXISTS "insert_own_episodes" ON episodes;
CREATE POLICY "insert_own_episodes" ON episodes FOR INSERT
TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = episodes.project_id AND projects.user_id = auth.uid())
);

DROP POLICY IF EXISTS "update_own_episodes" ON episodes;
CREATE POLICY "update_own_episodes" ON episodes FOR UPDATE
TO authenticated USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = episodes.project_id AND projects.user_id = auth.uid())
);

DROP POLICY IF EXISTS "delete_own_episodes" ON episodes;
CREATE POLICY "delete_own_episodes" ON episodes FOR DELETE
TO authenticated USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = episodes.project_id AND projects.user_id = auth.uid())
);

DROP POLICY IF EXISTS "select_own_characters" ON characters;
CREATE POLICY "select_own_characters" ON characters FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_characters" ON characters;
CREATE POLICY "insert_own_characters" ON characters FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_characters" ON characters;
CREATE POLICY "update_own_characters" ON characters FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_characters" ON characters;
CREATE POLICY "delete_own_characters" ON characters FOR DELETE
TO authenticated USING (auth.uid() = user_id);
