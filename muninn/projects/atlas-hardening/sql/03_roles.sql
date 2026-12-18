CREATE ROLE app_rw LOGIN;
CREATE ROLE reporting_ro LOGIN;
CREATE ROLE audit_reader LOGIN;

GRANT USAGE ON SCHEMA public TO app_rw, reporting_ro, audit_reader;
GRANT SELECT, INSERT, UPDATE, DELETE ON tenants, customers, orders, payments TO app_rw;
GRANT SELECT ON tenants, customers, orders, payments TO reporting_ro;
GRANT SELECT ON audit_log TO audit_reader;

-- Kiracı ayrımı: her oturum hangi kiracı olduğunu app.tenant_id ile söyler
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON orders
  USING (tenant_id = nullif(current_setting('app.tenant_id', true), '')::int);
-- Raporlar bütün mağazaları okur; yalnızca okur
CREATE POLICY reporting_all ON orders FOR SELECT TO reporting_ro
  USING (true);

-- Audit trigger'ı
CREATE FUNCTION audit_trg() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
-- search_path sabit: çağıran kendi geçici audit_log tablosunu araya sokamaz
SET search_path = pg_catalog, public, pg_temp AS $$
BEGIN
  INSERT INTO audit_log (table_name, op, row_data)
  VALUES (TG_TABLE_NAME, TG_OP, to_jsonb(COALESCE(NEW, OLD)));
  RETURN COALESCE(NEW, OLD);
END $$;

CREATE TRIGGER orders_audit
AFTER INSERT OR UPDATE OR DELETE ON orders
FOR EACH ROW EXECUTE FUNCTION audit_trg();
