SET lock_timeout = '2s';
-- Yarıda kalmış bir önceki denemeden kısıt kalmış olabilir: dosya yeniden çalışabilsin
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_note_nn;
-- Kısıt hemen eklenir, var olan satırlar henüz denetlenmez
ALTER TABLE orders ADD CONSTRAINT orders_note_nn CHECK (note IS NOT NULL) NOT VALID;
-- Uzun sürer ama yalnızca SHARE UPDATE EXCLUSIVE kilidi alır: okuma ve yazma sürer
ALTER TABLE orders VALIDATE CONSTRAINT orders_note_nn;
-- Geçerli CHECK NULL olmadığını kanıtladığı için tablo yeniden taranmaz
ALTER TABLE orders ALTER COLUMN note SET NOT NULL;
ALTER TABLE orders DROP CONSTRAINT orders_note_nn;
