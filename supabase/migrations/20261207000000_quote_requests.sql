create table public.quote_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('Air cargo', 'Freight forwarding', 'Something else')),
  name text not null check (char_length(name) between 1 and 100),
  company text not null default '' check (char_length(company) <= 100),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null default '' check (char_length(phone) <= 40),
  destination text not null check (char_length(destination) between 1 and 200),
  details text not null check (char_length(details) between 1 and 2000)
);
create index quote_requests_email_created_idx on public.quote_requests (email, created_at);

-- RLS on with no policies: only the server's secret key can read or write.
alter table public.quote_requests enable row level security;
revoke all on public.quote_requests from anon, authenticated;
grant select, insert on public.quote_requests to service_role;
