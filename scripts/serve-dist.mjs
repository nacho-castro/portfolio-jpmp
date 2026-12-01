/**
 * Servidor local que reproduce la configuración de `firebase.json` (redirects, headers con
 * `regex`, cleanUrls, trailingSlash, 404.html y compresión Brotli/gzip, como Firebase) para auditar el build
 * con Lighthouse usando las mismas cabeceras de seguridad y caché que producción.
 *
 * Uso: `npm run build && npm run serve:dist` → http://localhost:4300
 */
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { constants, createBrotliCompress, createGzip } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { hosting } = JSON.parse(await readFile(join(ROOT, 'firebase.json'), 'utf8'));
const PUBLIC = join(ROOT, hosting.public);
const PORT = Number(process.env['PORT'] ?? 4300);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.txt', '.xml', '.webmanifest']);

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function resolveFile(pathname) {
  const safe = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  if (safe.startsWith('..')) return null;
  const base = join(PUBLIC, safe);
  if (!base.startsWith(PUBLIC + sep) && base !== PUBLIC) return null;
  for (const candidate of [base, `${base}.html`, join(base, 'index.html')]) {
    if (await isFile(candidate)) return candidate;
  }
  return null;
}

/** Firebase evalúa los `regex` de headers y redirects como coincidencia completa (RE2 FullMatch). */
const fullMatch = (regex, path) => new RegExp(`^(?:${regex})$`).test(path);

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const headers = {};
  for (const rule of hosting.headers ?? []) {
    if (rule.regex && fullMatch(rule.regex, pathname)) {
      for (const { key, value } of rule.headers) headers[key] = value;
    }
  }

  const redirect = (hosting.redirects ?? []).find((r) => r.regex && fullMatch(r.regex, pathname));
  let location = redirect?.destination;
  if (!location && hosting.trailingSlash === false && pathname.length > 1 && pathname.endsWith('/'))
    location = pathname.slice(0, -1);
  if (!location && hosting.cleanUrls && pathname.endsWith('.html'))
    location = pathname.replace(/(\/index)?\.html$/, '') || '/';
  if (location) {
    res.writeHead(redirect?.type ?? 301, { ...headers, Location: location }).end();
    return;
  }

  let file = await resolveFile(pathname);
  let status = 200;
  if (!file) {
    file = join(PUBLIC, '404.html');
    status = 404;
  }
  const ext = extname(file);
  const accept = req.headers['accept-encoding'] ?? '';
  let encoding = null;
  if (COMPRESSIBLE.has(ext)) {
    if (/\bbr\b/.test(accept)) encoding = 'br';
    else if (/\bgzip\b/.test(accept)) encoding = 'gzip';
  }
  res.writeHead(status, {
    ...headers,
    'Content-Type': TYPES[ext] ?? 'application/octet-stream',
    Vary: 'Accept-Encoding',
    ...(encoding ? { 'Content-Encoding': encoding } : {}),
  });
  const stream = createReadStream(file);
  const compressor =
    encoding === 'br'
      ? createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 11 } })
      : encoding === 'gzip'
        ? createGzip()
        : null;
  (compressor ? stream.pipe(compressor) : stream).pipe(res);
});

server.listen(PORT, () => console.log(`Sirviendo ${hosting.public} en http://localhost:${PORT}`));
