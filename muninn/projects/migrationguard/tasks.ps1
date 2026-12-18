# MigrationGuard: every command the task pages show, in order.
# Run with: npm run projects -- migrationguard

# @gorev kurulum
# @adim hazirlik
New-Item -ItemType Directory -Force sql, migrations, evidence, benchmarks, docs | Out-Null
Copy-Item .env.example .env
# @adim baslat
docker compose up -d --wait
# @adim veri
docker compose exec db psql -v n=1000000 -f /work/sql/00_seed.sql
docker compose exec db psql -c "CREATE INDEX ON orders (customer_id);"
# @kontrol temel-olcum
docker compose exec db pgbench -n -c 8 -T 20 -P 5 -f /work/sql/load.sql
# @bekle number of failed transactions: 0

# @gorev kilit-kuyrugu
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 30 -P 2 -f /work/sql/load.sql
# @bekle number of failed transactions: 0
# @adim pencere-1 arka hata
docker compose exec db psql -c "BEGIN" -c "SELECT id FROM orders LIMIT 1" -c "SELECT pg_sleep(600)"
# @bekle terminating connection due to administrator command
# @adim pencere-2 arka
docker compose exec db psql -c "ALTER TABLE orders ADD COLUMN x int" -c "ALTER TABLE orders DROP COLUMN x"
# @bekle ALTER TABLE
# @adim pencere-3 arka
docker compose exec db psql -c "\timing on" -c "SELECT count(*) FROM orders WHERE customer_id = 5"
# @kontrol pencere-4
docker compose exec db psql -c "SELECT pid, pg_blocking_pids(pid) AS bekledigi, wait_event_type, left(query, 50) AS sorgu FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0 ORDER BY query_start;"
# @bekle ALTER TABLE orders ADD COLUMN x int
# @bekle SELECT count(*) FROM orders WHERE customer_id
# @adim pencere-1-kapat
docker compose exec db psql -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE query = 'SELECT pg_sleep(600)'"
# @adim tekrar-pencere-1 arka hata
docker compose exec db psql -c "BEGIN" -c "SELECT id FROM orders LIMIT 1" -c "SELECT pg_sleep(601)"
# @bekle terminating connection due to administrator command
# @kontrol lock-timeout hata
docker compose exec db psql -c "SET lock_timeout = '2s'" -c "ALTER TABLE orders ADD COLUMN x int"
# @bekle canceling statement due to lock timeout
# @kontrol select-gecti
docker compose exec db psql -c "\timing on" -c "SELECT count(*) FROM orders WHERE customer_id = 5"
# @adim toparla
docker compose exec db psql -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE query = 'SELECT pg_sleep(601)'" -c "ALTER TABLE orders DROP COLUMN IF EXISTS x"

# @gorev migration-araci
# @adim ilk
docker compose exec -w /work db bash migrate.sh 000
# @bekle uygulandı: 000_test
# @kontrol ikinci
docker compose exec -w /work db bash migrate.sh 000
# @bekle atlandı: 000_test
# @kontrol degisen hata
Copy-Item migrations/000_test.up.sql 000_test.yedek
Add-Content migrations/000_test.up.sql " "
docker compose exec -w /work db bash migrate.sh 000
# @bekle CHECKSUM UYUŞMUYOR: 000_test
# @adim geri-al
Move-Item -Force 000_test.yedek migrations/000_test.up.sql
docker compose exec -w /work db bash migrate.sh 000
docker compose exec db psql -c "SELECT version, status, finished_at - started_at AS sure FROM schema_migrations;"

# @gorev kolon-ve-not-null
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 30 -P 2 -f /work/sql/load.sql
# @bekle number of failed transactions: 0
# @adim kolon
docker compose exec -w /work db bash migrate.sh 001
# @bekle uygulandı: 001_add_column
# @kontrol dosya-numarasi
docker compose exec db psql -c "SELECT pg_relation_filenode('orders') AS once" -c "ALTER TABLE orders ADD COLUMN s2 text DEFAULT 'a'" -c "SELECT pg_relation_filenode('orders') AS sabit_defaulttan_sonra" -c "\timing on" -c "ALTER TABLE orders ADD COLUMN r float DEFAULT random()" -c "\timing off" -c "SELECT pg_relation_filenode('orders') AS volatile_defaulttan_sonra" -c "ALTER TABLE orders DROP COLUMN r, DROP COLUMN s2"
# @adim bosluklari-doldur
docker compose exec db psql -c "UPDATE orders SET note = 'yok' WHERE note IS NULL;"
# @adim not-null
docker compose exec -w /work db bash migrate.sh 002
# @bekle uygulandı: 002_not_null
# @kontrol kisa-yol
docker compose exec db psql -c "\timing on" -c "ALTER TABLE orders ADD CONSTRAINT orders_status_nn NOT NULL status NOT VALID" -c "ALTER TABLE orders VALIDATE CONSTRAINT orders_status_nn" -c "\timing off" -c "SELECT attname, attnotnull FROM pg_attribute WHERE attrelid = 'orders'::regclass AND attname IN ('note', 'status') ORDER BY 1"
# @bekle /note\s*\|\s*t/
# @bekle /status\s*\|\s*t/

