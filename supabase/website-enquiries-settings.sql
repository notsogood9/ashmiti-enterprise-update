-- Apply once to the 25-column public.website_enquiries table.
begin;
set local lock_timeout = '5s';
alter table public.website_enquiries
  add column source_page text,
  add column preferred_callback_time text,
  add column rental_tenure text,
  add constraint website_requirement_type check (requirement_type in ('Bulk Order','Regular Supply')),
  add constraint website_supply_frequency check (supply_frequency in ('Weekly','Monthly','Quarterly')),
  add constraint website_quantity check (quantity > 0),
  add constraint website_location_source check (location_source in ('GPS','Manual')),
  add constraint website_latitude check (latitude between -90 and 90),
  add constraint website_longitude check (longitude between -180 and 180),
  add constraint website_accuracy check (location_accuracy_m >= 0 and location_accuracy_m < 'Infinity'::float8),
  add constraint website_pincode check (pincode ~ '^[0-9]{6}$'),
  add constraint website_status check (status in ('New','Contacted','Follow-up','Quotation Sent','Converted','Lost','Closed'));
create index website_enquiries_newest on public.website_enquiries(created_at desc,id desc);
alter table public.website_enquiries enable row level security;
revoke all privileges on public.website_enquiries from public, anon, authenticated, service_role;
grant select, update (status,admin_notes,follow_up_date) on public.website_enquiries to authenticated;
grant insert (customer_name,company_name,phone_no,email,item_name,item_model,service_type,
  requirement_type,quantity,supply_frequency,delivery_date,address,area,city,pincode,
  latitude,longitude,location_accuracy_m,location_source,message,source_page,
  preferred_callback_time,rental_tenure) on public.website_enquiries to service_role;

create policy website_admin_read on public.website_enquiries for select to authenticated
  using ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')));
create policy website_admin_update on public.website_enquiries for update to authenticated
  using ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')))
  with check ((select exists (select 1 from public.authorized_users u
    where u.email = lower(auth.jwt()->>'email') and u.role='admin')));
commit;
select count(*) as columns_after from pg_attribute where attrelid='public.website_enquiries'::regclass and attnum>0 and not attisdropped;
