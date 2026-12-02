# BridgerPeak Technology — website

Marketing site for a Bozeman, MT commercial connectivity business. Flagship offer: managed
temporary **jobsite internet and Wi-Fi** (satellite + Peplink gateway + optional cellular
failover). Secondary: permanent commercial Wi-Fi, wireless surveys/heatmaps, firewall and
network maintenance.

- **Primary audience:** general contractors, developers, superintendents, project managers.
- **Secondary:** hotels, restaurants, commercial buildings, remote business operations.
- **Service area:** Bozeman, Big Sky, Belgrade, Livingston, Southwest Montana.
- **Single conversion goal:** a submitted jobsite quote request.

> This repository is **public**. Never commit pricing, cost models, business plans, client
> names, private contact details, or internal strategy. Owner-supplied internal docs live in
> `private/` (git-ignored) — read them for context, never copy their contents into tracked files.

## Stack (confirmed)

- **Astro 7** (static-first, islands only where interaction is needed) + **TypeScript** strict.
  Deployed on **Cloudflare Workers** with static assets (`@astrojs/cloudflare`, config in
  `wrangler.jsonc`); security headers live in `public/_headers`. The domain, DNS and email
  routing are also on Cloudflare. (Vercel was dropped: its Hobby plan is non-commercial.)
- **Tailwind CSS** with brand tokens defined once as CSS custom properties.
- Content in **Astro content collections** (`src/content.config.ts`, YAML in `src/content/`):
  page text (`src/content/pages/<page>.yaml`, read with `getPage()` from `src/lib/pages.ts`;
  FAQs, steps and the shared quote band included), page photo slots, industries and SiteConnect
  packages. Form labels, nav, legal pages and the network diagram stay in code. Section text
  renders through `Paras.astro`: blank-line paragraphs and internal `[text](/path)` links only. The owner edits them in
  **Pages CMS** (`.pages.yml`); every save is a commit. Keep `.pages.yml` fields in sync with the
  collection schemas. See `docs/editing-content.md`.
- Self-hosted fonts (no Google Fonts runtime requests): **Manrope** for headings, **Inter** for body.
- Forms: `/request-quote` and `/contact` post to `src/pages/api/form.ts` (the only server
  route; everything else is prerendered). Validation lives in `src/lib/forms.ts` (server is the
  source of truth; `src/scripts/forms.ts` mirrors it in the browser). Delivery is email via
  Resend for now (CRM later). Spam: honeypot + minimum fill time, plus Cloudflare Turnstile when
  its keys are set. Uploads: PDF/PNG/JPG checked by file signature, 3 files / 4 MB total
  (keeps attachments comfortably inside email limits). Env vars are typed in `astro.config.mjs`; see `.env.example`.
- Privacy-aware analytics only (no ad trackers at launch).

## Brand

Source: `docs/brand/brand-guide.pdf`. Owner-supplied logo SVGs live in `brand/source/`;
`npm run brand:build` generates trimmed light/dark variants in `src/assets/brand/`, favicons,
the web manifest and `public/og-default.png`. Never hand-edit the generated files.

| Token | Hex | Use |
|---|---|---|
| `forest` | `#173A24` | Primary brand, primary buttons, dark sections |
| `bronze` | `#95733E` | Accent: rules, icons, large display text **only** |
| `bronze-text` | `#856637` | Bronze when used as normal-size text (4.65:1 on ivory) |
| `charcoal` | `#33383A` | Body text |
| `ivory` | `#F6EFE4` | Page background / light sections |
| `white` | `#FFFFFF` | Cards, alt background |
| `ink` | `#171B21` | Darkest background (pairs with ivory/gold logo) |
| `gold` | `#B49156` | Accent on dark backgrounds (rules, icons, logo) |
| `gold-text` | `#BC9C68` | Gold as small text on forest (4.85:1) |

Contrast facts (verified): bronze on ivory 3.83 and on white 4.38 — **fails AA for body
text**; white on bronze fails too, so **primary CTA = forest bg + ivory/white text** (12.6:1).
Gold on ink 5.86 passes; gold on forest 4.27 fails for small text, so use `gold-text`.
Bronze on forest 2.88 — never use for text.

Logo rules: horizontal lockup in header, icon-only for favicon and small sizes, ivory/gold or
mono-white version only on dark backgrounds. Keep clear space; never stretch, shadow, recolor,
or place on busy photos.

Photos: owner-supplied files in `src/assets/photos/`. Each place a photo appears is a slot in
`src/content/photos/<slot>.yaml` (image + alt), used as `<Photo slot="...">` or a `PageHero`
`photo`; industries carry their own photo. Third-party company signage has been blurred; keep doing that for any
new photo until the client has approved its use.

