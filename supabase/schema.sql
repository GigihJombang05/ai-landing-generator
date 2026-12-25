-- TerasTech — AI Landing Page Generator
-- PostgreSQL / Supabase Schema for Generated Sites & Production Business Orders

create table if not exists public.generated_sites (
  slug text primary key,
  brand_name text not null,
  brief jsonb not null,
  landing_page jsonb not null,
  agent_logs jsonb not null default '[]'::jsonb,
  revisions jsonb not null default '[]'::jsonb,
  payment_proof jsonb,
  published_at text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_orders (
  id text primary key,
  site_slug text not null,
  booking_code text not null unique,
  flow_type text not null,
  customer_name text not null,
  customer_phone text not null,
  notes text,
  order_date text,
  item_id text,
  item_name text,
  slots jsonb default '[]'::jsonb,
  quantity integer default 1,
  cart_items jsonb default '[]'::jsonb,
  fulfillment_mode text,
  total_amount bigint not null default 0,
  status text not null default 'Menunggu Konfirmasi',
  whatsapp_url text,
  created_at timestamptz not null default now()
);

create index if not exists idx_generated_sites_updated_at
  on public.generated_sites (updated_at desc);

create index if not exists idx_business_orders_site_slug
  on public.business_orders (site_slug, created_at desc);

create index if not exists idx_business_orders_booking_code
  on public.business_orders (booking_code);

create index if not exists idx_business_orders_slot_lookup
  on public.business_orders (site_slug, item_id, order_date);

-- Enable Row Level Security with public anon policies for static-export client apps
alter table public.generated_sites enable row level security;
alter table public.business_orders enable row level security;

drop policy if exists "Allow public read generated_sites" on public.generated_sites;
create policy "Allow public read generated_sites"
  on public.generated_sites for select
  using (true);

drop policy if exists "Allow public upsert generated_sites" on public.generated_sites;
create policy "Allow public upsert generated_sites"
  on public.generated_sites for insert
  with check (true);

drop policy if exists "Allow public update generated_sites" on public.generated_sites;
create policy "Allow public update generated_sites"
  on public.generated_sites for update
  using (true);

drop policy if exists "Allow public read business_orders" on public.business_orders;
create policy "Allow public read business_orders"
  on public.business_orders for select
  using (true);

drop policy if exists "Allow public insert business_orders" on public.business_orders;
create policy "Allow public insert business_orders"
  on public.business_orders for insert
  with check (true);
