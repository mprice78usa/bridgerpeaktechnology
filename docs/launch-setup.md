# Launch setup

Hosting, DNS and email all run on Cloudflare; form email is sent through Resend. Secrets never go
in this repository: they live as encrypted Worker secrets.

## Status

| Piece | State |
|---|---|
| `info@bridgerpeaktechnology.com` | Done: Cloudflare Email Routing forwards it to the owner's inbox |
| Resend sending domain `mail.bridgerpeaktechnology.com` | Done: DNS records added in Cloudflare and verified |
| Worker `bridgerpeak-website` | Deployed to its `workers.dev` preview URL |
| Production domain | **Not attached.** Waits for the owner's launch approval |

## Worker settings

Cloudflare → Workers & Pages → `bridgerpeak-website` → Settings → Variables and Secrets:

| Name | Type | Value |
|---|---|---|
| `RESEND_API_KEY` | Secret | Resend key with sending access to `mail.bridgerpeaktechnology.com` only |
| `FORM_TO_EMAIL` | Secret | `info@bridgerpeaktechnology.com` |
| `FORM_FROM_EMAIL` | Secret | `BridgerPeak Technology <website@mail.bridgerpeaktechnology.com>` |
| `SEND_ACKNOWLEDGMENT` | Variable | `true` |

## Deploying

```bash
npm run build
npx wrangler deploy --config dist/server/wrangler.json
```

For automatic deploys on every push, connect the GitHub repository under the Worker's
**Settings → Build** (Workers Builds) with build command `npm run build` and deploy command
`npx wrangler deploy --config dist/server/wrangler.json`.

## Going live (after approval)

1. Worker → **Settings → Domains & Routes → Add → Custom domain**: add
   `bridgerpeaktechnology.com` and `www.bridgerpeaktechnology.com`. Cloudflare creates the DNS
   records and certificate. The existing MX and TXT records for email are not affected.
2. Add a redirect from `www` to the root (Rules → Redirect Rules).
3. Optional: Cloudflare → Turnstile → add the site, then set `PUBLIC_TURNSTILE_SITE_KEY` (variable,
   needed at build time) and `TURNSTILE_SECRET_KEY` (secret).
4. Google Search Console: add the domain, verify with its TXT record in Cloudflare DNS, and submit
   `https://bridgerpeaktechnology.com/sitemap-index.xml`.
