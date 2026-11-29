-- Initial schema for local development; no customer or inventory seed data.
BEGIN;
CREATE TABLE categories (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  active boolean NOT NULL DEFAULT true
);
CREATE TABLE products (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id bigint NOT NULL REFERENCES categories(id),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  material text,
  care_instructions text,
  active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE product_variants (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id bigint NOT NULL REFERENCES products(id),
  sku text NOT NULL UNIQUE,
  name text NOT NULL DEFAULT 'Única',
  cost_pyg bigint NOT NULL CHECK (cost_pyg >= 0),
  price_pyg bigint NOT NULL CHECK (price_pyg > 0),
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  active boolean NOT NULL DEFAULT true,
  UNIQUE (product_id, name)
);
CREATE TABLE product_images (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id bigint NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url text NOT NULL,
  alt_text text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0)
);
CREATE TABLE customers (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE store_settings (
  id smallint PRIMARY KEY CHECK (id = 1),
  min_order_pyg bigint NOT NULL CHECK (min_order_pyg >= 0),
  target_margin numeric(5,4) NOT NULL CHECK (target_margin >= 0 AND target_margin < 1),
  currency char(3) NOT NULL CHECK (currency = 'PYG')
);
CREATE TABLE orders (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reference text NOT NULL UNIQUE,
  customer_id bigint NOT NULL REFERENCES customers(id),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','shipped','delivered','cancelled')),
  channel text NOT NULL DEFAULT 'online' CHECK (channel IN ('online','wholesale','consignment')),
  subtotal_pyg bigint NOT NULL CHECK (subtotal_pyg >= 0),
  discount_pyg bigint NOT NULL DEFAULT 0 CHECK (discount_pyg >= 0 AND discount_pyg <= subtotal_pyg),
  shipping_pyg bigint NOT NULL DEFAULT 0 CHECK (shipping_pyg >= 0),
  total_pyg bigint GENERATED ALWAYS AS (subtotal_pyg - discount_pyg + shipping_pyg) STORED,
  delivery_city text,
  delivery_address text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE order_items (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id bigint NOT NULL REFERENCES orders(id),
  variant_id bigint NOT NULL REFERENCES product_variants(id),
  sku_snapshot text NOT NULL,
  name_snapshot text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price_pyg bigint NOT NULL CHECK (unit_price_pyg > 0),
  unit_cost_pyg bigint NOT NULL CHECK (unit_cost_pyg >= 0),
  UNIQUE (order_id, variant_id)
);
CREATE TABLE inventory_movements (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  variant_id bigint NOT NULL REFERENCES product_variants(id),
  order_id bigint REFERENCES orders(id),
  quantity_delta integer NOT NULL CHECK (quantity_delta <> 0),
  reason text NOT NULL CHECK (reason IN ('purchase','sale','return','adjustment')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE payments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id bigint NOT NULL REFERENCES orders(id),
  method text NOT NULL CHECK (method IN ('transfer','cash','card','qr')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','paid','failed','refunded')),
  amount_pyg bigint NOT NULL CHECK (amount_pyg > 0),
  external_reference text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_idx ON products(category_id);
CREATE INDEX variants_product_idx ON product_variants(product_id);
CREATE INDEX images_product_idx ON product_images(product_id);
CREATE INDEX orders_customer_idx ON orders(customer_id);
CREATE INDEX orders_created_idx ON orders(created_at);
CREATE INDEX movements_variant_idx ON inventory_movements(variant_id,created_at);
CREATE INDEX payments_order_idx ON payments(order_id);
INSERT INTO categories(slug,name) VALUES ('aros','Aros'),('collares','Collares'),('pulseras','Pulseras'),('anillos','Anillos');
INSERT INTO store_settings(id,min_order_pyg,target_margin,currency) VALUES (1,100000,0.55,'PYG');
COMMIT;
