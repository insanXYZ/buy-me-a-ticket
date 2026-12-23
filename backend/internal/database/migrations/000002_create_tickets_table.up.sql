BEGIN;

CREATE TABLE IF NOT EXISTS ticket_categories (
  id SERIAL,
  name VARCHAR(20) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY(id)
);

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ticket_status') THEN
        CREATE TYPE ticket_status AS ENUM ('pending','accept','reject','take-down');
    END IF;
END
$$;

CREATE TABLE IF NOT EXISTS tickets (
  id SERIAL,
  user_id INTEGER NOT NULL,
  ticket_category_id INTEGER NOT NULL,
  status ticket_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  PRIMARY KEY(id),
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(ticket_category_id) REFERENCES ticket_categories(id)
);

CREATE TABLE IF NOT EXISTS ticket_details (
  id SERIAL,
  ticket_id INTEGER NOT NULL, 
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(255) NOT NULL,
  line_ups VARCHAR(30) ARRAY NOT NULL,
  event_date DATE NOT NULL,
  event_start_time TIME NOT NULL,
  event_end_time TIME NOT NULL,
  term_and_condition TEXT NOT NULL,
  image TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY(id),
  FOREIGN KEY(ticket_id) REFERENCES tickets(id)
);

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ticket_approval_status') THEN
        CREATE TYPE ticket_approval_status AS ENUM ('pending','accept','reject');
    END IF;
END
$$;

CREATE TABLE IF NOT EXISTS ticket_approvals (
  id SERIAL NOT NULL,
  ticket_id INTEGER NOT NULL,
  status ticket_approval_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY(ID),
  FOREIGN KEY(ticket_id) REFERENCES tickets(id)
);

CREATE TABLE IF NOT EXISTS ticket_approval_histories (
  id SERIAL NOT NULL,
  ticket_id INTEGER NOT NULL,
  ticket_approval_id INTEGER,
  from_status ticket_status NOT NULL,
  to_status ticket_status NOT NULL,
  reason TEXT NOT NULL,
  reviewed_by INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(ticket_id) REFERENCES tickets(id),
  FOREIGN KEY(ticket_approval_id) REFERENCES ticket_approvals(id)
);

CREATE TABLE IF NOT EXISTS ticket_variants (
  id SERIAL,
  ticket_id INTEGER,
  name VARCHAR(50) NOT NULL,
  price BIGINT NOT NULL DEFAULT 0,
  perks VARCHAR(10) ARRAY NOT NULL,
  quota INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY(id),
  FOREIGN KEY(ticket_id) REFERENCES tickets(id)
);

CREATE UNIQUE INDEX ON ticket_details(slug);

CREATE TRIGGER set_updated_at_tickets
BEFORE UPDATE ON tickets
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_ticket_details
BEFORE UPDATE ON ticket_details
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_ticket_variants
BEFORE UPDATE ON ticket_variants
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_ticket_variants
BEFORE UPDATE ON ticket_categories
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

COMMIT;
