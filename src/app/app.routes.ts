import type { Routes } from '@angular/router';
import { imageUrl } from './core/image-loader';
import { PERSON_ID, type PageSeo } from './core/seo';
import { SITE, absoluteUrl, whatsappUrl } from './core/site';
import { MUESTRAS } from './data/muestras';
import { OBRAS } from './data/obras';
import { TALLERES } from './data/talleres';

const seo = (value: PageSeo) => ({ seo: value });

export const routes: Routes = [
  {
    path: '',
    title: 'Artista visual y taller de arte JPMP',
    loadComponent: () => import('./pages/home/home'),
    data: seo({ description: SITE.description }),
  },
  // URL histórica: se mantiene para no romper enlaces (Firebase también redirige con 301).
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  {
    path: 'about',
    title: 'Biografía',
    loadComponent: () => import('./pages/about/about'),
    data: seo({
      description:
        'Biografía de Jorgelina Paula Molina Planas: hija de desaparecidos, nieta restituida n.º 25, ' +
        'artista visual y profesora de Bellas Artes. Un recorrido por su historia y su obra.',
      pageType: 'ProfilePage',
      image: imageUrl('profile2', 1080),
      imageAlt: `Retrato de ${SITE.artist}`,
    }),
  },
  {
    path: 'obras',
    title: 'Obras',
    loadComponent: () => import('./pages/obras/obras'),
    data: seo({
      description:
        'Obras de Jorgelina Paula Molina Planas: collage, transferencia y técnica mixta sobre tela. ' +
        'Series sobre identidad, memoria y reconstrucción. Acceso al catálogo completo.',
      pageType: 'CollectionPage',
      jsonLd: () => [
        {
          '@type': 'ItemList',
          name: 'Obras de Jorgelina Paula Molina Planas',
          itemListElement: OBRAS.map((obra, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'VisualArtwork',
              name: obra.title,
              description: obra.alt,
              artMedium: obra.medium,
              dateCreated: String(obra.year),
              size: obra.size,
              image: absoluteUrl(imageUrl(obra.image, 1280)),
              creator: { '@id': PERSON_ID },
            },
          })),
        },
      ],
    }),
  },
  {
    path: 'muestras',
    title: 'Muestras de arte',
    loadComponent: () => import('./pages/muestras/muestras'),
    data: seo({
      description:
        'Muestra G.I.R (Geografías Interiores Reconstrucción) y otras exposiciones de Jorgelina Paula ' +
        'Molina Planas en Roma, Biblioteca Nacional, Palacio Otamendi, Pilar y San Ginés.',
      pageType: 'CollectionPage',
      image: imageUrl('muestras/vestido1', 1280),
      imageAlt: 'Instalación de la Muestra G.I.R con un vestido blanco y cartas colgantes',
      jsonLd: () => [
        {
          '@type': 'ItemList',
          name: 'Muestras de arte',
          itemListElement: MUESTRAS.map((m, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'CreativeWork',
              name: m.title,
              ...(m.description ? { description: m.description } : {}),
              ...(m.place ? { locationCreated: { '@type': 'Place', name: m.place } } : {}),
              image: m.images.map((img) => absoluteUrl(imageUrl(img.key, 1280))),
              creator: { '@id': PERSON_ID },
            },
          })),
        },
      ],
    }),
  },
  {
    path: 'taller',
    title: 'Taller de arte en San Fernando y online',
    loadComponent: () => import('./pages/taller/taller'),
    data: seo({
      description:
        'Clases de arte personalizadas para niños, jóvenes y adultos en San Fernando, Buenos Aires, ' +
        'y online. Dibujo, pintura, collage y color con la artista Jorgelina Paula Molina Planas.',
      image: imageUrl('taller/pintar', 1280),
      imageAlt: 'Jorgelina pintando en su taller',
      jsonLd: () => [
        {
          '@type': 'Service',
          name: 'Taller de arte JPMP',
          serviceType: 'Clases de arte',
          provider: { '@id': PERSON_ID },
          areaServed: [
            { '@type': 'City', name: 'San Fernando, Buenos Aires' },
            { '@type': 'Place', name: 'Online' },
          ],
          availableChannel: { '@type': 'ServiceChannel', serviceUrl: whatsappUrl() },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Talleres',
            itemListElement: TALLERES.map((t) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `Taller de arte para ${t.audience.toLowerCase()}`,
                description: t.description,
              },
            })),
          },
        },
      ],
    }),
  },
  // `/404` se prerenderiza y se copia a `404.html`, que Firebase sirve con estado 404.
  ...['404', '**'].map((path) => ({
    path,
    title: 'Página no encontrada',
    loadComponent: () => import('./pages/not-found/not-found'),
    data: seo({ description: 'La página que buscás no existe.', noindex: true }),
  })),
];
