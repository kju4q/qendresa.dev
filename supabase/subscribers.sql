-- Newsletter subscribers. Written only by the server with the service role key.
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email)),
  source text not null default 'site',
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

-- RLS on with no policies: the anon and authenticated roles can't read or write,
-- only the service role (which bypasses RLS) can.
alter table public.subscribers enable row level security;
