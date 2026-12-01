/**
 * Optimiza las imágenes originales de `images-src/` y genera:
 *  - `public/img/<clave>.<hash>-<ancho>.webp`  (varios anchos, nombres con hash → caché inmutable)
 *  - `public/og-image.jpg`                     (1200×630 para redes sociales / buscadores)
 *  - `public/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png`, `public/logo-jpmp.png`
 *  - `src/app/core/images.generated.ts`        (manifiesto tipado: dimensiones, color dominante, anchos)
 *
 * Uso: `npm run images` (sólo hace falta al agregar o reemplazar imágenes).
 * Para agregar una imagen: copiarla a `images-src/<carpeta>/<nombre>.jpg` y correr el script.
 * La clave resultante es `<carpeta>/<nombre>` (en minúsculas, sin extensión).
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'images-src');
const PUBLIC = join(ROOT, 'public');
const OUT = join(PUBLIC, 'img');
const MANIFEST = join(ROOT, 'src', 'app', 'core', 'images.generated.ts');

/** Incluye `IMAGE_BREAKPOINTS` (src/app/core/image-loader.ts) + 160/240 para imágenes de tamaño fijo (logo, avatares). */
const WIDTHS = [160, 240, 320, 480, 640, 800, 960, 1280, 1600];
const WEBP = { quality: 78, effort: 6, smartSubsample: true };
const PIPELINE_VERSION = 'v1';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return files.flat();
}

const toKey = (file) =>
  relative(SRC, file).split(sep).join('/').replace(extname(file), '').toLowerCase();

const hex = ({ r, g, b }) => '#' + [r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('');

/** Recorta el logo (fondo blanco) y lo devuelve como buffer PNG. */
async function trimmedLogo() {
  return sharp(join(SRC, 'logo_jpmp_negro.png')).trim({ threshold: 20 }).png().toBuffer();
}

async function squareIcon(logo, size, padding = 0.12) {
  const inner = Math.round(size * (1 - padding * 2));
  const resized = await sharp(logo)
    .resize(inner, inner, { fit: 'contain', background: '#ffffff' })
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: '#ffffff' },
  })
    .composite([{ input: resized, gravity: 'centre' }])
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
}

/** ICO con imágenes PNG embebidas (soportado por todos los navegadores actuales). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

async function buildIcons() {
  const logo = await trimmedLogo();
  const ico = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, data: await squareIcon(logo, size, 0.02) })),
  );
  await writeFile(join(PUBLIC, 'favicon.ico'), buildIco(ico));
  await writeFile(join(PUBLIC, 'apple-touch-icon.png'), await squareIcon(logo, 180));
  await writeFile(join(PUBLIC, 'icon-192.png'), await squareIcon(logo, 192));
  await writeFile(join(PUBLIC, 'icon-512.png'), await squareIcon(logo, 512));
  await writeFile(
    join(PUBLIC, 'logo-jpmp.png'),
    await sharp(logo).resize({ width: 600 }).png({ palette: true }).toBuffer(),
  );
}

async function buildOgImage() {
  await sharp(join(SRC, 'obras', 'banner.jpg'))
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(PUBLIC, 'og-image.jpg'));
}

async function processImage(file, logo) {
  const key = toKey(file);
  const source = key === 'logo' ? logo : await readFile(file);
  const hash = createHash('sha1').update(PIPELINE_VERSION).update(source).digest('hex').slice(0, 8);
  // `rotate()` sin argumentos aplica la orientación EXIF (fotos de celular).
  const base = sharp(source).rotate();
  const { info } = await base.clone().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const { dominant, isOpaque } = await sharp(source).stats();
  // Con transparencia (logo) no se pinta fondo: quedaría un recuadro de color detrás.
  const color = isOpaque ? hex(dominant) : 'transparent';

  const widths = WIDTHS.filter((w) => w < width);
  if (widths.length === 0 || widths.at(-1) !== Math.min(width, WIDTHS.at(-1))) {
    widths.push(Math.min(width, WIDTHS.at(-1)));
  }

  const dir = join(OUT, dirname(key));
  await mkdir(dir, { recursive: true });
  let bytes = 0;
  for (const w of widths) {
    const out = join(OUT, `${key}.${hash}-${w}.webp`);
    const info = await base.clone().resize({ width: w }).webp(WEBP).toFile(out);
    bytes += info.size;
  }
  return { key, hash, width, height, color, widths, bytes };
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const logo = await trimmedLogo();
  const files = (await walk(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f) && !/logo_/i.test(f));
  const results = [];
  for (const file of files) results.push(await processImage(file, logo));
  // El logo del header se procesa como una imagen más, con clave `logo`.
  results.push(await processImage(join(SRC, 'logo.png'), logo));
  results.sort((a, b) => a.key.localeCompare(b.key));

  await Promise.all([buildIcons(), buildOgImage()]);

  const body = results
    .map(
      ({ key, hash, width, height, color, widths }) =>
        `  '${key}': { hash: '${hash}', width: ${width}, height: ${height}, color: '${color}', widths: [${widths.join(', ')}] },`,
    )
    .join('\n');
  await mkdir(dirname(MANIFEST), { recursive: true });
  await writeFile(
    MANIFEST,
    `// ARCHIVO GENERADO por scripts/optimize-images.mjs — no editar a mano.\n` +
      `export interface ImageMeta {\n  readonly hash: string;\n  readonly width: number;\n  readonly height: number;\n  readonly color: string;\n  readonly widths: readonly number[];\n}\n\n` +
      `export const IMAGES = {\n${body}\n} as const satisfies Record<string, ImageMeta>;\n\n` +
      `export type ImageKey = keyof typeof IMAGES;\n`,
  );

  const total = results.reduce((s, r) => s + r.bytes, 0);
  console.log(`${results.length} imágenes → ${(total / 1024 / 1024).toFixed(1)} MB en public/img`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
