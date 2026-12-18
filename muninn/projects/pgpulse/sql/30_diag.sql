-- now() bu sorgunun transaction'ının başladığı an; başka oturumlar o andan
-- sonra durum değiştirmiş olabilir. Gerçek saat için clock_timestamp().

-- 1) Bağlantılar: kim, hangi durumda
CREATE OR REPLACE VIEW dba.activity AS
SELECT state, wait_event_type, wait_event, count(*), max(clock_timestamp() - state_change) AS en_uzun
FROM pg_stat_activity WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3 ORDER BY 4 DESC;

-- 2) Kilit ağacı: kök = başkalarını bekletip kendisi beklemeyen
CREATE OR REPLACE VIEW dba.lock_tree AS
SELECT a.pid,
       pg_blocking_pids(a.pid) AS bekledigi,
       (SELECT count(*) FROM pg_stat_activity b WHERE a.pid = ANY (pg_blocking_pids(b.pid))) AS beklettigi,
       a.state, clock_timestamp() - a.xact_start AS tx_suresi, left(a.query, 60) AS sorgu
FROM pg_stat_activity a
WHERE cardinality(pg_blocking_pids(a.pid)) > 0
   OR a.pid IN (SELECT unnest(pg_blocking_pids(pid)) FROM pg_stat_activity)
ORDER BY beklettigi DESC;

-- 3) En ağır 10 sorgu
CREATE OR REPLACE VIEW dba.top_queries AS
SELECT calls, round(total_exec_time) AS toplam_ms, round(mean_exec_time::numeric, 2) AS ort_ms,
       left(query, 80) AS sorgu
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;

-- 4) Şişme adayı tablolar
CREATE OR REPLACE VIEW dba.bloat AS
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum,
       pg_size_pretty(pg_total_relation_size(relid)) AS boyut
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC LIMIT 10;
