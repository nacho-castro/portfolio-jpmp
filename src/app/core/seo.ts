import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { imageUrl } from './image-loader';
import { SITE, SOCIAL_LINKS, absoluteUrl } from './site';

type JsonLd = Record<string, unknown>;

/** Datos SEO declarados en cada ruta (`data: { seo: {...} }`). */
export interface PageSeo {
  readonly description: string;
  /** Ruta absoluta de la imagen para compartir (por defecto `SITE.ogImage`). */
  readonly image?: string;
  readonly imageAlt?: string;
  /** Tipo schema.org de la página (WebPage, AboutPage, CollectionPage, ProfilePage…). */
  readonly pageType?: string;
  /** Nodos JSON-LD adicionales específicos de la página. */
  readonly jsonLd?: () => JsonLd[];
  /** `noindex` para páginas que no deben aparecer en buscadores (p. ej. 404). */
  readonly noindex?: boolean;
}

export const PERSON_ID = `${SITE.url}/#jorgelina`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function personJsonLd(): JsonLd {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.artist,
    alternateName: SITE.shortName,
    jobTitle: ['Artista visual', 'Profesora Nacional de Bellas Artes'],
    description: SITE.description,
    url: `${SITE.url}/`,
    image: absoluteUrl(imageUrl('profile', 640)),
    nationality: { '@type': 'Country', name: 'Argentina' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.locality,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    knowsAbout: [
      'Artes visuales',
      'Collage',
      'Técnica mixta',
      'Pintura',
      'Dibujo',
      'Educación artística',
      'Memoria e identidad',
    ],
    sameAs: [...SOCIAL_LINKS.map((s) => s.url), SITE.linktreeUrl],
  };
}

/**
 * Actualiza `<title>`, meta description, canonical, Open Graph, Twitter Card y JSON-LD
 * en cada navegación. Como el sitio se prerenderiza, todo queda en el HTML estático
 * que leen buscadores y crawlers de IA (que no ejecutan JavaScript).
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const pageTitle = this.buildTitle(snapshot);
    const seo = (route.data['seo'] as PageSeo | undefined) ?? { description: SITE.description };
    const path = snapshot.url.split(/[?#]/)[0] ?? '/';
    this.apply(pageTitle, seo, path);
  }

  private apply(pageTitle: string | undefined, seo: PageSeo, path: string): void {
    // En la home el nombre va primero; en el resto, primero el tema de la página.
    const fullTitle = !pageTitle
      ? SITE.artist
      : path === '/'
        ? `${SITE.artist} | ${pageTitle}`
        : `${pageTitle} | ${SITE.artist}`;
    const url = absoluteUrl(path);
    const image = absoluteUrl(seo.image ?? SITE.ogImage);

    this.title.setTitle(fullTitle);
    this.setName('description', seo.description);
    this.setName(
      'robots',
      seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    );
    this.setProperty('og:type', path === '/' ? 'website' : 'article');
    this.setProperty('og:site_name', SITE.name);
    this.setProperty('og:locale', SITE.locale);
    this.setProperty('og:title', fullTitle);
    this.setProperty('og:description', seo.description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', image);
    this.setProperty('og:image:alt', seo.imageAlt ?? `Obra de ${SITE.artist}`);
    this.setName('twitter:card', 'summary_large_image');
    this.setName('twitter:title', fullTitle);
    this.setName('twitter:description', seo.description);
    this.setName('twitter:image', image);
    this.setCanonical(seo.noindex ? null : url);
    this.setJsonLd(this.buildGraph(fullTitle, seo, url));
  }

  private buildGraph(name: string, seo: PageSeo, url: string): JsonLd {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        personJsonLd(),
        {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          url: `${SITE.url}/`,
          name: SITE.name,
          alternateName: SITE.artist,
          inLanguage: 'es-AR',
          publisher: { '@id': PERSON_ID },
        },
        {
          '@type': seo.pageType ?? 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name,
          description: seo.description,
          inLanguage: 'es-AR',
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': PERSON_ID },
          ...(seo.pageType === 'ProfilePage' ? { mainEntity: { '@id': PERSON_ID } } : {}),
        },
        ...(seo.jsonLd?.() ?? []),
      ],
    };
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(href: string | null): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      head.appendChild(link);
    }
    link.href = href;
  }

  private setJsonLd(data: JsonLd): void {
    const head = this.document.head;
    let script = head.querySelector<HTMLScriptElement>('script#jsonld');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'jsonld';
      script.type = 'application/ld+json';
      head.appendChild(script);
    }
    // Escapar `<` evita cerrar el <script> desde el contenido (defensa contra inyección).
    const json = JSON.stringify(data).replace(/</g, '\\u003c');
    if (script.textContent === json) return;
    const policy = jsonLdPolicy(this.document);
    (script as { textContent: unknown }).textContent = policy ? policy.createScript(json) : json;
  }
}

interface ScriptPolicy {
  createScript(input: string): unknown;
}

let cachedPolicy: ScriptPolicy | null | undefined;

/**
 * La CSP exige Trusted Types (`require-trusted-types-for 'script'`). Esta política sólo
 * se usa para el JSON-LD (datos, no código ejecutable) y debe figurar en la directiva
 * `trusted-types` de firebase.json.
 */
function jsonLdPolicy(document: Document): ScriptPolicy | null {
  if (cachedPolicy !== undefined) return cachedPolicy;
  const tt = (
    document.defaultView as
      | (Window & {
          trustedTypes?: {
            createPolicy(name: string, rules: { createScript(s: string): string }): ScriptPolicy;
          };
        })
      | null
  )?.trustedTypes;
  cachedPolicy = tt ? tt.createPolicy('jpmp#jsonld', { createScript: (s) => s }) : null;
  return cachedPolicy;
}
