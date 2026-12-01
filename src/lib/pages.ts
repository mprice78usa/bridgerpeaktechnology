// Reads page text from src/content/pages (edited through Pages CMS). Missing pages or
// sections fail the build with a clear message instead of rendering an empty block.
import { getEntry } from 'astro:content';

export type Item = { name: string; body?: string; href?: string };
export type Section = { heading: string; body: string; items: Item[] };

export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing page text: src/content/pages/${id}.yaml`);
  const { title, description, hero, sections } = entry.data;
  const where = `src/content/pages/${id}.yaml`;
  return {
    title,
    description,
    get hero() {
      if (!hero) throw new Error(`Missing "hero" in ${where}`);
      return hero;
    },
    section(key: string): Section {
      const s = sections[key];
      if (!s) throw new Error(`Missing section "${key}" in ${where}`);
      return { heading: s.heading, body: s.body ?? '', items: s.items ?? [] };
    },
  };
}

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/**
 * Splits text into paragraphs (blank-line separated) and returns each as escaped HTML.
 * The only markup allowed is an internal link: [text](/path).
 */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim().replace(/\s*\n\s*/g, ' '))
    .filter(Boolean)
    .map((p) =>
      p
        .replace(/[&<>"]/g, (c) => ESC[c])
        .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2" class="link">$1</a>'),
    );
}
