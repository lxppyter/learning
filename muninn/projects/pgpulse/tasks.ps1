# pgPulse: every command the task pages show, in order.
# Run with: npm run projects -- pgpulse

# @gorev kurulum
# @adim hazirlik
New-Item -ItemType Directory -Force sql, runbooks, incidents, benchmarks, reports | Out-Null
Copy-Item .env.example .env
# @adim baslat
docker compose up -d --wait db
# @adim veri
docker compose exec db psql -v n=1000000 -f /work/sql/00_seed.sql
docker compose exec db psql -c "CREATE INDEX ON orders (customer_id);"
docker compose exec db psql -c "CREATE EXTENSION pg_stat_statements;" -c "CREATE EXTENSION pgstattuple;"
# @kontrol uzantilar
docker compose exec db psql -c "SELECT extname, extversion FROM pg_extension ORDER BY 1;" -c "SHOW max_connections;"
# @bekle pgstattuple
# @bekle pg_stat_statements

# @gorev saglik-kontrolleri
# @adim kur
docker compose exec db psql -f /work/sql/10_health.sql
# @kontrol ilk-bakis
docker compose exec db psql -c "SELECT check_name, status, value, warn, crit FROM dba.health;"
# @bekle (12 rows)
# @adim isinma
docker compose exec db pgbench -n -c 8 -T 10 -f /work/sql/load.sql | Select-String "^tps|failed"
# @kontrol yukten-sonra
docker compose exec db psql -c "SELECT check_name, status, value FROM dba.health WHERE check_name IN ('cache_hit_pct', 'unused_indexes');"

# @gorev gecmis
# @adim kur
docker compose exec db psql -f /work/sql/20_snapshots.sql
# @adim toplayici
docker compose up -d collector
# @kontrol birikti
Start-Sleep -Seconds 25
docker compose exec db psql -c "SELECT date_trunc('second', taken_at) AS an, count(*) AS kontrol FROM dba.health_history GROUP BY 1 ORDER BY 1;" -c "SELECT count(*) AS boyut_kaydi FROM dba.size_history;"
# @bekle /\|\s+12\n/

# @gorev teshis-sorgulari
# @adim kur
docker compose exec db psql -f /work/sql/30_diag.sql
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 15 -f /work/sql/load.sql | Select-String "^tps|failed"
# @kontrol baglantilar
docker compose exec db psql -c "SELECT * FROM dba.activity;"
# @kontrol agir-sorgular
docker compose exec db psql -c "SELECT * FROM dba.top_queries LIMIT 5;"
# @kontrol sisme-adaylari
docker compose exec db psql -c "SELECT * FROM dba.bloat LIMIT 5;"
# @kontrol kilit-agaci
docker compose exec db psql -c "SELECT * FROM dba.lock_tree;"
# @bekle (0 rows)

# @gorev baglanti-ve-kilit
# @adim kalabalik arka
docker compose exec db pgbench -n -c 45 -T 15 -f /work/sql/load.sql | Select-String "^tps|failed"
# @kontrol kirmizi
docker compose exec db psql -c "SELECT check_name, status, value, crit FROM dba.health WHERE status <> 'OK';"
# @bekle /connections_pct\s*\|\s*CRIT/
# @kontrol fazlasi hata
docker compose exec db pgbench -n -c 10 -T 5 -f /work/sql/load.sql
# @bekle too many clients already
# @adim yuk-bitsin
Start-Sleep -Seconds 15
# @adim pencere-1 arka hata
docker compose exec db psql -c "BEGIN" -c "UPDATE orders SET note = note WHERE id = 1" -c "SELECT pg_sleep(600)"
# @bekle terminating connection due to administrator command
# @adim pencere-2 arka
docker compose exec db psql -c "UPDATE orders SET note = 'x' WHERE id = 1"
# @bekle UPDATE 1
# @adim pencere-3 arka
docker compose exec db psql -c "UPDATE orders SET note = 'y' WHERE id = 1"
# @bekle UPDATE 1
# @kontrol agac
docker compose exec db psql -c "SELECT pid, bekledigi, beklettigi, state, tx_suresi, sorgu FROM dba.lock_tree;" -c "SELECT check_name, status, value FROM dba.health WHERE check_name = 'blocked_sessions';"
# @bekle /blocked_sessions\s*\|\s*WARN/
# @kontrol kok
docker compose exec db psql -c "SELECT pid, pg_terminate_backend(pid) FROM dba.lock_tree WHERE cardinality(bekledigi) = 0 AND beklettigi > 0;"
# @bekle /\|\s*t\s*\n/
# @kontrol cozuldu
Start-Sleep -Seconds 1
docker compose exec db psql -c "SELECT check_name, status, value FROM dba.health WHERE check_name = 'blocked_sessions';"
# @bekle /blocked_sessions\s*\|\s*OK/

