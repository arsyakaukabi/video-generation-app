-- SQLite-compatible schema (UUID as TEXT, JSONB as TEXT, CURRENT_TIMESTAMP compatible)
CREATE TABLE IF NOT EXISTS video_jobs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL DEFAULT 'default-user',
  mode TEXT NOT NULL CHECK (mode IN ('basic', 'pro', 'storyboard', 'duplicate')),
  status TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('processing', 'succeeded', 'failed')),
  product_name TEXT NOT NULL,
  description TEXT,
  duration_seconds INTEGER,
  aspect_ratio TEXT CHECK (aspect_ratio IN ('9:16', '1:1', '16:9')),
  thumbnail_url TEXT,
  video_url TEXT,
  raw_params TEXT NOT NULL,
  external_job_id TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_video_jobs_user ON video_jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_video_jobs_status ON video_jobs(status);
CREATE INDEX IF NOT EXISTS idx_video_jobs_created ON video_jobs(created_at DESC);
