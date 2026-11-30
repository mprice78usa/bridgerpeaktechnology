# Launch setup

The steps below need account access, so they're done in the Cloudflare, Vercel and Resend
dashboards. No secrets belong in this repository: API keys go in Vercel's environment variables only.

## 1. Email alias (Cloudflare Email Routing)

Done: Email Routing is enabled on the zone (Cloudflare's MX, SPF and DKIM records are in
place) and `info@bridgerpeaktechnology.com` is shown on the site.

Still to do:

1. Click the verification link Cloudflare emailed to the destination inbox.
2. Create the rule `info@bridgerpeaktechnology.com` → destination inbox
   (Cloudflare → Email → Email Routing → Routing rules). Cloudflare refuses the rule until the
   destination is verified.
3. Send a test message to info@ and confirm it arrives.

## 2. Sending email (Resend)

The forms send through [Resend](https://resend.com), from a subdomain so it doesn't clash with
Email Routing on the root domain.

1. In Resend, add the domain `send.bridgerpeaktechnology.com`.
2. Resend lists DNS records (MX, SPF and DKIM). In Cloudflare DNS, add each one exactly as
   shown, with the proxy **off** (grey cloud), then click **Verify** in Resend.
3. Create an API key with **Sending access** for that domain only.

## 3. Hosting (Vercel)

1. Vercel → **Add New → Project** → import `bridgerpeaktechnology` from GitHub.
   The Astro framework preset is detected automatically.
2. **Settings → Environment Variables** (Production and Preview):

   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | the key from step 2 |
   | `FORM_TO_EMAIL` | `info@bridgerpeaktechnology.com` once step 1 is finished; until then, the destination inbox directly |
   | `FORM_FROM_EMAIL` | `BridgerPeak Technology <website@send.bridgerpeaktechnology.com>` |
   | `SEND_ACKNOWLEDGMENT` | `true` |

3. Deploy, open the preview URL and send a test quote with a small PDF attached. Check that the
   request arrives at the alias and the confirmation reaches the sender.

## 4. Domain (Cloudflare DNS → Vercel)

1. Vercel → Project → **Settings → Domains** → add `bridgerpeaktechnology.com` and
   `www.bridgerpeaktechnology.com` (redirect `www` to the root).
2. Vercel shows the DNS records to create (an A record for the root, a CNAME for `www`).
   Add them in Cloudflare with the proxy **off** (grey cloud), as Vercel recommends.
   Remove any older A/AAAA/CNAME records for the same names first.
3. Wait for Vercel to show both domains as valid. It issues the HTTPS certificate itself.

## 5. Spam protection (optional, Cloudflare Turnstile)

1. Cloudflare → **Turnstile → Add site** → domain `bridgerpeaktechnology.com`, mode **Managed**.
2. Add to Vercel: `PUBLIC_TURNSTILE_SITE_KEY` (site key) and `TURNSTILE_SECRET_KEY` (secret key).
   Set both or neither, then redeploy.

## 6. After launch

- Google Search Console: add the domain, verify with the TXT record it gives you (in Cloudflare),
  then submit `https://bridgerpeaktechnology.com/sitemap-index.xml`.
- Hold the public launch until the business name and service arrangements are confirmed
  (see the design brief).
