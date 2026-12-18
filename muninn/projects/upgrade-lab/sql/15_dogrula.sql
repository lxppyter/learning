SELECT current_setting('server_version') AS surum, count(*) AS satir FROM erisim;

-- pg_upgrade eklentiyi eski sürümüyle taşır; update_extensions.sql onu yeniledi
SELECT extname, extversion FROM pg_extension WHERE extname = 'btree_gist';

SELECT i.indexrelid::regclass AS indeks, o.opcname AS opclass
FROM pg_index i JOIN pg_opclass o ON o.oid = i.indclass[0]
WHERE i.indrelid = 'erisim'::regclass AND NOT i.indisprimary;

-- Aralık araması indeksi kullanıyor mu?
EXPLAIN (COSTS OFF) SELECT count(*) FROM erisim WHERE ip << '10.1.2.0/24';
SELECT count(*) AS aralikta FROM erisim WHERE ip << '10.1.2.0/24';
