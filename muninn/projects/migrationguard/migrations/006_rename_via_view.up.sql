SET lock_timeout = '2s';
BEGIN;
ALTER TABLE customers RENAME TO customers_v2;
ALTER TABLE customers_v2 RENAME COLUMN email TO email_address;
-- Eski kod eski adla çalışmaya devam eder; basit view üzerinden yazma da olur
CREATE VIEW customers AS SELECT id, email_address AS email FROM customers_v2;
COMMIT;
