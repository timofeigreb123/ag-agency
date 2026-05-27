CREATE TABLE IF NOT EXISTS consultations (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       VARCHAR(255) NOT NULL,
  phone      VARCHAR(50) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  message    TEXT NOT NULL DEFAULT '',
  status     VARCHAR(50) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT now()
);
