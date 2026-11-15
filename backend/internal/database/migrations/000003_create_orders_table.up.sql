BEGIN;

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL NOT NULL,
  user_id INTEGER NOT NULL,
  ticket_id INTEGER NOT NULL,
  status VARCHAR(10) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(ticket_id) REFERENCES tickets(id),
  PRIMARY KEY(id)
);

CREATE TABLE IF NOT EXISTS order_details (
  id SERIAL NOT NULL,
  ticket_variant_id INTEGER NOT NULL,
  order_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  FOREIGN KEY(ticket_variant_id) REFERENCES ticket_variants(id),
  FOREIGN KEY(order_id) REFERENCES orders(id),
  PRIMARY KEY(id)
);

CREATE TABLE IF NOT EXISTS order_buyers (
  id SERIAL NOT NULL,
  name VARCHAR(25) NOT NULL,
  email VARCHAR(25) NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  user_id INTEGER NOT NULL,
  order_id INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(order_id) REFERENCES orders(id),
  PRIMARY KEY(id)
);

CREATE TRIGGER set_updated_at_orders
BEFORE UPDATE ON orders
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_order_details
BEFORE UPDATE ON order_details
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updated_at_order_buyers
BEFORE UPDATE ON order_buyers
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

COMMIT;
