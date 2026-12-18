SET lock_timeout = '2s';
-- CONCURRENTLY bir transaction bloğunun içinde çalışamaz; bu dosyada BEGIN yok
CREATE INDEX CONCURRENTLY orders_amount_idx ON orders (amount);
