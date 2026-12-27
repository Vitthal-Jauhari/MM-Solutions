create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null,
  name text not null,
  email text not null,
  phone text not null,
  company text,
  address text,
  employees text,
  certification text,
  message text
);

-- No policies on purpose: browsers get no access, only the server's secret key can insert.
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert on public.enquiries to service_role;

create index enquiries_created_at_idx on public.enquiries (created_at desc);
