# Moving ashmitirefilling.com

The legacy Cloudflare Worker serves the old apex and www hostnames. It redirects published page paths and known aliases directly to the replacement site. Review old access logs and add any additional equivalent paths to `public/_redirects` before rollout. Unmatched paths use a 302 fallback to the Enterprise homepage so a specific mapping can be added later.

## Move DNS from GoDaddy

1. In the intended Cloudflare account, open Domains, choose Onboard a domain and enter `ashmitirefilling.com`.
2. Export the existing DNS zone from GoDaddy. Compare it with the records in Cloudflare and restore any missing service records before switching nameservers. The old domain publishes a Microsoft 365 MX record. Preserve mail, authentication and ownership verification records, and use DNS-only mode for mail-related hostnames.
3. Confirm DNSSEC is disabled at GoDaddy and that no DS record is published. Enter the two nameservers assigned to this zone by Cloudflare in GoDaddy. Wait for Cloudflare to mark the zone Active and verify the mail records resolve.

## Activate the redirects

Confirm both legacy hostnames are available for Worker custom domains and that the destination pages are live. From the repository root in PowerShell, build the sitemap and deploy the redirect Worker.

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://ashmitienterprise.com'
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Site build failed' }
npx wrangler deploy --config wrangler.legacy.jsonc
```

After activation, check the old homepage and a mapped service on both hostnames over HTTP and HTTPS. Inspect the first response for a 301 and the final response for a 200. Check that an unknown path redirects to https://ashmitienterprise.com/ with a 302. Submit the replacement sitemap and Change of Address in Google Search Console once the redirects are live. Rebuild and redeploy the legacy Worker when the page inventory or aliases change.

## Transfer registration and renewals

Once the zone is active and the domain is eligible, unlock the domain at GoDaddy and request its transfer authorization code. Enter the code directly in Cloudflare Registrar's transfer checkout, review the charge and approve the transfer. Verify completion and renewal settings in Cloudflare. Keep any separately billed mailbox subscription active if those addresses are in use.

[Cloudflare DNS setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/) · [Cloudflare Registrar transfer instructions](https://developers.cloudflare.com/registrar/get-started/transfer-domain-to-cloudflare/)
