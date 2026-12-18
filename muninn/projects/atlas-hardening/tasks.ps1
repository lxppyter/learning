# Atlas Sertleştirme: every command the task pages show, in order.
# Run with: npm run projects -- atlas-hardening

# @gorev kurulum
# @adim hazirlik
New-Item -ItemType Directory -Force sql, db, pgbackrest, docs | Out-Null
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
# @adim baslat
docker compose build --quiet db
docker compose up -d --wait db
# @adim veri
docker compose exec db psql -q -f /sql/01_schema.sql
docker compose exec db psql -q -v n=200000 -f /sql/02_seed.sql
docker compose exec db psql -q -f /sql/03_roles.sql
# @kontrol araclar
docker compose exec db bash -c "pgbackrest version && ps --version"
docker compose exec db psql -c "SELECT count(*) AS siparis FROM orders;" -c "SHOW archive_command;"
# @bekle pgBackRest

# @gorev pgbouncer
# @adim dogrudan arka
docker compose exec db pgbench -n -c 40 -T 20 -f /sql/q1.sql | Select-String "^tps|failed"
# @kontrol dogrudan-surec
Start-Sleep -Seconds 6
docker compose exec db psql -c "SELECT count(*) AS sunucu_sureci FROM pg_stat_activity WHERE backend_type = 'client backend' AND pid <> pg_backend_pid();"
# @adim yuk-bitsin
while ((docker compose exec db psql -Atc "SELECT count(*) FROM pg_stat_activity WHERE application_name = 'pgbench' AND state <> 'idle';") -ne '0') { Start-Sleep -Seconds 1 }
# @adim havuz
docker compose up -d pgbouncer
Start-Sleep -Seconds 3
docker compose logs pgbouncer --no-log-prefix | Select-String "Wrote authentication|listening on"
# @adim havuzdan arka
docker compose exec db pgbench -h pgbouncer -n -c 40 -T 20 -f /sql/q1.sql | Select-String "^tps|failed"
# @kontrol havuz-surec
Start-Sleep -Seconds 6
docker compose exec db psql -c "SELECT count(*) AS sunucu_sureci FROM pg_stat_activity WHERE backend_type = 'client backend' AND pid <> pg_backend_pid();"
# @adim havuz-bitsin
while ((docker compose exec db psql -Atc "SELECT count(*) FROM pg_stat_activity WHERE application_name = 'pgbench' AND state <> 'idle';") -ne '0') { Start-Sleep -Seconds 1 }
docker compose exec db psql -c "SELECT state, count(*) AS sunucu_sureci FROM pg_stat_activity WHERE application_name = 'pgbench' GROUP BY state;"
# @kontrol sizinti
docker compose restart pgbouncer
Start-Sleep -Seconds 2
docker compose exec db psql -h pgbouncer -c "SET app.tenant_id = '1';"
docker compose exec db psql -h pgbouncer -Atc "SELECT 'B istemcisi görüyor: app.tenant_id = ' || coalesce(nullif(current_setting('app.tenant_id', true), ''), '(boş)');"
# @bekle app.tenant_id = 1
# @kontrol set-local
docker compose restart pgbouncer
Start-Sleep -Seconds 2
docker compose exec db psql -h pgbouncer -c "BEGIN;" -c "SET LOCAL app.tenant_id = '2';" -c "SELECT current_setting('app.tenant_id') AS a_istemcisi;" -c "COMMIT;"
docker compose exec db psql -h pgbouncer -Atc "SELECT 'B istemcisi görüyor: app.tenant_id = ' || coalesce(nullif(current_setting('app.tenant_id', true), ''), '(boş)');"
# @bekle (boş)

