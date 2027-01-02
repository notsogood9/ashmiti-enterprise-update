-- Run after the Ashmiti Call Log authorized_users schema.
begin;
create table if not exists public.website_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('Enquiry','Quick info','Support','Subscription','Application')),
  source text not null check (length(trim(source)) between 1 and 250),
  name text,
  phone text,
  email text,
  message text,
  details jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object'),
  check (phone is not null or email is not null or
    (kind = 'Support' and length(trim(details->>'contact')) > 0 and details ? 'contact'))
);
create index if not exists website_enquiries_newest on public.website_enquiries(created_at desc, id desc);
alter table public.website_enquiries enable row level security;
revoke all on public.website_enquiries from public, anon, authenticated;
grant select on public.website_enquiries to authenticated;
grant insert on public.website_enquiries to service_role;
drop policy if exists website_admin_read on public.website_enquiries;
create policy website_admin_read on public.website_enquiries for select to authenticated
using (exists (select 1 from public.authorized_users u
  where u.email = lower(auth.jwt()->>'email') and u.role = 'admin'));
commit;
