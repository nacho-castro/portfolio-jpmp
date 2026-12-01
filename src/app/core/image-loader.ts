import { IMAGE_CONFIG, IMAGE_LOADER, type ImageLoaderConfig } from '@angular/common';
import type { Provider } from '@angular/core';
import { IMAGES, type ImageKey, type ImageMeta } from './images.generated';

/** Anchos del srcset responsivo; deben existir en `WIDTHS` de `scripts/optimize-images.mjs`. */
export const IMAGE_BREAKPOINTS = [320, 480, 640, 800, 960, 1280, 1600] as const;
const DEFAULT_WIDTH = 960;

export const isImageKey = (key: string): key is ImageKey => Object.hasOwn(IMAGES, key);

export function imageMeta(key: ImageKey): ImageMeta {
  return IMAGES[key];
}

/**
 * Devuelve la URL del WebP generado más chico que cubra `width`
 * (o el más grande disponible si la imagen original es más chica).
 */
export function imageUrl(key: ImageKey, width: number = DEFAULT_WIDTH): string {
  const { hash, widths } = IMAGES[key];
  const best = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `/img/${key}.${hash}-${best}.webp`;
}

/** Loader de `NgOptimizedImage`: traduce `ngSrc="obras/mapa"` a los archivos generados. */
export function jpmpImageLoader({ src, width }: ImageLoaderConfig): string {
  return isImageKey(src) ? imageUrl(src, width) : src;
}

export const provideJpmpImages = (): Provider[] => [
  { provide: IMAGE_LOADER, useValue: jpmpImageLoader },
  {
    provide: IMAGE_CONFIG,
    useValue: { breakpoints: [...IMAGE_BREAKPOINTS], disableImageSizeWarning: true },
  },
];
