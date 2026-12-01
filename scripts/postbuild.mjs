/**
 * Pasos posteriores a `ng build` (se ejecuta automáticamente con `npm run build`):
 *
 * 1. Copia la página prerenderizada `/404` a `404.html` (Firebase la sirve con estado 404).
 * 2. Genera `sitemap.xml` a partir de las rutas prerenderizadas.
 * 3. Calcula el hash SHA-256 de cada <script> en línea que genera Angular (event replay,
 *    importmap con SRI) y actualiza `script-src` de la Content-Security-Policy en
 *    `firebase.json`. Así la CSP sigue siendo estricta (sin 'unsafe-inline') y no se rompe
 *    cuando cambian los hashes entre builds o versiones de Angular.
 */
import { createHash } from 'node:crypto';
import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist', 'portfolio-jpmp');
const BROWSER = join(DIST, 'browser');
const FIREBASE = join(ROOT, 'firebase.json');
const SITE_URL = 'https://jorgelinapmp.com.ar';
const EXCLUDED_FROM_SITEMAP = new Set(['/404', '/inicio']);

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((e) => e.isFile() && e.name.endsWith('.html'))
    .map((e) => join(e.parentPath, e.name));
}

async function inlineScriptHashes() {
  const hashes = new Set();
  const scriptRe = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
  for (const file of await htmlFiles(BROWSER)) {
    const html = await readFile(file, 'utf8');
    for (const [, attrs, body] of html.matchAll(scriptRe)) {
      // Los bloques de datos (JSON-LD, estado de transferencia) no se ejecutan: CSP no aplica.
      if (/type="application\/(ld\+)?json"/.test(attrs) || !body.trim()) continue;
      hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
    }
  }
  return [...hashes].sort();
}

async function updateCsp(hashes) {
  const raw = await readFile(FIREBASE, 'utf8');
  const config = JSON.parse(raw);
  const header = config.hosting.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key === 'Content-Security-Policy');
  if (!header)
    throw new Error('No se encontró la cabecera Content-Security-Policy en firebase.json');

  const scriptSrc = ["script-src 'self'", ...hashes].join(' ');
  const next = header.value.replace(/script-src [^;]*/, scriptSrc);
  if (next === header.value) return false;
  header.value = next;
  await writeFile(FIREBASE, JSON.stringify(config, null, 2) + '\n');
  return true;
}

async function writeSitemap() {
  const { routes } = JSON.parse(await readFile(join(DIST, 'prerendered-routes.json'), 'utf8'));
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(routes)
    .filter((route) => !EXCLUDED_FROM_SITEMAP.has(route))
    .sort()
    .map(
      (route) =>
        `  <url>\n    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
    );
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') +
    '\n</urlset>\n';
  await writeFile(join(BROWSER, 'sitemap.xml'), xml);
  return urls.length;
}

async function main() {
  await copyFile(join(BROWSER, '404', 'index.html'), join(BROWSER, '404.html'));
  const count = await writeSitemap();
  const hashes = await inlineScriptHashes();
  const changed = await updateCsp(hashes);

  const pages = (await htmlFiles(BROWSER)).map((f) => relative(BROWSER, f).split(sep).join('/'));
  console.log(`✔ 404.html, sitemap.xml (${count} URLs), ${pages.length} páginas HTML`);
  console.log(
    `✔ CSP script-src: ${hashes.length} hash(es)${changed ? ' — firebase.json actualizado' : ''}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
