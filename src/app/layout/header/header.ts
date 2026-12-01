import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { Icon } from '../../shared/icon/icon';
import { ArtImage } from '../../shared/image/art-image';

export interface NavItem {
  readonly path: string;
  readonly label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { path: '/', label: 'Inicio' },
  { path: '/about', label: 'Sobre mí' },
  { path: '/obras', label: 'Obras' },
  { path: '/muestras', label: 'Muestras' },
  { path: '/taller', label: 'Taller' },
];

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ArtImage, Icon],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close()' },
})
export class Header {
  protected readonly items = NAV_ITEMS;
  protected readonly open = signal(false);

  constructor() {
    // Cierra el menú móvil al navegar (antes quedaba abierto tapando el contenido).
    const sub = inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.close());
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  close(): void {
    this.open.set(false);
  }
}
