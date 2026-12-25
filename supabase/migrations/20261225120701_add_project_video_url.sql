/*
# Add video_url to projects

1. Modified Tables
- `projects`: new nullable column `video_url` (text) — link to the rendered video
  file. Empty while a project is still a draft or generating.

2. Security
- No changes: the existing table-level grants and owner-scoped RLS policies
  already cover the new column.
*/

ALTER TABLE projects ADD COLUMN IF NOT EXISTS video_url text;
