\set c random(1, 100000)
\set a random(1, 1000)
BEGIN;
INSERT INTO orders (customer_id, amount, note) VALUES (:c, :a, 'ok');
SELECT count(*) FROM orders WHERE customer_id = :c;
END;