# @gorev pgbackrest
# @adim stanza
docker compose exec -u postgres db pgbackrest --stanza=atlas --log-level-console=info stanza-create
# @kontrol denetim
docker compose exec -u postgres db pgbackrest --stanza=atlas --log-level-console=info check
# @bekle completed successfully
# @adim tam-yedek
$sure = Measure-Command { docker compose exec -u postgres db pgbackrest --stanza=atlas --type=full --log-level-console=info backup | Select-String "new backup label|backup size|completed successfully" | Out-Host }
"Tam yedek: {0:N1} saniye" -f $sure.TotalSeconds
# @kontrol bilgi
docker compose exec -u postgres db pgbackrest --stanza=atlas info
# @bekle full backup
# @adim saati-not-et
docker compose exec db psql -At -c "SELECT now()" | Set-Content hedef-saat.txt
docker compose exec db psql -At -c "SELECT count(*) FROM payments" | Set-Content odeme-sayisi.txt
Get-Content hedef-saat.txt, odeme-sayisi.txt
# @adim felaket
Get-Date -Format o | Set-Content felaket-zamani.txt
docker compose exec db psql -c "DROP TABLE payments;"
# @kontrol arsivlendi
$wal = docker compose exec db psql -Atc "SELECT pg_walfile_name(pg_switch_wal());"
while ((docker compose exec db psql -Atc "SELECT last_archived_wal FROM pg_stat_archiver;") -ne $wal) { Start-Sleep -Seconds 1 }
"Silme işlemini içeren WAL dosyası arşivde: $wal"
# @bekle arşivde
# @adim geri-don
$hedef = Get-Content hedef-saat.txt
docker compose stop db
docker compose --profile restore run --rm restore pgbackrest --stanza=atlas --delta --type=time "--target=$hedef" --target-action=promote --log-level-console=info restore
docker compose up -d --wait db
docker compose logs db --no-log-prefix | Select-String "starting point-in-time recovery|recovery stopping before|selected new timeline|ready to accept" | Select-Object -Last 4
# @bekle recovery stopping before
# @kontrol dogrula
$once = Get-Content odeme-sayisi.txt
$sonra = docker compose exec db psql -At -c "SELECT count(*) FROM payments"
"Silmeden önce: $once ödeme. Geri dönüşten sonra: $sonra ödeme."
if ($once -eq $sonra) { "Sayılar aynı: veri kaybı yok." } else { "Sayılar FARKLI." }
"RTO: {0:N0} saniye" -f ((Get-Date) - [datetime](Get-Content felaket-zamani.txt)).TotalSeconds
# @bekle Sayılar aynı

# @gorev plpgsql
# @adim kur
docker compose exec db psql -f /sql/10_rules.sql
# @kontrol stok hata
docker compose exec db psql -c "UPDATE stock SET qty = qty - 10 WHERE product_id = 1;"
# @bekle stok yetersiz
# @kontrol iptal
$satir = docker compose exec db psql -Atc "SELECT order_id || '|' || order_created_at FROM payments ORDER BY id LIMIT 1;"
$id, $zaman = $satir -split '\|'
docker compose exec db psql -c "CALL cancel_order($id, '$zaman');" -c "SELECT status FROM orders WHERE id = $id AND created_at = '$zaman';" -c "SELECT count(*) AS odeme FROM payments WHERE order_id = $id AND order_created_at = '$zaman';" -c "SELECT op, row_data->>'status' AS durum FROM audit_log ORDER BY id DESC LIMIT 1;"
# @bekle cancelled
# @kontrol bulunamadi hata
docker compose exec db psql -c "CALL cancel_order(-1, now());"
# @bekle bulunamadı
# @kontrol ay-sonu
$ay = (Get-Date).AddMonths(-1).ToString("yyyy-MM-01")
docker compose exec db psql -c "CALL close_month('$ay');" -c "CALL close_month('$ay');" -c "SELECT * FROM monthly_summary ORDER BY tenant_id;"
# @bekle (3 rows)

# @gorev linux-teshis
# @adim yuk arka
docker compose exec db pgbench -n -c 4 -T 20 -f /sql/q1.sql | Select-String "^tps|failed"
# @kontrol surecler
Start-Sleep -Seconds 4
docker compose exec db bash -c "ps -eo pid,pcpu,rss,cmd --sort=-pcpu | grep -E 'PID|postgres' | grep -v grep | head -14"
# @bekle checkpointer
# @kontrol disk
docker compose exec db bash -c "df -h /var/lib/postgresql && du -sh /var/lib/postgresql/19/docker/* | sort -h | tail -5"
# @kontrol top
docker compose exec db bash -c "top -b -n 1 | head -12"
# @kontrol pid-den-sorguya
$satir = docker compose exec db bash -c "ps -eo pid=,pcpu=,cmd= --sort=-pcpu | grep -m1 '[p]ostgres: postgres atlas'"
$surec = ($satir.Trim() -split '\s+')[0]
"En çok CPU kullanan bağlantı süreci: $surec"
docker compose exec db psql -c "SELECT pid, state, wait_event_type, left(query, 70) AS sorgu FROM pg_stat_activity WHERE pid = $surec;"
# @bekle (1 row)

# @gorev bitti-mi
# @kontrol son-durum
docker compose exec -u postgres db pgbackrest --stanza=atlas info
