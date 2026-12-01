import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import type { ImageKey } from '../../core/images.generated';
import { Icon } from '../icon/icon';
import { ArtImage } from '../image/art-image';

export interface CarouselSlide {
  readonly key: ImageKey;
  readonly alt: string;
  readonly caption?: string;
  /** `object-position` para encuadrar el recorte. */
  readonly position?: string;
}

/**
 * Carrusel accesible (patrón WAI-ARIA APG "auto-rotating carousel"):
 * botón de pausa, pausa al pasar el mouse o enfocar, respeta `prefers-reduced-motion`
 * y sólo rota en el navegador (no durante el prerender).
 */
@Component({
  selector: 'app-carousel',
  imports: [ArtImage, Icon],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
  },
})
export class Carousel {
  readonly slides = input.required<readonly CarouselSlide[]>();
  readonly label = input.required<string>();
  /** Milisegundos entre diapositivas (WCAG 2.2.2: siempre con control de pausa). */
  readonly interval = input(6000);

  protected readonly active = signal(0);
  /**
   * Diapositivas cuya imagen ya se puede cargar. Al inicio sólo la primera (LCP): las demás
   * se piden justo antes de mostrarse, para no competir por ancho de banda con la carga inicial.
   */
  protected readonly loaded = signal<ReadonlySet<number>>(new Set([0]));
  /** El usuario activó la rotación (se desactiva con el botón o si prefiere menos movimiento). */
  protected readonly playing = signal(false);
  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly rotating = computed(
    () => this.playing() && !this.hovered() && !this.focused(),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      this.playing.set(!reduceMotion);
      // Precarga la siguiente diapositiva a mitad del primer intervalo.
      const preload = window.setTimeout(() => this.markLoaded(1), this.interval() / 2);
      const id = window.setInterval(() => {
        if (this.rotating()) this.next();
      }, this.interval());
      destroyRef.onDestroy(() => {
        window.clearTimeout(preload);
        window.clearInterval(id);
      });
    });
  }

  next(): void {
    this.goTo(this.active() + 1);
  }

  prev(): void {
    this.goTo(this.active() - 1);
  }

  goTo(index: number): void {
    const total = this.slides().length;
    const target = (index + total) % total;
    this.markLoaded(target, target + 1);
    this.active.set(target);
  }

  private markLoaded(...indexes: number[]): void {
    const total = this.slides().length;
    const next = new Set(this.loaded());
    for (const i of indexes) next.add(i % total);
    if (next.size !== this.loaded().size) this.loaded.set(next);
  }

  protected togglePlay(): void {
    this.playing.update((p) => !p);
  }
}
