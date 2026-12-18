SET lock_timeout = '2s';
ALTER TABLE orders ADD COLUMN token float DEFAULT random();
