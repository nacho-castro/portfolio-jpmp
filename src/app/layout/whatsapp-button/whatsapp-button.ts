import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappUrl } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon],
  template: `
    <a class="wsp" [href]="url" target="_blank" rel="noopener noreferrer">
      <app-icon name="whatsapp" />
      <span class="visually-hidden">Escribir por WhatsApp (se abre en una pestaña nueva)</span>
    </a>
  `,
  styles: `
    .wsp {
      position: fixed;
      inset-block-end: max(1.25rem, env(safe-area-inset-bottom));
      inset-inline-end: max(1.25rem, env(safe-area-inset-right));
      z-index: 40;
      display: grid;
      place-items: center;
      inline-size: 3.5rem;
      block-size: 3.5rem;
      border-radius: 999px;
      background: var(--color-whatsapp);
      color: #fff;
      font-size: 1.85rem;
      box-shadow: 0 6px 20px rgb(0 0 0 / 0.25);
      transition:
        scale 0.2s ease,
        background-color 0.2s;
    }
    .wsp:hover {
      scale: 1.06;
      background: var(--color-whatsapp-dark);
    }
    @media (prefers-reduced-motion: reduce) {
      .wsp {
        transition: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButton {
  protected readonly url = whatsappUrl();
}
