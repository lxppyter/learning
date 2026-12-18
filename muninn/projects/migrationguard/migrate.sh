#!/usr/bin/env bash
# Her migration bir kez çalışır; değiştirilmiş dosyayı checksum ile yakalar.
# Kullanım: bash migrate.sh [hedef]   (örnek: bash migrate.sh 003 → 003'e kadar)
set -euo pipefail
PSQL="psql -X -q -v ON_ERROR_STOP=1 -At"
hedef=${1:-}
for f in migrations/*.up.sql; do
  v=$(basename "$f" .up.sql)
  if [ -n "$hedef" ] && [[ "${v%%_*}" > "$hedef" ]]; then break; fi
  sum=$(md5sum "$f" | cut -d' ' -f1)
  row=$($PSQL -c "SELECT checksum || '|' || status FROM schema_migrations WHERE version = '$v'")
  # Başarıyla çalışmış bir dosya değiştirilemez; failed olan düzeltilip yeniden denenebilir
  if [ -n "$row" ] && [ "${row##*|}" = "done" ]; then
    if [ "${row%%|*}" != "$sum" ]; then echo "CHECKSUM UYUŞMUYOR: $v"; exit 1; fi
    echo "atlandı: $v"; continue
  fi
  $PSQL -c "INSERT INTO schema_migrations VALUES ('$v', '$sum', 'running', now(), NULL)
            ON CONFLICT (version) DO UPDATE SET checksum = EXCLUDED.checksum, status = 'running', started_at = now()"
  start=$(date +%s%N)
  if $PSQL -f "$f"; then
    $PSQL -c "UPDATE schema_migrations SET status = 'done', finished_at = now() WHERE version = '$v'"
    echo "uygulandı: $v ($(( ($(date +%s%N) - start) / 1000000 )) ms)"
  else
    $PSQL -c "UPDATE schema_migrations SET status = 'failed', finished_at = now() WHERE version = '$v'"
    echo "FAILED: $v"; exit 1
  fi
done
