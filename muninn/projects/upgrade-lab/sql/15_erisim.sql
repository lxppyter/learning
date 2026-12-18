-- 15 kümesindeki küçük bir uygulama: giriş kayıtları ve IP aralığı aramaları
CREATE EXTENSION btree_gist;

CREATE TABLE erisim (
  id integer PRIMARY KEY,
  ip inet NOT NULL,
  zaman timestamptz NOT NULL DEFAULT now()
);

INSERT INTO erisim (id, ip)
SELECT g, ('10.' || (g / 65536) % 256 || '.' || (g / 256) % 256 || '.' || g % 256)::inet
FROM generate_series(1, 100000) g;

-- inet için opclass belirtilmedi: btree_gist yüklü olduğundan varsayılan gist_inet_ops
CREATE INDEX erisim_ip ON erisim USING gist (ip);
ANALYZE erisim;

SELECT i.indexrelid::regclass AS indeks, o.opcname AS opclass
FROM pg_index i JOIN pg_opclass o ON o.oid = i.indclass[0]
WHERE i.indrelid = 'erisim'::regclass AND NOT i.indisprimary;
