# Upgrade Lab: every command the task pages show, in order.
# Run with: npm run projects -- upgrade-lab

# @gorev kurulum
# @adim hazirlik
New-Item -ItemType Directory -Force sql, upgrade, backups, docs | Out-Null
Copy-Item .env.example .env
# @adim baslat
docker compose up -d --wait pg16 pg19
# @adim izin
docker compose exec -u root pg16 chown postgres:postgres /upg
# @adim veri
docker compose exec pg16 psql -v n=1000000 -f /work/sql/00_seed.sql
docker compose exec pg16 psql -c "CREATE INDEX ON orders (customer_id);"
# @kontrol surumler
docker compose exec pg16 psql -Atc "SELECT 'pg16: ' || version();"
docker compose exec pg19 psql -Atc "SELECT 'pg19: ' || version();"
# @bekle /PostgreSQL 16/
# @bekle /PostgreSQL 19/
# @kontrol dogrulama
docker compose exec pg16 psql -f /work/sql/verify.sql
# @bekle orders_sum

# @gorev on-kontrol
# @kontrol eklentiler
docker compose exec pg16 psql -c "SELECT extname, extversion FROM pg_extension;"
$liste = docker compose exec pg16 psql -Atc "SELECT string_agg(quote_literal(extname), ',') FROM pg_extension;"
docker compose exec pg19 psql -c "SELECT name, default_version FROM pg_available_extensions WHERE name IN ($liste);"
# @adim yedek
docker compose exec pg16 pg_dump -Fc -f /work/backups/shop_16.dump
"{0:N1} MB" -f ((Get-Item backups/shop_16.dump).Length / 1MB)
# @kontrol yedek-icerigi
docker compose exec pg16 pg_restore -l /work/backups/shop_16.dump | Select-String "TABLE DATA|SEQUENCE SET|INDEX"
# @bekle TABLE DATA public orders

# @gorev pg-dump
# @adim once
docker compose exec pg16 psql -f /work/sql/verify.sql -o /work/before_A.txt
# @adim tasi
$sw = [Diagnostics.Stopwatch]::StartNew()
docker compose exec pg19 bash -c "pg_dumpall -h pg16 --roles-only | psql -q -d postgres"
docker compose exec pg19 bash -c "pg_dump -h pg16 -d shop -Fc -f /tmp/shop.dump"
docker compose exec pg19 bash -c "createdb shop && pg_restore -d shop -j 4 /tmp/shop.dump"
docker compose exec pg19 psql -d shop -c "ANALYZE;"
"Kesinti: {0:N1} saniye" -f $sw.Elapsed.TotalSeconds
# @bekle Kesinti:
# @kontrol karsilastir
docker compose exec pg19 psql -d shop -f /work/sql/verify.sql -o /work/after_A.txt
$fark = Compare-Object (Get-Content before_A.txt) (Get-Content after_A.txt)
if ($fark) { $fark } else { "before_A.txt ve after_A.txt aynı" }
Get-Content after_A.txt
# @bekle before_A.txt ve after_A.txt aynı
# @adim temizle
docker compose exec pg19 dropdb shop

# @gorev pg-upgrade-hazirlik
# @adim imaj
docker compose --profile upgrade build --quiet upgrade
docker compose --profile upgrade run --rm upgrade ls /usr/lib/postgresql
# @adim durdur
docker compose exec pg16 psql -f /work/sql/verify.sql -o /work/before_B.txt
docker compose stop pg16
# @adim initdb
docker compose --profile upgrade run --rm upgrade /usr/lib/postgresql/19/bin/initdb -D /upg/new -U postgres --no-data-checksums
# @kontrol uyumluluk
docker compose --profile upgrade run --rm upgrade bash -c 'export B=/usr/lib/postgresql/16/bin NB=/usr/lib/postgresql/19/bin; $NB/pg_upgrade -b $B -B $NB -d /upg/old -D /upg/new -U postgres --check'
# @bekle Clusters are compatible

