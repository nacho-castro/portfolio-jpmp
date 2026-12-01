import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="container page-header not-found">
      <p class="eyebrow">Error 404</p>
      <h1>No encontramos esta página</h1>
      <p class="lead">Puede que el enlace esté roto o que la página se haya movido.</p>
      <div class="actions">
        <a class="btn" routerLink="/">Volver al inicio</a>
        <a class="btn btn--outline" routerLink="/obras">Ver obras</a>
      </div>
    </div>
  `,
  styles: `
    .not-found {
      min-block-size: 50vh;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NotFound {}
