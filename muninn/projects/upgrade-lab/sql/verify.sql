-- Yükseltmeden önce ve sonra aynı çıktıyı vermeli
SELECT 'customers' AS t, count(*) FROM customers
UNION ALL SELECT 'orders', count(*) FROM orders
UNION ALL SELECT 'orders_sum', sum(amount) FROM orders
ORDER BY 1;
SELECT schemaname || '.' || sequencename AS seq, last_value FROM pg_sequences ORDER BY 1;
