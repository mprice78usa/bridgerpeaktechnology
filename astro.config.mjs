// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Confirmation pages are never indexed.
const NOINDEX_ROUTES = ['/request-quote/thanks/', '/contact/thanks/'];

export default defineConfig({
  // Override with SITE_URL for preview deployments if needed.
  site: process.env.SITE_URL ?? 'https://bridgerpeaktechnology.com',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  // No sessions are used; this stops the adapter provisioning a KV namespace for them.
  session: false,
  // Static by default; only the form endpoint (prerender = false) runs in the Worker.
  // Images are optimized with sharp at build time, so no Cloudflare Images binding is needed.
  adapter: cloudflare({ imageService: 'compile' }),
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      FORM_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      FORM_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      SEND_ACKNOWLEDGMENT: envField.boolean({ context: 'server', access: 'public', default: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX_ROUTES.includes(new URL(page).pathname),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
