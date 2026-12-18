\set t random(1, 3)
SELECT id, created_at, total FROM orders
WHERE tenant_id = :t
ORDER BY created_at DESC
LIMIT 20;
