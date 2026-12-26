BEGIN;

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_status') THEN
        CREATE TYPE order_status AS ENUM ('PENDING','SUCCESS','REFUND','FAILED');
    END IF;
END
$$;

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(100) NOT NULL,
  user_id INTEGER NOT NULL,
  ticket_id INTEGER NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(ticket_id) REFERENCES tickets(id),
  PRIMARY KEY(id)
);

CREATE TABLE IF NOT EXISTS order_details (
  id SERIAL NOT NULL,
  ticket_variant_id INTEGER NOT NULL,
  order_id VARCHAR(100) NOT NULL,
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  FOREIGN KEY(ticket_variant_id) REFERENCES ticket_variants(id),
  FOREIGN KEY(order_id) REFERENCES orders(id),
  PRIMARY KEY(id)
);


DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_refund_status') THEN
        CREATE TYPE order_refund_status AS ENUM ('PENDING','ACCEPT','REJECT');
    END IF;
END
$$;

CREATE TABLE IF NOT EXISTS order_refunds (
  id SERIAL NOT NULL,
  order_id VARCHAR(100) NOT NULL,
  status order_refund_status NOT NULL DEFAULT 'PENDING',
  reviewed_by INTEGER,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  PRIMARY KEY(id),
  FOREIGN KEY(order_id) REFERENCES orders(id),
  FOREIGN KEY(reviewed_by) REFERENCES users(id)
);

CREATE TRIGGER set_updated_at_orders
BEFORE UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_order_refunds
BEFORE UPDATE ON order_refunds
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_order_details
BEFORE UPDATE ON order_details
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

COMMIT;
