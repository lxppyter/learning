SET lock_timeout = '2s';
BEGIN;
DROP VIEW customers;
ALTER TABLE customers_v2 RENAME COLUMN email_address TO email;
ALTER TABLE customers_v2 RENAME TO customers;
COMMIT;
