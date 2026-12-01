import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Enlace a un artículo de Wikipedia en español, para conceptos que la página
 * menciona sin desarrollar (estilo enciclopédico).
 *
 * Uso: `<app-wiki-link article="Abuelas_de_Plaza_de_Mayo">Abuelas de Plaza de Mayo</app-wiki-link>`
 */
@Component({
  selector: 'app-wiki-link',
  template: `<a class="wiki-link" [href]="href()" target="_blank" rel="noopener noreferrer"
    ><ng-content /><span class="visually-hidden">
      (artículo de Wikipedia, se abre en una pestaña nueva)</span
    ></a
  >`,
  styles: `
    .wiki-link {
      color: #3366cc; /* azul enciclopédico, 5.0:1 sobre blanco */
      text-decoration: underline;
      text-decoration-color: rgb(51 102 204 / 0.35);
    }
    .wiki-link:hover {
      text-decoration-color: currentColor;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WikiLink {
  /** Título del artículo tal como aparece en la URL (con guiones bajos). */
  readonly article = input.required<string>();
  protected readonly href = computed(
    () => `https://es.wikipedia.org/wiki/${encodeURIComponent(this.article())}`,
  );
}
