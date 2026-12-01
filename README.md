# JPMP · Portfolio de Jorgelina Paula Molina Planas

Sitio de la artista visual Jorgelina Paula Molina Planas: obras, muestras, biografía y taller de arte.
→ [jorgelinapmp.com.ar](https://jorgelinapmp.com.ar/)

## Stack

- **Angular 22** (standalone, signals, zoneless, control flow `@if/@for/@defer`).
- **SSG**: todas las páginas se prerenderizan a HTML estático en el build, con hidratación
  incremental (lo que está fuera de pantalla se hidrata recién al acercarse).
- **Sin frameworks CSS ni fuentes de íconos**: CSS propio con tokens y SVG en línea.
- **Imágenes**: WebP responsivos con `NgOptimizedImage` + loader propio, nombres con hash.
- **Firebase Hosting** con cabeceras de seguridad (CSP estricta con Trusted Types, HSTS, etc.).
- **Tests**: Vitest. **Lint**: angular-eslint con reglas de accesibilidad. **Formato**: Prettier.

## Comandos

| Comando              | Qué hace                                                                      |
| -------------------- | ----------------------------------------------------------------------------- |
| `npm start`          | Servidor de desarrollo en http://localhost:4200                               |
| `npm run build`      | Build de producción + prerender + `postbuild` (404, sitemap, hashes de CSP)   |
| `npm run serve:dist` | Sirve `dist/` como Firebase (cabeceras, redirects, 404) en http://localhost:4300 |
| `npm test`           | Tests unitarios (Vitest)                                                      |
| `npm run lint`       | ESLint (TypeScript + plantillas + accesibilidad)                              |
| `npm run format`     | Prettier                                                                      |
| `npm run images`     | Regenera las imágenes optimizadas desde `images-src/`                         |
| `npm run deploy`     | Build + `firebase deploy --only hosting`                                      |

> **Importante:** desplegar siempre con `npm run deploy` (o `npm run build` antes de
> `firebase deploy`). El paso `postbuild` actualiza los hashes de la CSP en `firebase.json`;
> si se omite, el navegador bloquearía los scripts en línea de Angular.

## Cómo editar contenido

- **Textos de obras, muestras y talleres**: `src/app/data/*.ts` (tipados; cada imagen necesita
  un `alt` descriptivo, los tests lo verifican).
- **Datos generales** (URL, redes, WhatsApp, catálogo, video): `src/app/core/site.ts`.
- **SEO por página** (título, descripción, datos estructurados): `src/app/app.routes.ts`.
- **Textos largos** (biografía, presentación): las plantillas en `src/app/pages/*/*.html`.

### Agregar o reemplazar una imagen

1. Copiar el original (JPG/PNG, cualquier tamaño) a `images-src/<carpeta>/<nombre>.jpg`.
2. Ejecutar `npm run images` → genera `public/img/...webp` y actualiza
   `src/app/core/images.generated.ts`.
3. Usar la clave `<carpeta>/<nombre>` en los datos o en `<app-art-image src="...">`.

Los originales de `images-src/` **no** se publican.

## Estructura

```
src/app/
  core/       site.ts (config), seo.ts (meta, canonical, JSON-LD), image-loader.ts
  data/       contenido tipado (obras, muestras, talleres)
  layout/     header, footer, botón de WhatsApp
  pages/      home, about, obras, muestras, taller, not-found
  shared/     art-image, carousel, lightbox, video-facade, icon
  global.css  tokens y estilos globales (se incrustan en el HTML)
public/       robots.txt, llms.txt, site.webmanifest, íconos, og-image, img/ (generadas)
scripts/      optimize-images, postbuild, serve-dist
```

## SEO e IA

- HTML prerenderizado con título, descripción, canonical, Open Graph y Twitter Card por página.
- Datos estructurados schema.org (`Person`, `WebSite`, `ProfilePage`, `VisualArtwork`, `Service`).
- `sitemap.xml` generado en cada build, `robots.txt` y [`llms.txt`](public/llms.txt) para
  asistentes de IA. Para bloquear el entrenamiento de modelos, ver el comentario en `robots.txt`.
