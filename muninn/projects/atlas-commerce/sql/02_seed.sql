INSERT INTO tenants VALUES (1,'magaza_a'), (2,'magaza_b'), (3,'magaza_c');

INSERT INTO customers (tenant_id, email)
SELECT (g % 3) + 1, 'musteri' || g || '@ornek.test'
FROM generate_series(1, 30000) g;

-- Her siparişin kiracısı, müşterisinin kiracısıyla aynı olur
INSERT INTO orders (tenant_id, customer_id, total, status, created_at)
SELECT (((g % 30000) + 1) % 3) + 1,
       (g % 30000) + 1,
       round((random() * 500)::numeric, 2),
       (ARRAY['new','paid','shipped'])[1 + g % 3],
       now() - random() * interval '365 days'
FROM generate_series(1, :n) g;

INSERT INTO payments (tenant_id, order_id, order_created_at, amount)
SELECT tenant_id, id, created_at, total
FROM orders WHERE status <> 'new' AND total > 0;

ANALYZE;
