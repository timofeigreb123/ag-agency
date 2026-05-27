CREATE TABLE IF NOT EXISTS cases (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url   TEXT NOT NULL DEFAULT '',
  category    VARCHAR(100) NOT NULL DEFAULT '',
  results     JSONB NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);
