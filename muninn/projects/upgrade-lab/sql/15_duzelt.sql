-- pg_upgrade btree_gist'in gist_inet_ops indekslerini taşıyamıyor.
-- Aynı işi gören yerleşik inet_ops ile yeniden kur; önce yenisi, sonra eskisini kaldır.
CREATE INDEX erisim_ip_yeni ON erisim USING gist (ip inet_ops);
DROP INDEX erisim_ip;
ALTER INDEX erisim_ip_yeni RENAME TO erisim_ip;

SELECT i.indexrelid::regclass AS indeks, o.opcname AS opclass
FROM pg_index i JOIN pg_opclass o ON o.oid = i.indclass[0]
WHERE i.indrelid = 'erisim'::regclass AND NOT i.indisprimary;
