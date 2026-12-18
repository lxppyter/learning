SET lock_timeout = '2s';
ALTER TABLE orders ADD COLUMN amount_new numeric(12,2);
CREATE FUNCTION orders_dual_write() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.amount_new := NEW.amount;   -- her yeni yazma iki kolona gider
  RETURN NEW;
END $$;
CREATE TRIGGER orders_dual_write BEFORE INSERT OR UPDATE OF amount ON orders
FOR EACH ROW EXECUTE FUNCTION orders_dual_write();
