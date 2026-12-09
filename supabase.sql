create table public.notebooks (user_id uuid primary key references auth.users(id) on delete cascade, payload jsonb not null, version integer not null default 1);
alter table public.notebooks enable row level security;
revoke all on public.notebooks from anon;
grant select, insert, update on public.notebooks to authenticated;
create policy own_read on public.notebooks for select to authenticated using (auth.uid() = user_id);
create policy own_insert on public.notebooks for insert to authenticated with check (auth.uid() = user_id);
create policy own_update on public.notebooks for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
