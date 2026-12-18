#!/usr/bin/env bash
# İnceleme listesinin otomatik denetlenebilen üç maddesi: bash review.sh dosya...
# Her bulgu için bir satır yazar; bulgu varsa 1 ile çıkar.
bulgu=0
for f in "$@"; do
  # Okunamayan dosya temiz sayılmaz: yanlış yazılmış bir yol da bulgudur
  if [ ! -r "$f" ]; then echo "$f: okunamadı"; bulgu=1; continue; fi
  sql=$(tr '[:upper:]' '[:lower:]' < "$f")
  if grep -Eq 'alter table|create index|drop index' <<< "$sql" && ! grep -q 'lock_timeout' <<< "$sql"; then
    echo "$f: madde 1 — lock_timeout ayarlanmamış"; bulgu=1
  fi
  if grep -q 'concurrently' <<< "$sql" && grep -Eq '^[[:space:]]*(begin[[:space:]]*;|begin[[:space:]]+(transaction|work)|start[[:space:]]+transaction)' <<< "$sql"; then
    echo "$f: madde 5 — CONCURRENTLY bir transaction bloğunun içinde"; bulgu=1
  fi
  if grep -Eq 'default[[:space:]]+\(?[[:space:]]*(random|clock_timestamp|gen_random_uuid|uuidv7|timeofday)[[:space:]]*\(' <<< "$sql"; then
    echo "$f: madde 2 — volatile default: tablo baştan yazılır"; bulgu=1
  fi
done
[ "$bulgu" = 0 ] && echo "sorun yok: $# dosya"
exit "$bulgu"
