BEGIN;
DROP TABLE IF EXISTS ticket_approval_histories;
DROP TABLE IF EXISTS ticket_approvals;
DROP TABLE IF EXISTS ticket_variants;
DROP TABLE IF EXISTS ticket_details;
DROP TABLE IF EXISTS tickets;
DROP TABLE IF EXISTS ticket_categories;

DROP TYPE IF EXISTS ticket_approval_status;
DROP TYPE IF EXISTS ticket_status;
COMMIT;
