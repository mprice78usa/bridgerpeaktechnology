// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Pages that exist only as placeholders are kept out of the sitemap until written.
const DRAFT_ROUTES = [
  '/jobsite-connectivity/',
  '/commercial-infrastructure/',
  '/managed-infrastructure/',
  '/industries/',
  '/about/',
  '/contact/',
  '/request-quote/',
  '/privacy-policy/',
  '/terms/',
];

export default defineConfig({
  // Production domain is not confirmed yet — override with SITE_URL in Vercel.
  site: process.env.SITE_URL ?? 'https://bridgerpeaktechnology.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !DRAFT_ROUTES.some((r) => new URL(page).pathname === r),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
