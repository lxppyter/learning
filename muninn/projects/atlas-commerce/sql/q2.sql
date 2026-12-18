\set t random(1, 3)
SELECT date_trunc('day', created_at) AS gun, sum(total) AS ciro
FROM orders
WHERE tenant_id = :t AND created_at >= now() - interval '7 days'
GROUP BY 1 ORDER BY 1;
