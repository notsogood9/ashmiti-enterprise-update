-- OBSOLETE. Do not apply. Production uses subscriptions-and-support.sql instead.
begin;
create table public.website_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('Application','Support','Subscription')),
  source text not null,
  name text,
  email text,
  phone text,
  message text,
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  check (case kind
    when 'Application' then name is not null and email is not null and phone is not null
      and details @> '{"consent":"Yes"}' and details ?& array['resumeLink','role']
    when 'Subscription' then email is not null and coalesce(details->>'updateEmails','') like 'Yes%'
    else coalesce(details->>'contact','') <> ''
  end)
);
create index website_submissions_newest on public.website_submissions(created_at desc,id desc);
alter table public.website_submissions enable row level security;
revoke all privileges on public.website_submissions from public, anon, authenticated, service_role;
grant select on public.website_submissions to authenticated;
grant insert (kind,source,name,email,phone,message,details) on public.website_submissions to service_role;
create policy submissions_admin_read on public.website_submissions for select to authenticated
  using ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')));
commit;
