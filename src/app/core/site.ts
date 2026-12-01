import type { IconName } from '../shared/icon/icon-paths';

/** Datos globales del sitio: un único lugar para editar URLs, redes y contacto. */
export const SITE = {
  url: 'https://jorgelinapmp.com.ar',
  name: 'JPMP · Arte con vos',
  artist: 'Jorgelina Paula Molina Planas',
  shortName: 'JPMP',
  locale: 'es_AR',
  description:
    'Jorgelina Paula Molina Planas (JPMP), artista visual y profesora nacional de Bellas Artes. ' +
    'Obras, muestras de arte y taller de arte para niños, jóvenes y adultos en San Fernando, Buenos Aires y online.',
  ogImage: '/og-image.jpg',
  location: { locality: 'San Fernando', region: 'Buenos Aires', country: 'AR' },
  catalogUrl: 'https://drive.google.com/file/d/1KmxRut-rZsuYkvASZsFfJ-ETSsYVTPQX/view?usp=sharing',
  linktreeUrl: 'https://linktr.ee/jorgelinapmp',
  youtubeVideoId: 'Eo3RfYrRSss',
  /** Número en formato internacional (sin +, espacios ni el 15): 54 9 11 3657-6990. */
  whatsappNumber: '5491136576990',
  whatsappMessage: 'Hola Jorgelina, quisiera hacer una consulta sobre el taller de arte.',
} as const;

export interface SocialLink {
  readonly name: string;
  readonly url: string;
  readonly icon: IconName;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/jorgelinapmp/', icon: 'instagram' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jorgelinapmp/', icon: 'linkedin' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=700229379', icon: 'facebook' },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/channel/UCVqcIKfMtf6n0X5jsIzCM_Q',
    icon: 'youtube',
  },
  { name: 'TikTok', url: 'https://www.tiktok.com/@jorgelinapmp', icon: 'tiktok' },
];

export const whatsappUrl = (message: string = SITE.whatsappMessage): string =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const absoluteUrl = (path: string): string => new URL(path, SITE.url).toString();
