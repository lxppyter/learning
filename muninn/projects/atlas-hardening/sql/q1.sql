\set t random(1, 3)
SELECT count(*), sum(total) FROM orders
WHERE tenant_id = :t AND created_at >= now() - interval '30 days';
