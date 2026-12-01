import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { WhatsappButton } from './layout/whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, WhatsappButton],
  templateUrl: './app.html',
  styleUrl: './global.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);

  constructor() {
    // Los anclas (#seccion) no deben quedar tapadas por el header fijo.
    inject(ViewportScroller).setOffset(() => [
      0,
      (this.document.querySelector('.header')?.getBoundingClientRect().height ?? 72) + 16,
    ]);
    // Accesibilidad: tras navegar, mover el foco al contenido principal para que
    // lectores de pantalla anuncien la nueva página (las SPA no lo hacen solas).
    const sub = inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        skip(1),
      )
      .subscribe(() => this.focusMain(true));
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  /** Con `<base href="/">`, un `href="#main"` navegaría a la home: se maneja a mano. */
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.focusMain(false);
  }

  private focusMain(preventScroll: boolean): void {
    this.document.getElementById('main')?.focus({ preventScroll });
  }
}