# @gorev pg-upgrade
# @adim kopya
docker compose --profile upgrade run --rm upgrade bash -c 'export B=/usr/lib/postgresql/16/bin NB=/usr/lib/postgresql/19/bin; time $NB/pg_upgrade -b $B -B $NB -d /upg/old -D /upg/new -U postgres --copy'
# @bekle Upgrade Complete
# @kontrol disk-kopya
docker compose --profile upgrade run --rm upgrade du -sh /upg/old/base /upg/new/base
# @kontrol eski-saglam
docker compose up -d --wait pg16
docker compose exec pg16 psql -Atc "SELECT 'pg16 hâlâ açılıyor: ' || count(*) || ' sipariş' FROM orders;"
docker compose stop pg16
# @bekle pg16 hâlâ açılıyor
# @adim sifirla
docker compose --profile upgrade run --rm upgrade bash -c 'rm -rf /upg/new && /usr/lib/postgresql/19/bin/initdb -D /upg/new -U postgres --no-data-checksums > /dev/null && echo yeni bos kume hazir'
# @adim link
docker compose --profile upgrade run --rm upgrade bash -c 'export B=/usr/lib/postgresql/16/bin NB=/usr/lib/postgresql/19/bin; time $NB/pg_upgrade -b $B -B $NB -d /upg/old -D /upg/new -U postgres --link'
# @bekle Upgrade Complete
# @kontrol disk-link
docker compose --profile upgrade run --rm upgrade du -sh /upg/old/base /upg/new/base
# @adim yeni-kume
docker compose --profile upgrade run --rm upgrade bash -c 'NB=/usr/lib/postgresql/19/bin; cp /upg/old/pg_hba.conf /upg/new/ && $NB/pg_ctl -D /upg/new -l /upg/new.log -w start && $NB/vacuumdb --all --analyze-in-stages --missing-stats-only && $NB/vacuumdb --all --analyze-only && $NB/psql -d shop -f /work/sql/verify.sql -o /work/after_B.txt && $NB/pg_ctl -D /upg/new -w stop'
# @kontrol karsilastir
$fark = Compare-Object (Get-Content before_B.txt) (Get-Content after_B.txt)
if ($fark) { $fark } else { "before_B.txt ve after_B.txt aynı" }
# @bekle before_B.txt ve after_B.txt aynı

# @gorev geri-donus
# @kontrol eski-acilmiyor hata
docker compose up -d --wait pg16
# @kontrol neden
docker compose logs pg16 --tail 3 --no-log-prefix
# @bekle pg_control
# @adim geri-yukle
$sw = [Diagnostics.Stopwatch]::StartNew()
docker compose rm -sf pg16
docker compose --profile upgrade run --rm upgrade bash -c 'rm -rf /upg/old /upg/new'
docker compose up -d --wait pg16
docker compose exec pg16 pg_restore -d shop -j 4 /work/backups/shop_16.dump
docker compose exec pg16 psql -c "ANALYZE;"
"Geri dönüş: {0:N1} saniye" -f $sw.Elapsed.TotalSeconds
# @bekle Geri dönüş:
# @kontrol dogrula
docker compose exec pg16 psql -f /work/sql/verify.sql -o /work/after_rollback.txt
$fark = Compare-Object (Get-Content before_A.txt) (Get-Content after_rollback.txt)
if ($fark) { $fark } else { "before_A.txt ve after_rollback.txt aynı" }
# @bekle before_A.txt ve after_rollback.txt aynı

# @gorev logical-replication
# @adim yuk arka
docker compose exec pg16 pgbench -n -c 4 -T 60 -f /work/sql/load.sql | Select-String "^tps|failed"
# @adim sema
docker compose exec pg19 bash -c "createdb shop && pg_dump -h pg16 -d shop --schema-only | psql -q -o /dev/null -d shop"
# @kontrol birincil-anahtar
docker compose exec pg16 psql -c "SELECT c.relname FROM pg_class c WHERE c.relkind = 'r' AND c.relnamespace = 'public'::regnamespace AND NOT EXISTS (SELECT 1 FROM pg_index i WHERE i.indrelid = c.oid AND i.indisprimary);"
# @bekle (0 rows)
# @adim yayin
docker compose exec pg16 psql -c "CREATE PUBLICATION up_pub FOR ALL TABLES;"
# @adim abonelik
docker compose exec pg19 psql -d shop -c "CREATE SUBSCRIPTION up_sub CONNECTION 'host=pg16 dbname=shop user=postgres password=$env:POSTGRES_PASSWORD' PUBLICATION up_pub;"
# @kontrol izle
do { Start-Sleep -Seconds 1; $kalan = docker compose exec pg19 psql -d shop -Atc "SELECT count(*) FILTER (WHERE srsubstate <> 'r') FROM pg_subscription_rel;" } while ($kalan -ne '0')
docker compose exec pg19 psql -d shop -c "SELECT srrelid::regclass AS tablo, srsubstate FROM pg_subscription_rel ORDER BY 1;"
docker compose exec pg16 psql -c "SELECT slot_name, pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), confirmed_flush_lsn)) AS geride FROM pg_replication_slots;"
# @bekle up_sub
# @kontrol sequence-farki hata
docker compose exec pg16 psql -Atc "SELECT 'pg16 orders_id_seq: ' || last_value FROM orders_id_seq;"
docker compose exec pg19 psql -d shop -Atc "SELECT 'pg19 orders_id_seq: ' || last_value FROM orders_id_seq;" -c "INSERT INTO orders (customer_id, amount, note) VALUES (1, 10, 'deneme');"
# @bekle duplicate key value violates unique constraint
# @adim gecis
while ((docker compose exec pg16 psql -Atc "SELECT count(*) FROM pg_stat_activity WHERE application_name = 'pgbench';") -ne '0') { Start-Sleep -Milliseconds 200 }
$sw = [Diagnostics.Stopwatch]::StartNew()
$kaynak = docker compose exec pg16 psql -Atc "SELECT count(*) || '/' || max(id) FROM orders;"
do { $hedef = docker compose exec pg19 psql -d shop -Atc "SELECT count(*) || '/' || max(id) FROM orders;" } while ($hedef -ne $kaynak)
docker compose exec pg16 psql -At -o /work/seq_sync.sql -c "SELECT format('SELECT setval(%L, %s, true);', schemaname || '.' || sequencename, last_value) FROM pg_sequences WHERE last_value IS NOT NULL;"
docker compose exec pg19 psql -d shop -q -f /work/seq_sync.sql
"Kaynak ve hedef: $hedef (sayı/son id)"
"Yazma durduktan sonra yeni sunucu hazır: {0:N1} saniye" -f $sw.Elapsed.TotalSeconds
# @bekle yeni sunucu hazır
# @kontrol esitlik
docker compose exec pg16 psql -f /work/sql/verify.sql -o /work/before_C.txt
docker compose exec pg19 psql -d shop -f /work/sql/verify.sql -o /work/after_C.txt
$fark = Compare-Object (Get-Content before_C.txt) (Get-Content after_C.txt)
if ($fark) { $fark } else { "before_C.txt ve after_C.txt aynı" }
# @bekle before_C.txt ve after_C.txt aynı
# @kontrol yeni-sunucuda-yuk
docker compose exec pg19 pgbench -n -c 4 -T 15 -f /work/sql/load.sql shop | Select-String "^tps|failed"
# @bekle number of failed transactions: 0
# @adim temizlik
docker compose exec pg19 psql -d shop -c "DROP SUBSCRIPTION up_sub;"
docker compose exec pg16 psql -c "SELECT count(*) AS kalan_slot FROM pg_replication_slots;"

