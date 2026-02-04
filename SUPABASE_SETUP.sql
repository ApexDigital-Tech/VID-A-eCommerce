
-- VID-A eCommerce & CRM - Database Setup & RLS Audit Script
-- Run this in your Supabase SQL Editor to configure the database securely.

-- 1. Enable UUID extension (Required for IDs)
create extension if not exists "uuid-ossp";

-- 2. TABLE: PROFILES (User & Producer Data)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  role text check (role in ('buyer', 'producer')),
  avatar_url text,
  region text,
  farm_name text,
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Profiles
alter table public.profiles enable row level security;

-- Allow public read access to profiles (needed for Catalog to show producer info)
create policy "Public profiles are viewable by everyone." 
  on profiles for select 
  using ( true );

-- Users should be able to create their own profile (often handled by triggers, but this is safe backup)
create policy "Users can insert their own profile." 
  on profiles for insert 
  with check ( auth.uid() = id );

-- Users can only update their own profile
create policy "Users can update own profile." 
  on profiles for update 
  using ( auth.uid() = id );

-- 3. TABLE: PRODUCTS
do $$ 
begin 
  if not exists (select from pg_tables where schemaname = 'public' and tablename = 'products') then
    -- Table will be created by the next statement
    return;
  end if;

  if not exists (select from information_schema.columns where table_schema = 'public' and table_name = 'products' and column_name = 'producer_id') then
    alter table public.products add column producer_id uuid references public.profiles(id);
  end if;
end $$;

create table if not exists public.products (
  id uuid default uuid_generate_v4() primary key,
  producer_id uuid references public.profiles(id), -- made nullable temporarily if adding to existing rows, but new table enforces it. Logic above adds it if missing.
  name text not null,
  price numeric not null,
  stock integer default 0,
  sku text,
  category text,
  image_url text,
  short_description text,
  long_description text,
  unit_measure text,
  discount numeric default 0,
  badge text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Products
alter table public.products enable row level security;

-- Everyone can view products
create policy "Products are viewable by everyone." 
  on products for select 
  using ( true );

-- Only Producers can create products
create policy "Producers can insert their own products." 
  on products for insert 
  with check ( auth.uid() = producer_id );

-- Only Producers can update their own products
create policy "Producers can update their own products." 
  on products for update 
  using ( auth.uid() = producer_id );

-- Only Producers can delete their own products
create policy "Producers can delete their own products." 
  on products for delete 
  using ( auth.uid() = producer_id );

-- 4. TABLE: ORDERS
do $$ 
begin 
  if not exists (select from pg_tables where schemaname = 'public' and tablename = 'orders') then
    -- Table will be created by the next statement
    return;
  end if;

  if not exists (select from information_schema.columns where table_schema = 'public' and table_name = 'orders' and column_name = 'user_id') then
    alter table public.orders add column user_id uuid references public.profiles(id);
  end if;
end $$;

create table if not exists public.orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id),
  total numeric not null,
  status text default 'pending' check (status in ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
  shipping_address text,
  contact_phone text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Orders
alter table public.orders enable row level security;

-- Users can view their own orders
create policy "Users can view their own orders." 
  on orders for select 
  using ( auth.uid() = user_id );

-- Users can create their own orders
create policy "Users can insert their own orders." 
  on orders for insert 
  with check ( auth.uid() = user_id );

-- 5. TABLE: ORDER_ITEMS
create table if not exists public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) not null,
  qty integer not null,
  price numeric not null -- snapshot price at time of purchase
);

-- RLS: Order Items
alter table public.order_items enable row level security;

-- Users can view their own order items (via order ownership)
create policy "Users can view their own order items." 
  on order_items for select
  using ( 
    exists ( select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid() )
  );

-- Users can insert items into their own orders
create policy "Users can insert their own order items." 
  on order_items for insert 
  with check ( 
    exists ( select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid() ) 
  );

-- PRODUCER VISIBILITY FOR ORDERS (Advanced)
-- Producers need to see items from orders that contain THEIR products.
create policy "Producers can view items of their products." 
  on order_items for select
  using (
    exists ( select 1 from products where products.id = order_items.product_id and products.producer_id = auth.uid() )
  );

-- 6. SETUP BUCKETS (Optional storage setup)
insert into storage.buckets (id, name, public) 
values ('products', 'products', true)
on conflict (id) do nothing;

create policy "Public Access" 
  on storage.objects for select 
  using ( bucket_id = 'products' );

create policy "Producer Upload" 
  on storage.objects for insert 
  with check ( bucket_id = 'products' and auth.role() = 'authenticated' );
