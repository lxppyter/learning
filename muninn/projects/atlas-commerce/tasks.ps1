# Atlas Commerce: every command the task pages show, in order.
# Run with: npm run projects -- atlas-commerce

# @gorev kurulum
# @adim hazirlik
New-Item -ItemType Directory -Force initdb, sql | Out-Null
Copy-Item .env.example .env

# @adim baslat
docker compose up -d --wait
docker compose exec -u root db chown postgres:postgres /archive /backups
# @kontrol surum
docker compose exec db psql -U postgres -d atlas -c "SELECT version();"
# @bekle /PostgreSQL 19\.\d+/
# @kontrol replikasyon-rolu
docker compose exec db psql -U postgres -d atlas -c "SELECT rolname, rolreplication FROM pg_roles WHERE rolname = 'replicator';"
# @bekle /replicator\s*\|\s*t/

# @gorev sema-ve-veri
# @adim sema
docker compose exec db psql -U postgres -d atlas -f /sql/01_schema.sql
# @adim veri
docker compose exec db psql -U postgres -d atlas -v n=200000 -f /sql/02_seed.sql
# @kontrol kisit hata
docker compose exec db psql -U postgres -d atlas -c "INSERT INTO payments (tenant_id, order_id, order_created_at, amount) VALUES (1, 1, now(), -5);"
# @bekle violates check constraint
# @kontrol budama
$ay = (Get-Date).AddMonths(-3)
$bas = $ay.ToString("yyyy-MM-01")
$son = $ay.AddMonths(1).ToString("yyyy-MM-01")
docker compose exec db psql -U postgres -d atlas -c "EXPLAIN SELECT count(*) FROM orders WHERE created_at >= '$bas' AND created_at < '$son';"
# @bekle /Seq Scan on orders_\d{4}_\d{2}/

# @gorev guvenlik
# @adim roller
docker compose exec db psql -U postgres -d atlas -f /sql/03_roles.sql
# @kontrol sema-yetkisi hata
docker compose exec db psql -U app_rw -d atlas -c "CREATE TABLE deneme(id int);"
# @bekle permission denied for schema public
# @kontrol kiraci-ayrimi
docker compose exec db psql -U app_rw -d atlas -c "SET app.tenant_id = 1" -c "SELECT count(*) AS baska_kiraci FROM orders WHERE tenant_id = 2" -c "SELECT count(DISTINCT tenant_id) AS gorunen_kiraci FROM orders" -c "RESET app.tenant_id" -c "SELECT count(*) AS kiracisiz FROM orders"
# @bekle /baska_kiraci\s*\n-+\n\s*0\n/
# @bekle /gorunen_kiraci\s*\n-+\n\s*1\n/
# @bekle /kiracisiz\s*\n-+\n\s*0\n/
# @kontrol rapor-rolu
docker compose exec db psql -U reporting_ro -d atlas -c "SELECT count(DISTINCT tenant_id) AS gorunen_kiraci FROM orders"
# @bekle /gorunen_kiraci\s*\n-+\n\s*3\n/
# @kontrol temp-tablo-hilesi
docker compose exec db psql -U app_rw -d atlas -c "CREATE TEMP TABLE audit_log (table_name text, op text, row_data jsonb)" -c "SET app.tenant_id = 1" -c "UPDATE orders SET status = 'paid' WHERE id = (SELECT min(id) FROM orders)" -c "SELECT count(*) AS sahte_tabloya_yazilan FROM pg_temp.audit_log"
# @bekle /sahte_tabloya_yazilan\s*\n-+\n\s*0\n/
# @kontrol denetim
docker compose exec db psql -U app_rw -d atlas -c "SET app.tenant_id = 1" -c "UPDATE orders SET status = 'paid' WHERE id = (SELECT min(id) FROM orders)"
docker compose exec db psql -U postgres -d atlas -c "SELECT op, changed_by, changed_at FROM audit_log ORDER BY id DESC LIMIT 1;"
# @bekle /UPDATE\s*\|\s*app_rw/

