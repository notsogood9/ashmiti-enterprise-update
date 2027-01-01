# Website enquiries — Supabase procedure summary

**Database configuration completed** in the production project ashmiti-call-log, table public.website_enquiries. This work did not publish a website or Android release.

## Procedure and verification

1. Confirmed the existing table had 25 columns, a UUID primary key, creation timestamp, New status default and required customer name and phone. It contained zero rows. Row-level security was already enabled.
2. Applied the [one-time settings migration](supabase/website-enquiries-settings.sql) in a transaction. It adds source_page, preferred_callback_time and rental_tenure as optional text columns. A newest-first index supports the Android list.
3. Applied the nine checks below and restricted the table's default privileges. Added website_admin_read and website_admin_update policies using the existing authorized_users table.
4. Ran the [transactional verification](supabase/verify-website-enquiries.sql). A synthetic service-role insert received default values. Each invalid test value triggered a check violation. A non-admin session could neither read nor update the record. An authorized admin could read it and update the three management fields. The test rolled back with zero test rows remaining.
5. Independently queried the database catalog after commit. It reported 28 columns, nine validated checks, two policies and row-level security enabled. No customer records were changed.

## Accepted values

| Column | Rule when supplied |
| --- | --- |
| requirement_type | Bulk Order or Regular Supply |
| supply_frequency | Weekly, Monthly or Quarterly |
| quantity | Positive integer |
| location_source | GPS or Manual |
| latitude | −90 to 90 |
| longitude | −180 to 180 |
| location_accuracy_m | Finite, zero or greater |
| pincode | Exactly six digits |
| status | New, Contacted, Follow-up, Quotation Sent, Converted, Lost or Closed |

## Effective permissions on this table

| Caller | Access |
| --- | --- |
| Anonymous browser | None |
| Authenticated non-admin, including form fillers | No rows visible or editable |
| Authorized admin | Read all enquiries. Update only status, admin_notes and follow_up_date. |
| Worker using service_role | Insert customer fields only. The database supplies id, created_at and status. |

The service_role privileges above apply to this table only. Keep the secret confined to the server. The database owner retains maintenance access.

## Before deployment

The settings have already been applied. Do not rerun the migration or apply the old root website-enquiries.sql script to this database. That older script targets a different table structure and changes permissions.

The local Worker maps customer and Quick Info forms to the 23 allowed insert fields. The Android reader uses the item and model as the headline, with optional delivery, callback and navigation information. GPS capture requires a user action and explicit sharing. Manual address changes clear the pin. No reverse-geocoding provider is connected.

## Subscriptions and support

The [two-table migration](supabase/subscriptions-and-support.sql) was applied to production. Do not rerun it. The [rollback verification](supabase/verify-subscriptions-and-support.sql) passed on the project. Both tables have row-level security, admin-only reads and narrowly scoped service-role inserts. No test rows remain.

- The updates popup uses subscriptions. Addresses are trimmed and lowercased. A duplicate subscription returns the same confirmation. No email delivery service is configured.
- Sales enquiries with explicit email opt-in use subscribe_with_enquiry to record the enquiry and subscription in one transaction.
- Help Center Bot messages use support_requests. Android admins can filter by Support or Subscription within Leads.
- Career cards link directly to Indeed. The Worker rejects career submissions. The prior shared website_submissions proposal is obsolete and was never applied.

## Release status


Cloudflare version 67 acknowledged the two secret submissions, but its version metadata did not confirm the bindings. Verify SUPABASE_URL and SUPABASE_SECRET_KEY on a staged version containing the Worker before releasing it. Keep all credential values private.

Run npm run test:enquiry for mocked Worker checks. The build and dry run do not test live secret availability. With deployment approval, verify a test order from the website through Supabase to Leads → Website enquiries, including a separate test with location permission denied.