# @gorev sisme-ve-idle
# @kontrol once
docker compose exec db psql -c "SELECT pg_size_pretty(table_len) AS boyut, tuple_percent AS canli_pct, dead_tuple_percent AS olu_pct, free_percent AS bos_pct FROM pgstattuple('orders');"
# @adim guncelle
docker compose exec db psql -c "UPDATE orders SET note = note WHERE id % 2 = 0;"
# @kontrol guncellemeden-sonra
docker compose exec db psql -c "SELECT pg_size_pretty(table_len) AS boyut, tuple_percent AS canli_pct, dead_tuple_percent AS olu_pct, free_percent AS bos_pct FROM pgstattuple('orders');"
# @adim vacuum
docker compose exec db psql -c "VACUUM (VERBOSE) orders;"
# @kontrol vacuumdan-sonra
docker compose exec db psql -c "SELECT pg_size_pretty(table_len) AS boyut, tuple_percent AS canli_pct, dead_tuple_percent AS olu_pct, free_percent AS bos_pct FROM pgstattuple('orders');"
# @adim bosta-bekleyen arka
docker compose exec -T db bash -c "(echo 'BEGIN; SELECT pg_current_xact_id();'; sleep 150) | psql"
# @adim yeniden-guncelle
docker compose exec db psql -c "UPDATE orders SET note = note WHERE id % 2 = 0;"
# @kontrol silinemiyor
docker compose exec db psql -c "VACUUM (VERBOSE) orders;"
# @bekle /are dead but not yet removable/
# @kontrol uyari
Start-Sleep -Seconds 60
docker compose exec db psql -c "SELECT check_name, status, value FROM dba.health WHERE check_name IN ('idle_in_tx_sec', 'longest_tx_sec', 'max_dead_tuple_pct');"
# @bekle /idle_in_tx_sec\s*\|\s*WARN/
# @adim kapat
docker compose exec db psql -c "SELECT pid, pg_terminate_backend(pid) FROM pg_stat_activity WHERE state = 'idle in transaction';"
# @kontrol silindi
docker compose exec db psql -c "VACUUM (VERBOSE) orders;"
# @adim kalici-onlem
docker compose exec db psql -c "ALTER DATABASE shop SET idle_in_transaction_session_timeout = '5min';"

# @gorev sequence-ve-kapasite
# @kontrol uyari
docker compose exec db psql -c "CREATE SEQUENCE kucuk_seq MAXVALUE 100;" -c "SELECT setval('kucuk_seq', 80);" -c "SELECT check_name, status, value FROM dba.health WHERE check_name = 'max_sequence_used_pct';"
# @bekle /max_sequence_used_pct\s*\|\s*WARN/
# @kontrol kritik
docker compose exec db psql -c "SELECT setval('kucuk_seq', 95);" -c "SELECT check_name, status, value FROM dba.health WHERE check_name = 'max_sequence_used_pct';"
# @bekle /max_sequence_used_pct\s*\|\s*CRIT/
# @kontrol doldu hata
docker compose exec db psql -c "SELECT nextval('kucuk_seq') FROM generate_series(1, 10);"
# @bekle reached maximum value of sequence
# @adim duzelt
docker compose exec db psql -c "ALTER SEQUENCE kucuk_seq MAXVALUE 1000000;" -c "SELECT check_name, status, value FROM dba.health WHERE check_name = 'max_sequence_used_pct';"
# @kontrol buyume
docker compose exec db psql -c "SELECT count(*) AS goruntu, min(taken_at)::time(0) AS ilk, max(taken_at)::time(0) AS son, pg_size_pretty(regr_slope(db_bytes, extract(epoch FROM taken_at) / 86400)::bigint) AS gunluk_buyume, pg_size_pretty(max(db_bytes)) AS simdi FROM dba.size_history;"
# @kontrol geriye-donuk-test
docker compose exec db psql -c "WITH egitim AS (SELECT regr_slope(db_bytes, extract(epoch FROM taken_at)) AS egim, regr_intercept(db_bytes, extract(epoch FROM taken_at)) AS kesim FROM dba.size_history WHERE taken_at < (SELECT max(taken_at) FROM dba.size_history)), son AS (SELECT taken_at, db_bytes FROM dba.size_history ORDER BY taken_at DESC LIMIT 1) SELECT pg_size_pretty((kesim + egim * extract(epoch FROM taken_at))::bigint) AS tahmin, pg_size_pretty(db_bytes) AS gercek, round((100 * ((kesim + egim * extract(epoch FROM taken_at)) - db_bytes) / db_bytes)::numeric, 1) AS sapma_pct FROM egitim, son;"

# @gorev gunluk-rapor
# @kontrol rapor
$sure = Measure-Command { docker compose exec db psql -o /work/reports/daily-health.txt -c "SELECT * FROM dba.health" -c "SELECT * FROM dba.top_queries" -c "SELECT * FROM dba.bloat" }
"Rapor {0:N1} saniyede yazıldı: {1} satır" -f $sure.TotalSeconds, (Get-Content reports/daily-health.txt).Count
# @bekle saniyede yazıldı
# @kontrol kirmizi-gecmis
docker compose exec db psql -c "SELECT check_name, count(*) AS crit_goruntu FROM dba.health_history WHERE status = 'CRIT' GROUP BY 1 ORDER BY 1;"

# @gorev bitti-mi
# @adim normal-yuk
docker compose exec db pgbench -n -c 8 -T 40 -f /work/sql/load.sql | Select-String "^tps|failed"
# @kontrol kirmizi-yok
docker compose exec db psql -c "SELECT count(*) AS goruntu, count(*) FILTER (WHERE status = 'CRIT') AS crit FROM dba.health_history WHERE taken_at > now() - interval '40 seconds';"
# @bekle /\|\s+0\n/
# @kontrol temizlik
docker compose exec db psql -c "SELECT count(*) AS kalan_bosta FROM pg_stat_activity WHERE state = 'idle in transaction';" -c "SHOW idle_in_transaction_session_timeout;"
