// Content the owner edits through Pages CMS (see .pages.yml). Each entry is one YAML file
// under src/content/. Photos are referenced by relative path to src/assets/photos so Astro
// can optimize them at build time.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// One file per place a photo appears on the site ("photo slots").
const photos = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/photos' }),
  schema: ({ image }) =>
    z.object({
      label: z.string(),
      image: image(),
      alt: z.string().min(1),
    }),
});

const industries = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/industries' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int(),
      summary: z.string(),
      // Construction uses a needs list; the other industries list services.
      needs: z.array(z.string()).default([]),
      services: z.array(z.string()).default([]),
      photo: image(),
      photoAlt: z.string().min(1),
    }),
});

// SiteConnect packages. No prices, speeds or uptime figures (CLAUDE.md content rules).
const packages = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/packages' }),
  schema: z.object({
    name: z.string(),
    order: z.number().int(),
    summary: z.string(),
    bestFor: z.string(),
    internet: z.string(),
    wifi: z.string(),
    network: z.string(),
    monitoring: z.string(),
  }),
});

// Page text: one file per page (plus "shared"). Each page has an optional title and
// description, an optional hero, and named sections. Section text may hold several paragraphs
// (separated by a blank line) and internal links written as [text](/path).
const item = z.object({ name: z.string(), body: z.string().optional(), href: z.string().startsWith('/').optional() });
const section = z.object({ heading: z.string(), body: z.string().optional(), items: z.array(item).optional() });
const pages = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    hero: z.object({ title: z.string(), lead: z.string() }).optional(),
    sections: z.record(z.string(), section),
  }),
});

export const collections = { photos, industries, packages, pages };
