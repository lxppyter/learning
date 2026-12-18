\set c random(1, 30000)
INSERT INTO orders (tenant_id, customer_id, total, created_at)
VALUES ((:c % 3) + 1, :c, 10, now());
