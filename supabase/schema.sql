-- ============================================================================
-- TerasTech — AI Landing Page Generator
-- PostgreSQL / Supabase Schema: sites, business_orders, payment_proofs
-- Jalankan file ini di Supabase SQL Editor untuk menyiapkan seluruh tabel.
-- ============================================================================

-- 1. Trigger helper otomatis memperbarui kolom updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Tabel public.sites — menyimpan website hasil generate, brief, agent logs & revisi
create table if not exists public.sites (
  slug text primary key,
  brand_name text not null,
  status text not null default 'draft',
  brief jsonb not null,
  landing_page jsonb not null,
  agent_logs jsonb not null default '[]'::jsonb,
  revisions jsonb not null default '[]'::jsonb,
  payment_proof jsonb,
  published_at text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Tabel public.business_orders — menyimpan booking jadwal, cart checkout, registrasi paket & appointment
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
  slots jsonb not null default '[]'::jsonb,
  quantity integer not null default 1,
  cart_items jsonb not null default '[]'::jsonb,
  fulfillment_mode text,
  total_amount bigint not null default 0,
  status text not null default 'Menunggu Konfirmasi',
  whatsapp_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Tabel public.payment_proofs — menyimpan metadata & referensi bukti transfer QRIS manual
create table if not exists public.payment_proofs (
  id text primary key,
  site_slug text not null,
  file_name text not null,
  file_size_kb integer not null default 0,
  preview_data_url text,
  status text not null default 'pending_verification',
  uploaded_at text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4b. Tabel public.prompt_history — menyimpan riwayat prompt generate & revisi lintas perangkat
create table if not exists public.prompt_history (
  id bigserial primary key,
  site_slug text not null,
  action_type text not null default 'generate',
  prompt_text text not null default '',
  agents_md text,
  prd_md text,
  created_at timestamptz not null default now()
);

-- 5. Indexes untuk performa pencarian lintas perangkat & cek slot terbooking
create index if not exists idx_sites_updated_at
  on public.sites (updated_at desc);

create index if not exists idx_business_orders_site_slug
  on public.business_orders (site_slug, created_at desc);

create index if not exists idx_business_orders_booking_code
  on public.business_orders (booking_code);

create index if not exists idx_business_orders_slot_lookup
  on public.business_orders (site_slug, item_id, order_date);

create index if not exists idx_payment_proofs_site_slug
  on public.payment_proofs (site_slug, created_at desc);

create index if not exists idx_prompt_history_site_slug
  on public.prompt_history (site_slug, created_at desc);

-- 6. Triggers updated_at
drop trigger if exists trg_sites_updated_at on public.sites;
create trigger trg_sites_updated_at
  before update on public.sites
  for each row execute function public.set_updated_at();

drop trigger if exists trg_business_orders_updated_at on public.business_orders;
create trigger trg_business_orders_updated_at
  before update on public.business_orders
  for each row execute function public.set_updated_at();

drop trigger if exists trg_payment_proofs_updated_at on public.payment_proofs;
create trigger trg_payment_proofs_updated_at
  before update on public.payment_proofs
  for each row execute function public.set_updated_at();

-- 7. Row Level Security (RLS) dengan policy anon untuk aplikasi static export client-side
alter table public.sites enable row level security;
alter table public.business_orders enable row level security;
alter table public.payment_proofs enable row level security;

drop policy if exists "Allow public read sites" on public.sites;
create policy "Allow public read sites"
  on public.sites for select using (true);

drop policy if exists "Allow public insert sites" on public.sites;
create policy "Allow public insert sites"
  on public.sites for insert with check (true);

drop policy if exists "Allow public update sites" on public.sites;
create policy "Allow public update sites"
  on public.sites for update using (true);

drop policy if exists "Allow public delete sites" on public.sites;
create policy "Allow public delete sites"
  on public.sites for delete using (true);

drop policy if exists "Allow public read business_orders" on public.business_orders;
create policy "Allow public read business_orders"
  on public.business_orders for select using (true);

drop policy if exists "Allow public insert business_orders" on public.business_orders;
create policy "Allow public insert business_orders"
  on public.business_orders for insert with check (true);

drop policy if exists "Allow public update business_orders" on public.business_orders;
create policy "Allow public update business_orders"
  on public.business_orders for update using (true);

drop policy if exists "Allow public read payment_proofs" on public.payment_proofs;
create policy "Allow public read payment_proofs"
  on public.payment_proofs for select using (true);

drop policy if exists "Allow public insert payment_proofs" on public.payment_proofs;
create policy "Allow public insert payment_proofs"
  on public.payment_proofs for insert with check (true);

drop policy if exists "Allow public update payment_proofs" on public.payment_proofs;
create policy "Allow public update payment_proofs"
  on public.payment_proofs for update using (true);

alter table public.prompt_history enable row level security;

drop policy if exists "Allow public read prompt_history" on public.prompt_history;
create policy "Allow public read prompt_history"
  on public.prompt_history for select using (true);

drop policy if exists "Allow public insert prompt_history" on public.prompt_history;
create policy "Allow public insert prompt_history"
  on public.prompt_history for insert with check (true);
