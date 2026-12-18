CREATE SCHEMA IF NOT EXISTS dba;

-- Her satır bir kontrol: değer, uyarı ve kritik eşiği, eşiğin gerekçesi
CREATE OR REPLACE VIEW dba.health AS
WITH m (check_name, value, warn, crit, low_is_bad, note) AS (
  SELECT 'cache_hit_pct',
         round(100.0 * sum(blks_hit) / nullif(sum(blks_hit + blks_read), 0), 2),
         99, 95, true, 'OLTP için %99 altı, sık diske gidildiğini gösterir'
  FROM pg_stat_database
  UNION ALL
  SELECT 'connections_pct',
         round(100.0 * count(*) / current_setting('max_connections')::int, 1),
         70, 90, false, '%90 üstünde yeni bağlantılar reddedilmeye yaklaşır'
  FROM pg_stat_activity WHERE backend_type = 'client backend'
  UNION ALL
  SELECT 'replication_lag_sec',
         coalesce(max(extract(epoch FROM replay_lag)), 0)::numeric(10,1),
         5, 30, false, 'replika yoksa 0'
  FROM pg_stat_replication
  UNION ALL
  SELECT 'max_dead_tuple_pct',
         coalesce(max(round(100.0 * n_dead_tup / nullif(n_live_tup + n_dead_tup, 0), 1)), 0),
         10, 20, false, 'autovacuum geride kalıyor olabilir'
  FROM pg_stat_user_tables WHERE n_live_tup + n_dead_tup > 10000
  UNION ALL
  SELECT 'xid_age_million',
         round(max(age(datfrozenxid)) / 1e6, 1),
         200, 1000, false, '200M, autovacuum_freeze_max_age varsayılanı'
  FROM pg_database
  UNION ALL
  SELECT 'max_sequence_used_pct',
         coalesce(max(round(100.0 * last_value / max_value, 2)), 0),
         75, 90, false, 'sequence dolarsa INSERT durur'
  FROM pg_sequences WHERE last_value IS NOT NULL
  UNION ALL
  SELECT 'longest_tx_sec',
         coalesce(max(extract(epoch FROM clock_timestamp() - xact_start)), 0)::numeric(10,0),
         300, 1800, false, 'uzun transaction vacuum''u engeller'
  FROM pg_stat_activity WHERE xact_start IS NOT NULL AND pid <> pg_backend_pid()
  UNION ALL
  SELECT 'idle_in_tx_sec',
         coalesce(max(extract(epoch FROM clock_timestamp() - state_change)), 0)::numeric(10,0),
         60, 300, false, 'açık bırakılmış transaction'
  FROM pg_stat_activity WHERE state = 'idle in transaction'
  UNION ALL
  SELECT 'blocked_sessions',
         count(*), 1, 5, false, 'kilit bekleyen oturum sayısı'
  FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0
  UNION ALL
  SELECT 'invalid_indexes',
         count(*), 1, 1, false, 'yarım kalmış CREATE INDEX CONCURRENTLY'
  FROM pg_index WHERE NOT indisvalid
  UNION ALL
  SELECT 'unused_indexes',
         count(*), 1, 1000, false, 'hiç okunmayan ama yazmayı yavaşlatan index'
  FROM pg_stat_user_indexes s JOIN pg_index i USING (indexrelid)
  WHERE s.idx_scan = 0 AND NOT i.indisunique AND NOT i.indisprimary
  UNION ALL
  SELECT 'wal_archive_age_min',
         coalesce(round(extract(epoch FROM now() - last_archived_time) / 60), 0),
         60, 1440, false, 'arşiv kapalıysa 0'
  FROM pg_stat_archiver
)
SELECT check_name,
       CASE WHEN low_is_bad  AND value <  crit THEN 'CRIT'
            WHEN low_is_bad  AND value <  warn THEN 'WARN'
            WHEN NOT low_is_bad AND value >= crit THEN 'CRIT'
            WHEN NOT low_is_bad AND value >= warn THEN 'WARN'
            ELSE 'OK' END AS status,
       value, warn, crit, note
FROM m;
