import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICONS, type IconName } from './icon-paths';

/**
 * Ícono SVG decorativo (`aria-hidden`). El texto accesible lo aporta el control que lo contiene.
 */
@Component({
  selector: 'app-icon',
  template: `
    <svg [attr.viewBox]="icon().viewBox" aria-hidden="true" focusable="false">
      <path [attr.d]="icon().d" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      inline-size: 1em;
      block-size: 1em;
      flex-shrink: 0;
    }
    svg {
      inline-size: 100%;
      block-size: 100%;
      fill: currentColor;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly icon = computed(() => ICONS[this.name()]);
}
