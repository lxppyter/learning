SET lock_timeout = '2s';
-- Sabit default: tablo yeniden yazılmaz, değer tablonun tanımında saklanır
ALTER TABLE orders ADD COLUMN status text DEFAULT 'new';
