SET lock_timeout = '2s';
BEGIN;
DROP TRIGGER orders_dual_write ON orders;
DROP FUNCTION orders_dual_write();
ALTER TABLE orders DROP COLUMN amount;
ALTER TABLE orders RENAME COLUMN amount_new TO amount;
ALTER TABLE orders ALTER COLUMN amount SET NOT NULL;
COMMIT;
