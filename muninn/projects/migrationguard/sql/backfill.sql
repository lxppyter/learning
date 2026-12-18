CREATE TABLE IF NOT EXISTS backfill_progress (job text PRIMARY KEY, last_id bigint NOT NULL);

CREATE OR REPLACE PROCEDURE backfill_amount(batch int DEFAULT 10000)
LANGUAGE plpgsql AS $$
DECLARE cur bigint; max_id bigint;
BEGIN
  INSERT INTO backfill_progress VALUES ('amount', 0) ON CONFLICT DO NOTHING;
  SELECT last_id INTO cur FROM backfill_progress WHERE job = 'amount';
  SELECT max(id) INTO max_id FROM orders;
  WHILE cur < max_id LOOP
    UPDATE orders SET amount_new = amount
    WHERE id > cur AND id <= cur + batch AND amount_new IS NULL;
    cur := cur + batch;
    UPDATE backfill_progress SET last_id = cur WHERE job = 'amount';
    COMMIT;                 -- her parti ayrı transaction
    PERFORM pg_sleep(0.05); -- yüke nefes aldır
  END LOOP;
END $$;
