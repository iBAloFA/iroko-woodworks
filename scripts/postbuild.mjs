import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const outDir = resolve(root, 'docs');
const base = (process.env.VITE_BASE_PATH ?? '/iroko-woodworks/').replace(/\/?$/, '/');
const origin = process.env.SITE_ORIGIN ?? 'https://ibalofa.github.io';
const explicitSiteUrl = (
  process.env.VITE_SITE_URL ??
  process.env.URL ??
  process.env.DEPLOY_PRIME_URL ??
  ''
)
  .trim()
  .replace(/\/+$/, '');
const siteUrl = explicitSiteUrl ? `${explicitSiteUrl}/` : `${origin}${base}`;
const defaultSiteUrl = 'https://ibalofa.github.io/iroko-woodworks/';

if (!existsSync(resolve(outDir, 'index.html'))) {
  console.error('[postbuild] docs/index.html not found — run vite build first.');
  process.exit(1);
}

// Rewrite canonical, Open Graph, Twitter and JSON-LD URLs baked into index.html
// so the same source builds correctly for GitHub Pages and Netlify (or a custom
// domain via VITE_SITE_URL / SITE_ORIGIN).
const indexPath = resolve(outDir, 'index.html');
const indexHtml = readFileSync(indexPath, 'utf8');
const rewrittenHtml = indexHtml.replaceAll(defaultSiteUrl, siteUrl);
if (rewrittenHtml !== indexHtml) {
  writeFileSync(indexPath, rewrittenHtml, 'utf8');
}
if (!rewrittenHtml.includes(base)) {
  console.warn(`[postbuild] warning: index.html does not reference base "${base}".`);
}

// GitHub Pages serves 404.html for unknown paths; a copy of the app shell lets
// the client-side router resolve deep links like /collection/emi-dining-table.
copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));

const staticRoutes = ['', 'collection', 'design', 'spaces', 'atelier', 'journal', 'commission', 'contact'];
const productSlugs = [
  'emi-dining-table',
  'ita-coffee-tables',
  'bask-console',
  'oba-lounge-chair',
  'ilu-bench',
  'oja-shelving',
  'ala-bed',
  'iwe-wardrobe',
  'sege-desk',
  'omi-side-table',
  'ona-pivot-door',
  'aro-kitchen-island',
];
const projectSlugs = [
  'ikoyi-courtyard-residence',
  'lekki-skyline-penthouse',
  'eko-house-lobby',
  'maitama-quiet-room',
  'ikeja-founders-study',
];
const journalSlugs = [
  'sourcing-hardwoods-with-a-clear-conscience',
  'the-joint-you-cant-see',
  'how-to-brief-a-furniture-maker',
  'living-with-timber-in-lagos',
  'inside-the-courtyard-table',
];

const routes = [
  ...staticRoutes,
  ...productSlugs.map((slug) => `collection/${slug}`),
  ...projectSlugs.map((slug) => `spaces/${slug}`),
  ...journalSlugs.map((slug) => `journal/${slug}`),
];

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((route) => {
    const loc = route ? `${siteUrl}${route}` : siteUrl;
    const priority = route === '' ? '1.0' : route.includes('/') ? '0.6' : '0.8';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap, 'utf8');

// Keep robots.txt aligned with the configured site URL. The hidden admin editor
// is disallowed for crawlers and is not listed in the sitemap.
const robotsPath = resolve(outDir, 'robots.txt');
writeFileSync(
  robotsPath,
  `User-agent: *\nAllow: /\nDisallow: ${base}admin\n\nSitemap: ${siteUrl}sitemap.xml\n`,
  'utf8',
);

console.log(`[postbuild] 404.html written, sitemap.xml generated (${routes.length} URLs) for ${siteUrl}`);
