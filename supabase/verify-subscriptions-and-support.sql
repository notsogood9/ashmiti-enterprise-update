begin;
do $verify$
declare
  marker text := 'test-' || gen_random_uuid()::text;
  addr text := marker || '@example.invalid';
  admin_claims text;
begin
  select json_build_object('email',email,'role','authenticated')::text into strict admin_claims
    from public.authorized_users where role='admin' limit 1;
  set local role service_role;
  insert into public.support_requests (source,contact,requirement,model,location,message)
    values ('Help Center Bot',addr,'Repair','Example','Test','Synthetic');
  insert into public.subscriptions(source,email,consent) values ('Latest Updates Popup',addr,true);
  begin
    insert into public.subscriptions(source,email,consent) values ('Test',addr,true);
    raise exception 'Duplicate accepted';
  exception when unique_violation then null; end;
  begin
    insert into public.subscriptions(source,email,consent) values ('Test','no-'||addr,false);
    raise exception 'Missing consent accepted';
  exception when check_violation then null; end;
  perform public.subscribe_with_enquiry(jsonb_build_object('source_page',marker,'email',addr,'customer_name','Test','phone_no','0000000000'));
  begin
    perform public.subscribe_with_enquiry(jsonb_build_object('source_page',marker,'email','bad-'||addr,'customer_name','Test'));
    raise exception 'Invalid enquiry accepted';
  exception when not_null_violation then null; end;
  reset role;
  if has_any_column_privilege('anon','public.subscriptions','SELECT,INSERT,UPDATE') or
     has_any_column_privilege('anon','public.support_requests','SELECT,INSERT,UPDATE') or
     has_function_privilege('authenticated','public.subscribe_with_enquiry(jsonb)','EXECUTE') or
     has_function_privilege('anon','public.subscribe_with_enquiry(jsonb)','EXECUTE') then
     raise exception 'Unexpected grants';
  end if;
  perform set_config('request.jwt.claims',json_build_object('email',addr,'role','authenticated')::text,true);
  set local role authenticated;
  if exists(select 1 from public.subscriptions where email=addr) or
     exists(select 1 from public.support_requests where contact=addr) then raise exception 'Non-admin read'; end if;
  perform set_config('request.jwt.claims',admin_claims,true);
  if (select count(*) from public.subscriptions where email=addr)<>1 or
     exists(select 1 from public.subscriptions where email='bad-'||addr) or
     (select count(*) from public.support_requests where contact=addr)<>1 or
     (select count(*) from public.website_enquiries where source_page=marker)<>1 then
     raise exception 'Admin read or transaction failure';
  end if;
  reset role;
end $verify$;
rollback;
select 'passed' as subscriptions_and_support_checks;
