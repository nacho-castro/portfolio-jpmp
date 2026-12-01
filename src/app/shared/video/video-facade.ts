import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import type { ImageKey } from '../../core/images.generated';
import { Icon } from '../icon/icon';
import { ArtImage } from '../image/art-image';

/**
 * "Fachada" de YouTube: muestra una miniatura local y sólo carga el reproductor
 * (≈1 MB de JS de terceros y cookies) cuando la persona hace clic.
 * Usa youtube-nocookie.com (modo de privacidad mejorada).
 */
@Component({
  selector: 'app-video-facade',
  imports: [ArtImage, Icon],
  template: `
    <div class="video">
      @if (playing()) {
        <iframe
          [src]="embedUrl()"
          [title]="title()"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      } @else {
        <button type="button" class="video__play" (click)="playing.set(true)">
          <app-art-image
            [src]="thumbnail()"
            alt=""
            fit="cover"
            sizes="(min-width: 64rem) 40rem, 100vw"
          />
          <span class="video__icon"><app-icon name="play" /></span>
          <span class="visually-hidden">Reproducir video: {{ title() }}</span>
        </button>
      }
    </div>
  `,
  styles: `
    .video {
      position: relative;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-radius: var(--radius);
      background: #111;
      box-shadow: var(--shadow);
    }
    iframe,
    .video__play,
    app-art-image {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      border: 0;
    }
    .video__play {
      padding: 0;
      background: none;
      cursor: pointer;
    }
    .video__icon {
      position: absolute;
      inset: 50% auto auto 50%;
      translate: -50% -50%;
      display: grid;
      place-items: center;
      inline-size: 4.5rem;
      block-size: 3.25rem;
      padding-inline-start: 0.2rem;
      border-radius: 0.9rem;
      background: #c4302b;
      color: #fff;
      font-size: 1.4rem;
      transition: scale 0.2s ease;
    }
    .video__play:hover .video__icon,
    .video__play:focus-visible .video__icon {
      scale: 1.1;
    }
    .video__play:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoFacade {
  readonly videoId = input.required<string>();
  readonly title = input.required<string>();
  readonly thumbnail = input.required<ImageKey>();

  protected readonly playing = signal(false);
  private readonly sanitizer = inject(DomSanitizer);

  /** El id se valida antes de marcar la URL como confiable. */
  protected readonly embedUrl = computed(() => {
    const id = this.videoId();
    if (!/^[\w-]{11}$/.test(id)) throw new Error(`ID de YouTube inválido: ${id}`);
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
    );
  });
}
