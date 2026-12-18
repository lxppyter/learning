\set t random(1, 3)
SELECT status, count(*) FROM orders
WHERE tenant_id = :t AND created_at >= now() - interval '30 days'
GROUP BY status;
