import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { imageMeta } from '../../core/image-loader';
import type { ImageKey } from '../../core/images.generated';

/**
 * Imagen optimizada a partir de una clave del manifiesto (`obras/mapa`, `profile`…).
 * - Genera `srcset` responsivo en WebP con ancho/alto reales (evita CLS).
 * - Carga diferida por defecto; `priority` para la imagen LCP (precarga + fetchpriority=high).
 * - Usa el color dominante como fondo mientras carga.
 */
@Component({
  selector: 'app-art-image',
  imports: [NgOptimizedImage],
  template: `
    <img
      [ngSrc]="src()"
      [width]="dims().width"
      [height]="dims().height"
      [alt]="alt()"
      [sizes]="displayWidth() ? undefined : sizes()"
      [priority]="priority()"
      [loading]="priority() ? undefined : loading()"
      [style.background-color]="meta().color"
      [style.object-position]="position()"
    />
  `,
  styles: `
    :host {
      display: block;
    }
    img {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }
    :host(.cover) img {
      block-size: 100%;
      object-fit: cover;
    }
    :host(.contain) {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    :host(.contain) img {
      inline-size: auto;
      max-inline-size: 100%;
      max-block-size: 100%;
      object-fit: contain;
    }
  `,
  host: { '[class.cover]': 'fit() === "cover"', '[class.contain]': 'fit() === "contain"' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArtImage {
  readonly src = input.required<ImageKey>();
  /** Texto alternativo. Usar `''` sólo si la imagen es puramente decorativa. */
  readonly alt = input.required<string>();
  /** Atributo `sizes` para elegir el ancho correcto del `srcset`. */
  readonly sizes = input('100vw');
  /** Ancho fijo en px (logo, avatares): genera `srcset` 1x/2x en lugar de responsivo. */
  readonly displayWidth = input<number>();
  readonly priority = input(false, { transform: booleanAttribute });
  readonly loading = input<'lazy' | 'eager'>('lazy');
  readonly fit = input<'natural' | 'cover' | 'contain'>('natural');
  readonly position = input<string>();

  protected readonly meta = computed(() => imageMeta(this.src()));
  protected readonly dims = computed(() => {
    const { width, height } = this.meta();
    const fixed = this.displayWidth();
    return fixed
      ? { width: fixed, height: Math.round((fixed * height) / width) }
      : { width, height };
  });
}
