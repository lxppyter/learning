\set t random(1, 3)
\set m random(1, 12)
SELECT avg(total) FROM orders
WHERE tenant_id = :t
  AND created_at >= date_trunc('month', now()) - :m * interval '1 month'
  AND created_at < date_trunc('month', now()) - (:m - 1) * interval '1 month';
