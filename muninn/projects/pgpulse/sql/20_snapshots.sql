CREATE TABLE IF NOT EXISTS dba.health_history (
  taken_at timestamptz NOT NULL DEFAULT now(),
  check_name text, status text, value numeric
);
CREATE TABLE IF NOT EXISTS dba.size_history (
  taken_at timestamptz NOT NULL DEFAULT now(),
  db_bytes bigint
);

-- Collector bunu düzenli aralıkla çağırır; eski kayıtlar kendiliğinden silinir
CREATE OR REPLACE PROCEDURE dba.take_snapshot()
LANGUAGE sql AS $$
  INSERT INTO dba.health_history (check_name, status, value)
    SELECT check_name, status, value FROM dba.health;
  INSERT INTO dba.size_history (db_bytes) VALUES (pg_database_size(current_database()));
  DELETE FROM dba.health_history WHERE taken_at < now() - interval '30 days';
  DELETE FROM dba.size_history  WHERE taken_at < now() - interval '90 days';
$$;
