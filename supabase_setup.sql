create table public.categories (
  id text not null,
  title text not null,
  icon text null,
  accent text null default '#88a97a'::text,
  created_at timestamp with time zone not null default timezone ('utc'::text, now()),
  constraint categories_pkey primary key (id)
) TABLESPACE pg_default;

create table public.orders (
  id bigserial not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text null,
  delivery_method text not null,
  delivery_address text null,
  payment_method text not null,
  total_amount numeric not null,
  status text not null default 'Нове'::text,
  created_at timestamp with time zone not null default timezone ('utc'::text, now()),
  constraint orders_pkey primary key (id)
) TABLESPACE pg_default;

create table public.order_items (
  id bigserial not null,
  order_id bigint not null,
  product_id text null,
  product_title text not null,
  price numeric not null,
  quantity integer not null,
  constraint order_items_pkey primary key (id),
  constraint order_items_order_id_fkey foreign KEY (order_id) references orders (id) on delete CASCADE
) TABLESPACE pg_default;

create table public.products (
  id text not null,
  title text not null,
  price numeric not null,
  old_price numeric null,
  code text not null,
  badge text null,
  promo text null,
  color text null default '#dbe7f5'::text,
  category_id text null,
  image_url text null,
  description text null,
  specifications jsonb null,
  created_at timestamp with time zone not null default timezone ('utc'::text, now()),
  constraint products_pkey primary key (id),
  constraint products_category_id_fkey foreign KEY (category_id) references categories (id) on delete set null
) TABLESPACE pg_default;
