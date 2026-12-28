create table public.rate_limits (
    ip text primary key,
    tries int not null,
    first_request timestamptz not null
);

alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;
grant insert, select, update on public.rate_limits to service_role;