# @gorev yedekleme-ve-pitr
# @adim mantiksal-yedek
docker compose exec db pg_dump -U postgres -Fc -d atlas -f /backups/atlas.dump
docker compose exec db ls -lh /backups/atlas.dump
# @kontrol arsiv
docker compose exec db psql -U postgres -c "SELECT archived_count, last_archived_wal, failed_count, (last_failed_time IS NULL OR last_archived_time > last_failed_time) AS saglikli FROM pg_stat_archiver;"
# @bekle /\|\s*t\s*\n/
# @adim fiziksel-yedek
docker compose exec -u postgres db pg_basebackup -U postgres -D /backups/base -X stream -c fast
docker compose exec db ls /backups/base
# @adim saati-not-et
docker compose exec db psql -U postgres -d atlas -At -c "SELECT now()" | Set-Content hedef-saat.txt
docker compose exec db psql -U postgres -d atlas -At -c "SELECT count(*) FROM payments" | Set-Content odeme-sayisi.txt
Get-Content hedef-saat.txt, odeme-sayisi.txt
# @adim felaket
Get-Date -Format o | Set-Content felaket-zamani.txt
docker compose exec db psql -U postgres -d atlas -c "DROP TABLE payments;" -c "SELECT pg_switch_wal();"
# @adim geri-don
Start-Sleep -Seconds 5
$hedef = Get-Content hedef-saat.txt
docker compose exec -u postgres db bash -c "cp -a /backups/base /backups/restore && touch /backups/restore/recovery.signal"
@"
restore_command = 'cp /archive/%f %p'
recovery_target_time = '$hedef'
recovery_target_action = 'promote'
archive_mode = off
"@ -replace "`r", "" | docker compose exec -T -u postgres db bash -c "cat >> /backups/restore/postgresql.auto.conf"
docker compose --profile pitr up -d --wait pitr
docker compose logs pitr | Select-String "starting point-in-time recovery|recovery stopping before|selected new timeline|ready to accept"
# @bekle recovery stopping before
# @kontrol dogrula
$once = Get-Content odeme-sayisi.txt
$sonra = docker compose exec pitr psql -U postgres -d atlas -At -c "SELECT count(*) FROM payments"
"Silmeden önce: $once ödeme. Geri dönüşten sonra: $sonra ödeme."
if ($once -eq $sonra) { "Sayılar aynı: veri kaybı yok." } else { "Sayılar FARKLI." }
"RTO: {0:N0} saniye" -f ((Get-Date) - [datetime](Get-Content felaket-zamani.txt)).TotalSeconds
# @bekle Sayılar aynı
# @adim temizle
docker compose --profile pitr rm -sf pitr
docker compose exec -u postgres db rm -rf /backups/restore

# @gorev performans
# @adim hazirla
docker compose exec db psql -U postgres -d atlas -c "CREATE EXTENSION pg_stat_statements;"
# @adim once-olc
foreach ($q in 1..5) {
  docker compose exec db bash -c "rm -f /tmp/q${q}_once.*"
  docker compose exec -w /tmp db pgbench -U postgres -n -c 8 -T 20 -f /sql/q$q.sql -l --log-prefix=q${q}_once atlas | Select-String "^tps"
  docker compose exec -w /tmp db bash /sql/p95.sh q${q}_once
}
# @kontrol plan-once
docker compose exec db psql -U postgres -d atlas -c "EXPLAIN (ANALYZE, BUFFERS) SELECT count(*), sum(total) FROM orders WHERE tenant_id = 1 AND created_at >= now() - interval '30 days';"
# @bekle Seq Scan
# @adim indeks
docker compose exec db psql -U postgres -d atlas -c "CREATE INDEX ON orders (tenant_id, created_at) INCLUDE (total);" -c "VACUUM (ANALYZE) orders;"
# @adim sonra-olc
foreach ($q in 1..5) {
  docker compose exec db bash -c "rm -f /tmp/q${q}_sonra.*"
  docker compose exec -w /tmp db pgbench -U postgres -n -c 8 -T 20 -f /sql/q$q.sql -l --log-prefix=q${q}_sonra atlas | Select-String "^tps"
  docker compose exec -w /tmp db bash /sql/p95.sh q${q}_sonra
}
# @kontrol plan-sonra
docker compose exec db psql -U postgres -d atlas -c "EXPLAIN (ANALYZE, BUFFERS) SELECT count(*), sum(total) FROM orders WHERE tenant_id = 1 AND created_at >= now() - interval '30 days';"
# @bekle Index
# @kontrol en-pahali
docker compose exec db psql -U postgres -d atlas -c "SELECT calls, round(mean_exec_time::numeric, 2) AS ort_ms, left(query, 60) AS sorgu FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 5;"
# @kontrol kullanilmayan
docker compose exec db psql -U postgres -d atlas -c "SELECT s.relname, s.indexrelname, s.idx_scan FROM pg_stat_user_indexes s JOIN pg_index i ON i.indexrelid = s.indexrelid WHERE s.idx_scan = 0 AND NOT i.indisunique AND NOT i.indisprimary ORDER BY 1, 2;"
# @adim yazma-indeksli
docker compose exec db pgbench -U postgres -n -c 8 -T 20 -f /sql/w1.sql atlas | Select-String "^tps"
# @adim yazma-indekssiz
docker compose exec db psql -U postgres -d atlas -c "DROP INDEX orders_tenant_id_created_at_total_idx;"
docker compose exec db pgbench -U postgres -n -c 8 -T 20 -f /sql/w1.sql atlas | Select-String "^tps"
docker compose exec db psql -U postgres -d atlas -c "CREATE INDEX ON orders (tenant_id, created_at) INCLUDE (total);"

# @gorev replika-ve-failover
# @adim baslat
docker compose --profile replica up -d --wait replica
# @kontrol akis
docker compose exec db psql -U postgres -c "SELECT client_addr, state, sync_state FROM pg_stat_replication;"
# @bekle streaming
# @adim yazma-yuku arka
docker compose exec db pgbench -U postgres -n -c 8 -T 12 -f /sql/w1.sql atlas | Select-String "^tps"
# @kontrol gecikme
foreach ($i in 1..5) {
  docker compose exec db psql -U postgres -At -c "SELECT now()::time(0), state, replay_lag FROM pg_stat_replication;"
  Start-Sleep -Seconds 2
}
# @kontrol salt-okunur hata
docker compose exec replica psql -U postgres -d atlas -c "CREATE TABLE x(id int);"
# @bekle read-only transaction
# @kontrol failover
$bas = Get-Date
docker compose stop db
docker compose exec replica psql -U postgres -c "SELECT pg_promote();"
docker compose exec replica psql -U postgres -d atlas -c "SELECT pg_is_in_recovery();"
"Failover süresi: {0:N1} saniye" -f ((Get-Date) - $bas).TotalSeconds
# @bekle /pg_is_in_recovery\s*\n-+\n\s*f\n/
# @adim toparla
docker compose --profile replica rm -sf replica
docker volume rm "$((docker compose config --format json | ConvertFrom-Json).name)_replicadata"
docker compose up -d --wait db

# @gorev uc-ariza
# @adim kilidi-tut arka hata
docker compose exec db psql -U postgres -d atlas -c "BEGIN" -c "UPDATE customers SET email = email WHERE id = 1" -c "SELECT pg_sleep(600)"
# @bekle terminating connection due to administrator command
# @adim bekleyen arka
docker compose exec db psql -U postgres -d atlas -c "UPDATE customers SET email = email WHERE id = 1"
# @bekle UPDATE 1
# @kontrol teshis
docker compose exec db psql -U postgres -d atlas -c "SELECT pid, pg_blocking_pids(pid) AS bekledigi, state, left(query, 50) AS sorgu FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;"
# @bekle /\{\d+\}/
# @kontrol sonlandir
docker compose exec db psql -U postgres -d atlas -c "SELECT pid, pg_terminate_backend(pid) FROM pg_stat_activity WHERE pid IN (SELECT unnest(pg_blocking_pids(pid)) FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0);"
# @bekle /\|\s*t\s*\n/
# @adim kacak-sorgu arka hata
docker compose exec db psql -U postgres -d atlas -c "SELECT count(*) FROM orders a, orders b;"
# @bekle canceling statement due to user request
# @kontrol kacagi-bul
docker compose exec db psql -U postgres -d atlas -c "SELECT pid, now() - query_start AS sure, left(query, 45) AS sorgu FROM pg_stat_activity WHERE state = 'active' AND backend_type = 'client backend' AND pid <> pg_backend_pid() ORDER BY query_start LIMIT 1;"
# @bekle orders a, orders b
# @kontrol iptal
docker compose exec db psql -U postgres -d atlas -c "SELECT pid, pg_cancel_backend(pid) FROM pg_stat_activity WHERE state = 'active' AND backend_type = 'client backend' AND pid <> pg_backend_pid() AND query LIKE '%orders a, orders b%';"
# @bekle /\|\s*t\s*\n/
# @adim kalici-onlem
docker compose exec db psql -U postgres -d atlas -c "ALTER ROLE reporting_ro SET statement_timeout = '30s';"
# @adim sisme
$bolum = "orders_" + (Get-Date).AddMonths(-3).ToString("yyyy_MM")
$olc = "SELECT n_live_tup, n_dead_tup, pg_size_pretty(pg_total_relation_size('$bolum')) AS boyut FROM pg_stat_user_tables WHERE relname = '$bolum';"
docker compose exec db psql -U postgres -d atlas -c $olc
docker compose exec db psql -U postgres -d atlas -c "UPDATE $bolum SET status = status;"
docker compose exec db psql -U postgres -d atlas -c $olc
docker compose exec db psql -U postgres -d atlas -c "VACUUM $bolum;"
docker compose exec db psql -U postgres -d atlas -c $olc