# @gorev indeks-ve-yabanci-anahtar
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 30 -P 1 -f /work/sql/load.sql
# @bekle number of failed transactions: 0
# @adim duz-indeks
docker compose exec db psql -c "\timing on" -c "CREATE INDEX orders_amount_idx ON orders (amount)" -c "DROP INDEX orders_amount_idx"
# @adim concurrently
docker compose exec -w /work db bash migrate.sh 003
# @bekle uygulandı: 003_index_concurrently
# @kontrol islem-icinde hata
docker compose exec db psql -c "BEGIN; CREATE INDEX CONCURRENTLY x ON orders (created_at);"
# @bekle cannot run inside a transaction block
# @kontrol yarim-kalan hata
docker compose exec db psql -c "SET statement_timeout = '50ms'" -c "CREATE INDEX CONCURRENTLY orders_created_idx ON orders (created_at, note)"
# @bekle canceling statement due to statement timeout
# @kontrol gecersiz
docker compose exec db psql -c "SELECT indexrelid::regclass AS indeks, indisvalid FROM pg_index WHERE NOT indisvalid;"
# @bekle orders_created_idx
# @adim temizle
docker compose exec db psql -c "DROP INDEX CONCURRENTLY orders_created_idx;"
# @adim yabanci-anahtar
docker compose exec -w /work db bash migrate.sh 004
# @bekle uygulandı: 004_foreign_key
# @kontrol dogrulandi
docker compose exec db psql -c "SELECT conname, convalidated FROM pg_constraint WHERE conname = 'orders_customer_fk';"
# @bekle /orders_customer_fk\s*\|\s*t/

# @gorev tip-degistirme
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 45 -P 3 -f /work/sql/load.sql
# @bekle number of failed transactions: 0
# @adim genislet
docker compose exec -w /work db bash migrate.sh 005a
# @bekle uygulandı: 005a_expand
# @adim backfill-kur
docker compose exec db psql -f /work/sql/backfill.sql
# @adim yarida-kes hata
docker compose exec db psql -c "SET statement_timeout = '3s'" -c "CALL backfill_amount()"
# @bekle canceling statement due to statement timeout
# @kontrol ilerleme
docker compose exec db psql -c "SELECT job, last_id FROM backfill_progress" -c "SELECT count(*) AS bos_kalan FROM orders WHERE amount_new IS NULL"
# @adim devam
docker compose exec db psql -c "\timing on" -c "CALL backfill_amount()"
# @kontrol bos-kalmadi
docker compose exec db psql -c "SELECT count(*) AS bos_kalan FROM orders WHERE amount_new IS NULL"
# @bekle /bos_kalan\s*\n-+\n\s*0\n/
# @adim daralt
docker compose exec -w /work db bash migrate.sh 005b
# @bekle uygulandı: 005b_contract
# @kontrol yeni-tip
docker compose exec db psql -c "SELECT column_name, data_type, numeric_precision, numeric_scale, is_nullable FROM information_schema.columns WHERE table_name = 'orders' AND column_name = 'amount';"
# @bekle /amount\s*\|\s*numeric\s*\|\s*12\s*\|\s*2\s*\|\s*NO/

# @gorev ad-ve-geri-alma
# @adim yuk arka
docker compose exec db pgbench -n -c 8 -T 30 -P 2 -f /work/sql/load.sql
# @bekle number of failed transactions: 0
# @adim yeniden-adlandir
docker compose exec -w /work db bash migrate.sh 006
# @bekle uygulandı: 006_rename_via_view
# @kontrol eski-ad
docker compose exec db psql -c "SELECT id, email FROM customers ORDER BY id LIMIT 1" -c "INSERT INTO customers (email) VALUES ('yeni@ornek.test') RETURNING id, email" -c "SELECT id, email_address FROM customers_v2 WHERE email_address = 'yeni@ornek.test'"
# @bekle /yeni@ornek\.test\s*\n\(1 row\)\s*$/
# @adim geri-al
foreach ($v in "006_rename_via_view", "004_foreign_key", "003_index_concurrently", "001_add_column") {
  docker compose exec db psql -v ON_ERROR_STOP=1 -f /work/migrations/$v.down.sql
  if ($LASTEXITCODE) { "DURDU: $v geri alınamadı"; break }
  docker compose exec db psql -c "DELETE FROM schema_migrations WHERE version = '$v'"
}
# @kontrol geri-alindi
docker compose exec db psql -c "SELECT version, status FROM schema_migrations ORDER BY version" -c "SELECT relname, relkind FROM pg_class WHERE relname IN ('customers', 'customers_v2', 'orders_amount_idx')"
# @adim kilidi-tut arka hata
docker compose exec db psql -c "BEGIN" -c "SELECT id FROM orders LIMIT 1" -c "SELECT pg_sleep(60)"
# @bekle terminating connection due to administrator command
# @kontrol takilan hata
docker compose exec -w /work db bash migrate.sh
# @bekle canceling statement due to lock timeout
# @bekle FAILED: 001_add_column
# @kontrol kayit
docker compose exec db psql -c "SELECT version, status FROM schema_migrations WHERE status <> 'done'"
# @bekle /001_add_column\s*\|\s*failed/
# @adim duzelt
Add-Content migrations/001_add_column.up.sql "-- lock_timeout nedeniyle yeniden denendi"
# @adim kilidi-birak
docker compose exec db psql -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE query = 'SELECT pg_sleep(60)'"
# @kontrol yeniden
docker compose exec -w /work db bash migrate.sh
# @bekle uygulandı: 001_add_column
# @bekle uygulandı: 006_rename_via_view

# @gorev inceleme-listesi
# @kontrol hatalilar hata
docker compose exec -w /work db bash -c "bash review.sh evidence/*.sql"
# @bekle madde 1
# @bekle madde 5
# @bekle madde 2
# @kontrol gercek-hata hata
docker compose exec db psql -v ON_ERROR_STOP=1 -f /work/evidence/008_islemde_concurrently.up.sql
# @bekle cannot run inside a transaction block
# @kontrol temizler
docker compose exec -w /work db bash -c "bash review.sh migrations/*.up.sql"
# @bekle sorun yok
