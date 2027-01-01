-- Two independent admin inboxes. Run once in the existing website_enquiries project.
begin;
set local lock_timeout = '5s';

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (length(trim(source)) between 1 and 250),
  email text not null unique check (email = lower(trim(email)) and length(email) <= 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  consent boolean not null check (consent)
);
create table public.support_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (length(trim(source)) between 1 and 250),
  contact text not null check (length(trim(contact)) > 0),
  requirement text,
  model text,
  location text,
  message text
);
create index subscriptions_newest on public.subscriptions(created_at desc, id desc);
create index support_requests_newest on public.support_requests(created_at desc, id desc);
alter table public.subscriptions enable row level security;
alter table public.support_requests enable row level security;
revoke all privileges on public.subscriptions, public.support_requests from public, anon, authenticated, service_role;
grant select on public.subscriptions, public.support_requests to authenticated;
grant insert (source, email, consent) on public.subscriptions to service_role;
grant insert (source, contact, requirement, model, location, message) on public.support_requests to service_role;
create policy subscriptions_admin_read on public.subscriptions for select to authenticated
  using ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')));
create policy support_requests_admin_read on public.support_requests for select to authenticated
  using ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')));

-- One transaction for an enquiry that also includes an email opt-in.
create function public.subscribe_with_enquiry(enquiry jsonb) returns void
language plpgsql security invoker set search_path = '' as $$
declare
  r public.website_enquiries;
begin
  r := jsonb_populate_record(null::public.website_enquiries, enquiry);
  insert into public.subscriptions(source,email,consent)
    values (r.source_page, lower(trim(r.email)), true) on conflict do nothing;
  insert into public.website_enquiries (
    customer_name,company_name,phone_no,email,item_name,item_model,service_type,
    requirement_type,quantity,supply_frequency,delivery_date,address,area,city,pincode,
    latitude,longitude,location_accuracy_m,location_source,message,source_page,
    preferred_callback_time,rental_tenure
  ) values (
    r.customer_name,r.company_name,r.phone_no,r.email,r.item_name,r.item_model,r.service_type,
    r.requirement_type,r.quantity,r.supply_frequency,r.delivery_date,r.address,r.area,r.city,r.pincode,
    r.latitude,r.longitude,r.location_accuracy_m,r.location_source,r.message,r.source_page,
    r.preferred_callback_time,r.rental_tenure
  );
end;
$$;
revoke all on function public.subscribe_with_enquiry(jsonb) from public, anon, authenticated;
grant execute on function public.subscribe_with_enquiry(jsonb) to service_role;
commit;
