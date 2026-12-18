SET lock_timeout = '2s';
-- IF EXISTS: indeks başka bir değişiklikle (ör. kolonu silinince) gitmiş olabilir
DROP INDEX CONCURRENTLY IF EXISTS orders_amount_idx;