Look and feel: clean architectural typography, generous whitespace, documentary jobsite
photography, restrained motion (respect `prefers-reduced-motion`). **Avoid** stock help-desk
imagery, generic outdoorsy/mountain clichés beyond the logo, and template-looking layouts.

## Messaging

- Headline (working): **Internet Before Infrastructure.**
- Supporting line: **Reliable connectivity, wherever you build.**
- Primary CTA: **Request a Jobsite Quote** → `/request-quote`
- Secondary CTA: **Explore Connectivity Solutions** → `/jobsite-connectivity`
- Sell the complete managed network, not a satellite dish.
- Package names: **SiteConnect Essential / Pro / Enterprise** (Rapid = later). **No prices.**
- Commercial terms (owner brief v1.0, Dec 2026): SiteConnect = one-time installation fee +
  **month-to-month** managed service + equipment removal **included** at "project closeout" (not
  "demobilization"). Equipment stays company-owned. Support availability is "defined in your
  service agreement". Quote replies: "within one business day" (owner's choice over 24 hours).
- Voice: first person ("we"), professional, specific. Full SEO titles live in each page's
  `title` (a title containing " | " is used as written).

### Content rules (hard)

- No published prices, guaranteed speeds, uptime %, "24/7" claims, or reseller/partner status.
  Starlink and equipment platforms (Peplink, Fortinet, UniFi, HPE Aruba Networking, Dell,
  SonicWall) may be named in text as technology we work with; no logos, affiliation,
  partnership or certification claims. Stay provider-neutral; mention Starlink selectively.
- No phone number until the owner supplies a complete one (the one in the brief is 9 digits).
  Email-only: info@bridgerpeaktechnology.com.
- No fabricated reviews, testimonials, logos, or case studies. No client names or client
  imagery without written approval — third-party company signage in photos counts.
- Do not name any parent company, affiliated business, or the owner's other work. **Exception:**
  the registered entity (`site.legalEntity`) appears on the privacy policy and terms only, as the
  owner approved. Never use it in marketing copy, and never publish
  the owner's personal email address.
- Location: "Bozeman, MT" (or a clearly labeled mailing address) — never a street address.
- No thin duplicate location pages for SEO.
- Do not market help desk / general MSP / residential support / web design.

## Sitemap (phase one)

`/` · `/jobsite-connectivity` (+ `/business-satellite-internet`) · `/commercial-infrastructure`
(+ `/wifi-site-surveys`) · `/managed-infrastructure` (+ `/managed-firewalls`) · `/industries` ·
`/about` · `/contact` · `/request-quote` · `/privacy-policy` · `/terms`. The three landing pages
sit in the header dropdowns, not as top-level items. Header CTA varies by page (`headerCta()` in
`src/data/site.ts`); `/contact?service=commercial|managed|wifi|firewall|satellite` preselects
the inquiry type.

Homepage order: Hero (large site-plan drawing with the network overlaid; the owner chose this
over a photo; copy + fact list) → Services (3 cards, `#services`) → Why BridgerPeak → SiteConnect
package cards → Lifecycle → Plan/Deploy/Manage → Industries & service area → Final CTA. The
package matrix, network diagram and 5-step deployment live on `/jobsite-connectivity`.

Quote form — required: full name, company, work email, project location. Optional: phone,
estimated start (free text), duration, project description, plus a collapsed "Additional
technical details" section (trailers/users, coverage, power, existing service, cameras,
redundancy, drawings: 3 files / 4 MB, owner kept this over 20 MB storage). Contact form —
required: full name, email, inquiry type, message. Both send an acknowledgment email.

## Quality bar (phase-one acceptance)

- **WCAG 2.2 AA**: semantic landmarks, visible focus, labeled inputs with inline errors,
  44px targets, alt text, no color-only meaning.
- **Performance**: Lighthouse ≥ 95 on mobile for all four categories; LCP < 2.0s; CLS < 0.05;
  responsive AVIF/WebP images with explicit dimensions; near-zero JS on content pages.
- **SEO**: unique titles/descriptions, canonical URLs, `sitemap.xml`, `robots.txt`,
  LocalBusiness + Service structured data, Open Graph images. Target terms: construction site
  internet Montana, jobsite Wi-Fi Bozeman / Big Sky, construction trailer internet, commercial
  Wi-Fi mapping, firewall management.
- **Security**: HTTPS, security headers/CSP, no secrets in the repo, spam-protected forms.

## Workflow

- Design new UI with the `frontend-design` skill; keep within the brand tokens above.
- Before calling UI work done: run it, check it with the `webapp-testing` skill (screenshots at
  375px, 768px, 1440px; zero console errors), then review with `web-design-guidelines` and
  `/code-review`.
- Public launch is gated on owner approval — never configure a production domain or deploy
  to production without explicit sign-off.
