CREATE TABLE IF NOT EXISTS orders (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id    UUID NOT NULL REFERENCES services(id),
  status        VARCHAR(50) NOT NULL DEFAULT 'pending',
  amount        NUMERIC(12,2) NOT NULL,
  comment       TEXT,
  admin_comment TEXT,
  created_at    TIMESTAMPTZ DEFAULT now(),
  updated_at    TIMESTAMPTZ DEFAULT now()
);