# @gorev surum-15
# @adim imaj
docker compose --profile upgrade build --quiet upgrade
docker compose --profile upgrade run --rm upgrade ls /usr/lib/postgresql
# @adim eski-kume
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; $B/15/bin/initdb -D /upg/p15 -U postgres > /dev/null && $B/15/bin/pg_ctl -D /upg/p15 -l /upg/p15.log -w start > /dev/null && createdb shop15 && psql -q -d shop15 -f /work/sql/15_erisim.sql && $B/15/bin/pg_ctl -D /upg/p15 -w stop > /dev/null && $B/15/bin/postgres --version'
# @adim yeni-kume
docker compose --profile upgrade run --rm upgrade /usr/lib/postgresql/19/bin/initdb -D /upg/p15new -U postgres --no-data-checksums
# @kontrol uyumluluk hata
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; $B/19/bin/pg_upgrade -b $B/15/bin -B $B/19/bin -d /upg/p15 -D /upg/p15new --check; s=$?; cat /upg/p15new/pg_upgrade_output.d/*/gist_inet_ops.txt; exit $s'
# @bekle gist_inet_ops
# @adim duzelt
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; rm -rf /upg/p15new/pg_upgrade_output.d && $B/15/bin/pg_ctl -D /upg/p15 -l /upg/p15.log -w start > /dev/null && psql -q -d shop15 -f /work/sql/15_duzelt.sql && $B/15/bin/pg_ctl -D /upg/p15 -w stop > /dev/null'
# @kontrol yeniden
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; $B/19/bin/pg_upgrade -b $B/15/bin -B $B/19/bin -d /upg/p15 -D /upg/p15new --check'
# @bekle Clusters are compatible
# @adim yukselt
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; time $B/19/bin/pg_upgrade -b $B/15/bin -B $B/19/bin -d /upg/p15 -D /upg/p15new --link'
# @kontrol dogrula
docker compose --profile upgrade run --rm upgrade bash -c 'B=/usr/lib/postgresql; $B/19/bin/pg_ctl -D /upg/p15new -l /upg/p15new.log -w start > /dev/null && vacuumdb --all --analyze-in-stages --missing-stats-only > /dev/null && psql -q -f /upg/update_extensions.sql && psql -d shop15 -f /work/sql/15_dogrula.sql && $B/19/bin/pg_ctl -D /upg/p15new -w stop > /dev/null'
# @bekle /Index Scan (on|using) erisim_ip/
# @adim temizle
docker compose --profile upgrade run --rm upgrade rm -rf /upg/p15 /upg/p15new /upg/p15.log /upg/p15new.log /upg/update_extensions.sql /upg/delete_old_cluster.sh

# @gorev bitti-mi
# @kontrol son-durum
docker compose exec pg19 psql -d shop -c "SELECT current_setting('server_version') AS surum, (SELECT count(*) FROM orders) AS siparis, (SELECT count(*) FROM pg_subscription) AS abonelik;"
