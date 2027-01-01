begin;
do $verify$
declare
  admin_claims text;
  checked integer := 0;
  v text;
begin
 select json_build_object('email',email,'role','authenticated')::text into strict admin_claims from public.authorized_users where role='admin' limit 1;
 set local role service_role;
 insert into public.website_enquiries(customer_name,phone_no,requirement_type,quantity,item_name,source_page)
 values ('Rollback test','0000000000','Bulk Order',2,'Sample','integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0');
 foreach v in array array['requirement_type=''Other''','supply_frequency=''Yearly''','quantity=0','location_source=''Other''','latitude=91','longitude=-181','location_accuracy_m=-1','pincode=''123''','status=''Other'''] loop
   reset role;
   begin
     execute 'update public.website_enquiries set '||v||' where source_page=''integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0''';
     raise exception 'Invalid input was accepted %',v;
   exception when check_violation then checked:=checked+1; end;
 end loop;
 if checked<>9 then raise exception 'Incomplete check'; end if;
 perform set_config('request.jwt.claims',json_build_object('email','test-filler@example.invalid','role','authenticated')::text,true);
 set local role authenticated;
 if exists(select 1 from public.website_enquiries) then raise exception 'non-admin read'; end if;
 update public.website_enquiries set status='Lost' where source_page='integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0';
 if found then raise exception 'non-admin update'; end if;
 perform set_config('request.jwt.claims',admin_claims,true);
 if not exists(select 1 from public.website_enquiries where source_page='integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0' and status='New' and id is not null and created_at is not null) then raise exception 'admin read or defaults failed'; end if;
 update public.website_enquiries set status='Contacted',admin_notes='test',follow_up_date=now() where source_page='integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0';
 if not found then raise exception 'admin update failed'; end if;
 if has_column_privilege('authenticated','public.website_enquiries','phone_no','UPDATE') or has_table_privilege('authenticated','public.website_enquiries','DELETE') or has_any_column_privilege('authenticated','public.website_enquiries','INSERT') or has_any_column_privilege('anon','public.website_enquiries','SELECT,INSERT,UPDATE') then raise exception 'excessive privileges'; end if;
 reset role;
end $verify$;
rollback;
select 'passed' as checks_and_permissions, count(*) as remaining_test_rows from public.website_enquiries where source_page='integration-test-289fc2d9-7e1b-4a1c-8d54-07ad2b6aa7a0';
