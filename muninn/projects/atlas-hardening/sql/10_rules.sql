-- Stok eksiye düşemez
CREATE TABLE stock (product_id int PRIMARY KEY, qty int NOT NULL);
INSERT INTO stock VALUES (1, 5);

CREATE FUNCTION stock_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.qty < 0 THEN
    RAISE EXCEPTION 'Ürün % için stok yetersiz (istenen sonuç: %)', NEW.product_id, NEW.qty;
  END IF;
  RETURN NEW;
END $$;

CREATE TRIGGER stock_guard BEFORE INSERT OR UPDATE ON stock
FOR EACH ROW EXECUTE FUNCTION stock_guard();

-- Sipariş iptali: ödemeyi sil, durumu güncelle; ikisi aynı transaction'da
CREATE PROCEDURE cancel_order(p_id bigint, p_created timestamptz) LANGUAGE plpgsql AS $$
BEGIN
  DELETE FROM payments WHERE order_id = p_id AND order_created_at = p_created;
  UPDATE orders SET status = 'cancelled' WHERE id = p_id AND created_at = p_created;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Sipariş % bulunamadı', p_id;
  END IF;
END $$;

-- Ay sonu özeti: aynı ay yeniden kapatılırsa üzerine yazar
CREATE TABLE monthly_summary (
  month     date,
  tenant_id int,
  revenue   numeric,
  PRIMARY KEY (month, tenant_id)
);

CREATE PROCEDURE close_month(p_month date) LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO monthly_summary
  SELECT p_month, tenant_id, sum(total) FROM orders
  WHERE created_at >= p_month AND created_at < p_month + interval '1 month'
    AND status <> 'cancelled'
  GROUP BY tenant_id
  ON CONFLICT (month, tenant_id) DO UPDATE SET revenue = EXCLUDED.revenue;
END $$;
