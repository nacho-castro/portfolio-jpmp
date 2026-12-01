import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import type { ImageKey } from '../../core/images.generated';
import { Icon } from '../icon/icon';
import { ArtImage } from '../image/art-image';

export interface LightboxItem {
  readonly key: ImageKey;
  readonly alt: string;
  readonly caption?: string;
}

/**
 * Visor de imágenes a pantalla completa basado en `<dialog>` nativo:
 * foco atrapado, cierre con Escape, devolución del foco y navegación con flechas.
 */
@Component({
  selector: 'app-lightbox',
  imports: [ArtImage, Icon],
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lightbox {
  readonly items = input.required<readonly LightboxItem[]>();
  readonly label = input('Visor de imágenes');

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.items()[this.index()]);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  /** Elemento que abrió el visor, para devolverle el foco al cerrar. */
  private opener: HTMLElement | null = null;

  open(index: number): void {
    this.index.set(index);
    const dialog = this.dialog().nativeElement;
    if (dialog.open) return;
    const active = dialog.ownerDocument.activeElement;
    this.opener = active instanceof HTMLElement ? active : null;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  close(): void {
    const dialog = this.dialog().nativeElement;
    if (typeof dialog.close === 'function') {
      dialog.close(); // dispara el evento `close` → onClose()
    } else {
      dialog.removeAttribute('open');
      this.onClose();
    }
  }

  protected onClose(): void {
    if (this.opener?.isConnected) this.opener.focus();
    this.opener = null;
  }

  protected step(delta: number): void {
    const total = this.items().length;
    this.index.update((i) => (i + delta + total) % total);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.step(1);
    else if (event.key === 'ArrowLeft') this.step(-1);
  }

  /** Cierra al hacer clic en el fondo (fuera del contenido). */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
