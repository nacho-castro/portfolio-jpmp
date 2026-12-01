import { isImageKey } from '../core/image-loader';
import { SITE, SOCIAL_LINKS, whatsappUrl } from '../core/site';
import { MUESTRAS } from './muestras';
import { OBRAS } from './obras';
import { TALLERES } from './talleres';

/** Controles de calidad del contenido: accesibilidad y SEO dependen de estos datos. */
describe('contenido', () => {
  const allImages = [
    ...OBRAS.map((o) => ({ key: o.image, alt: o.alt })),
    ...MUESTRAS.flatMap((m) => m.images),
    ...TALLERES.map((t) => ({ key: t.image, alt: t.alt })),
  ];

  it('todas las imágenes existen en el manifiesto y tienen texto alternativo útil', () => {
    for (const { key, alt } of allImages) {
      expect(isImageKey(key), key).toBe(true);
      expect(alt.trim().length, `alt de ${key}`).toBeGreaterThan(15);
      expect(alt).not.toMatch(/^imagen( de)?\b/i);
    }
  });

  it('las obras tienen año plausible y datos completos', () => {
    for (const obra of OBRAS) {
      expect(obra.year).toBeGreaterThanOrEqual(1970);
      expect(obra.year).toBeLessThanOrEqual(new Date().getFullYear());
      expect(obra.title && obra.medium && obra.size).toBeTruthy();
    }
  });

  it('los ids de muestras son únicos (se usan como anclas y aria-labelledby)', () => {
    const ids = MUESTRAS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('los enlaces externos usan HTTPS', () => {
    for (const url of [...SOCIAL_LINKS.map((s) => s.url), SITE.catalogUrl, SITE.linktreeUrl]) {
      expect(url.startsWith('https://'), url).toBe(true);
    }
  });

  it('el enlace de WhatsApp usa formato internacional y codifica el mensaje', () => {
    const url = new URL(whatsappUrl('Hola & chau'));
    expect(url.hostname).toBe('wa.me');
    expect(url.pathname).toMatch(/^\/549\d{10}$/);
    expect(url.searchParams.get('text')).toBe('Hola & chau');
  });
});
