# Launch setup

Hosting, DNS and email all run on Cloudflare; form email is sent through Resend. Secrets never go
in this repository: they live as encrypted Worker secrets.

## Status

| Piece | State |
|---|---|
| Domain mail (`@bridgerpeaktechnology.com`) | Google Workspace (added as an alias domain on 2026-12-04). MX → `smtp.google.com`; SPF `v=spf1 include:_spf.google.com ~all`; Google DKIM (`google._domainkey`) on; DMARC `p=none` (monitor only, tighten later). Cloudflare Email Routing is disabled |
| `info@bridgerpeaktechnology.com` | Done: a Workspace user alias. Website form notifications go here; tested end to end on 2026-12-04 |
| Resend sending domain `mail.bridgerpeaktechnology.com` | Done: DNS records added in Cloudflare and verified. Separate from Workspace: it lives on the `mail.` subdomain, so leave its records alone when changing domain mail |
| Worker `bridgerpeak-website` | Deploys through Workers Builds (GitHub) to its `workers.dev` URL |
| Turnstile widget "BridgerPeak website forms" | Created (managed). Site key is in `astro.config.mjs`; secret is the Worker secret `TURNSTILE_SECRET_KEY` |
| Production domain | **Live** since 2026-12-01: `bridgerpeaktechnology.com` and `www` are Worker custom domains; a zone redirect rule sends `www` to the root (301, path and query kept) |

## Worker settings

Cloudflare → Workers & Pages → `bridgerpeak-website` → Settings → Variables and Secrets:

| Name | Type | Value |
|---|---|---|
| `RESEND_API_KEY` | Secret | Resend key with sending access to `mail.bridgerpeaktechnology.com` only |
| `FORM_TO_EMAIL` | Secret | `info@bridgerpeaktechnology.com` |
| `FORM_FROM_EMAIL` | Secret | `BridgerPeak Technology <website@mail.bridgerpeaktechnology.com>` |
| `SEND_ACKNOWLEDGMENT` | Variable | `true` |
| `TURNSTILE_SECRET_KEY` | Secret | Secret of the Turnstile widget (Cloudflare → Turnstile). The server only checks tokens when this is set |

## Deploying

Cloudflare Workers Builds deploys automatically on every push to the production branch:
build command `npm run build`, deploy command `npx wrangler deploy` (it finds the built
config in `dist/server/` on its own). Node 22 is pinned in `.node-version`.

Manual deploy from a machine logged in with `wrangler login`: `npm run deploy`.

## Going live (after approval)

1. Worker → **Settings → Domains & Routes → Add → Custom domain**: add
   `bridgerpeaktechnology.com` and `www.bridgerpeaktechnology.com`. Cloudflare creates the DNS
   records and certificate. The existing MX and TXT records for email are not affected.
2. Add a redirect from `www` to the root (Rules → Redirect Rules).
3. Turnstile already covers both domains; nothing to change at launch.
4. Google Search Console: add the domain, verify with its TXT record in Cloudflare DNS, and submit
   `https://bridgerpeaktechnology.com/sitemap-index.xml`.
