CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name          VARCHAR(255) NOT NULL,
  phone         VARCHAR(50) NOT NULL DEFAULT '',
  company_name  VARCHAR(255) NOT NULL DEFAULT '',
  role          VARCHAR(50) NOT NULL DEFAULT 'user',
  balance       NUMERIC(12,2) NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);
