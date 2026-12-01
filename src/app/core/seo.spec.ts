import { DOCUMENT } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { type PageSeo, SeoTitleStrategy } from './seo';

@Component({ template: '' })
class Dummy {}

const seo = (value: PageSeo) => ({ seo: value });

describe('SeoTitleStrategy', () => {
  let router: Router;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: Dummy, title: 'Inicio', data: seo({ description: 'Home' }) },
          {
            path: 'obras',
            component: Dummy,
            title: 'Obras',
            data: seo({
              description: 'Galería de obras',
              pageType: 'CollectionPage',
              jsonLd: () => [{ '@type': 'ItemList', name: '</script><b>x' }],
            }),
          },
          {
            path: '404',
            component: Dummy,
            title: 'No encontrada',
            data: seo({ description: 'Nada', noindex: true }),
          },
        ]),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
      ],
    });
    router = TestBed.inject(Router);
    doc = TestBed.inject(DOCUMENT);
  });

  const meta = (attr: string) => doc.head.querySelector(`meta[${attr}]`)?.getAttribute('content');

  it('actualiza título, descripción, canonical y Open Graph', async () => {
    await router.navigateByUrl('/obras?ref=x#top');
    expect(doc.title).toBe('Obras | Jorgelina Paula Molina Planas');
    expect(meta('name="description"')).toBe('Galería de obras');
    expect(meta('property="og:url"')).toBe('https://jorgelinapmp.com.ar/obras');
    expect(meta('name="robots"')).toContain('index, follow');
    expect(doc.head.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href).toBe(
      'https://jorgelinapmp.com.ar/obras',
    );
  });

  it('en la home pone el nombre primero', async () => {
    await router.navigateByUrl('/');
    expect(doc.title).toBe('Jorgelina Paula Molina Planas | Inicio');
  });

  it('genera JSON-LD válido con @graph y escapa "<"', async () => {
    await router.navigateByUrl('/obras');
    const script = doc.getElementById('jsonld') as HTMLScriptElement;
    expect(script.type).toBe('application/ld+json');
    expect(script.textContent).not.toContain('</script>');
    const types = JSON.parse(script.textContent ?? '{}')['@graph'].map(
      (n: Record<string, unknown>) => n['@type'],
    );
    expect(types).toEqual(['Person', 'WebSite', 'CollectionPage', 'ItemList']);
    expect(doc.querySelectorAll('script#jsonld').length).toBe(1);
  });

  it('las páginas noindex no tienen canonical', async () => {
    await router.navigateByUrl('/obras');
    await router.navigateByUrl('/404');
    expect(meta('name="robots"')).toBe('noindex, follow');
    expect(doc.head.querySelector('link[rel=canonical]')).toBeNull();
  });
});
