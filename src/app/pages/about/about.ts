import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, SOCIAL_LINKS } from '../../core/site';
import { ArtImage } from '../../shared/image/art-image';
import { WikiLink } from '../../shared/wiki-link/wiki-link';

interface TocEntry {
  readonly id: string;
  readonly label: string;
  readonly children?: readonly TocEntry[];
}

/** Biografía con formato enciclopédico: ficha (infobox), índice, secciones y referencias. */
@Component({
  selector: 'app-about',
  imports: [ArtImage, RouterLink, WikiLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class About {
  protected readonly site = SITE;
  protected readonly socials = SOCIAL_LINKS;

  protected readonly toc: readonly TocEntry[] = [
    {
      id: 'biografia',
      label: 'Biografía',
      children: [
        { id: 'familia', label: 'Familia de origen' },
        { id: 'adopcion', label: 'Adopción y restitución' },
        { id: 'cartas', label: 'Las cartas de su abuela' },
        { id: 'reencuentro', label: 'Reencuentro con su familia biológica' },
        { id: 'formacion', label: 'Formación y vida religiosa' },
        { id: 'nombre', label: 'Recuperación de su nombre' },
      ],
    },
    { id: 'carrera', label: 'Carrera artística' },
    { id: 'docencia', label: 'Docencia' },
    { id: 'vease', label: 'Véase también' },
    { id: 'enlaces', label: 'Enlaces externos' },
  ];
}
