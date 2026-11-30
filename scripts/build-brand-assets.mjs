// Builds web-ready logo variants, favicons and the default social image
// from the owner-supplied SVGs in brand/source/. Re-run after replacing a source file:
//   npm run brand:build
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

const SRC = new URL('../brand/source/', import.meta.url);
const ASSETS = new URL('../src/assets/brand/', import.meta.url);
const PUBLIC = new URL('../public/', import.meta.url);

// Ivory / Gold direction from the brand guide, for use on dark backgrounds only.
const DARK_MAP = {
  '#173A24': '#F4EDE0', // forest  -> ivory
  '#95733E': '#B49156', // bronze  -> gold
  '#33383A': '#BDB5A9', // charcoal -> stone
};

const read = (name) => readFile(new URL(name, SRC), 'utf8');

/** Tight viewBox around all path coordinates (sources have generous empty margins). */
function trim(svg, pad = 4) {
  const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  const nums = paths.join(' ').match(/-?\d+(?:\.\d+)?/g).map(Number);
  const xs = nums.filter((_, i) => i % 2 === 0);
  const ys = nums.filter((_, i) => i % 2 === 1);
  const minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad;
  const w = Math.max(...xs) + pad - minX, h = Math.max(...ys) + pad - minY;
  const vb = [minX, minY, w, h].map((n) => +n.toFixed(2)).join(' ');
  return svg
    .replace(/<rect[^>]*\/>/, '') // drop any background
    .replace(/viewBox="[^"]+"/, `viewBox="${vb}"`)
    .replace(/\swidth="[^"]+"/, ` width="${+w.toFixed(2)}"`)
    .replace(/\sheight="[^"]+"/, ` height="${+h.toFixed(2)}"`);
}

const toDark = (svg) =>
  Object.entries(DARK_MAP).reduce((s, [from, to]) => s.replaceAll(`fill="${from}"`, `fill="${to}"`), svg);

await mkdir(ASSETS, { recursive: true });
await mkdir(PUBLIC, { recursive: true });

for (const name of ['horizontal', 'stacked', 'icon', 'wordmark']) {
  const light = trim(await read(`${name}.svg`));
  await writeFile(new URL(`${name}.svg`, ASSETS), light);
  await writeFile(new URL(`${name}-dark.svg`, ASSETS), toDark(light));
}

// Favicons: owner-supplied ICO + SVG as-is; PNG sizes rendered from the ivory icon.
await copyFile(new URL('favicon.ico', SRC), new URL('favicon.ico', PUBLIC));
await copyFile(new URL('favicon.svg', SRC), new URL('favicon.svg', PUBLIC));
const iconIvory = Buffer.from(await read('icon-ivory.svg'));
for (const [file, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(iconIvory, { density: 300 }).resize(size, size).png().toFile(new URL(file, PUBLIC).pathname);
}

await writeFile(
  new URL('site.webmanifest', PUBLIC),
  JSON.stringify(
    {
      name: 'BridgerPeak Technology',
      short_name: 'BridgerPeak',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#173A24',
      background_color: '#F6EFE4',
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);

// Default social share image: stacked logo centred on ivory, 1200x630.
const stacked = Buffer.from(trim(await read('stacked.svg')));
const logo = await sharp(stacked, { density: 300 }).resize({ width: 760 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#F6EFE4' } })
  .composite([{ input: logo, gravity: 'center' }])
  .png()
  .toFile(new URL('og-default.png', PUBLIC).pathname);

console.log('Brand assets built.');
