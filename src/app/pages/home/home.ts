import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ImageKey } from '../../core/images.generated';
import { SITE } from '../../core/site';
import { Carousel, type CarouselSlide } from '../../shared/carousel/carousel';
import { ArtImage } from '../../shared/image/art-image';
import { VideoFacade } from '../../shared/video/video-facade';

interface Highlight {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly image: ImageKey;
  readonly position?: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Carousel, ArtImage, VideoFacade],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Home {
  protected readonly site = SITE;

  protected readonly slides: readonly CarouselSlide[] = [
    {
      key: 'obras/banner',
      alt: 'Detalle de un collage en tonos ocres, rojizos y grises con transferencias.',
      caption: 'Obra de Jorgelina Paula Molina Planas',
      position: '80% 20%',
    },
    {
      key: 'obras/encuentros',
      alt: 'Detalle de «Encuentros y partidas», composición abstracta en azules y verdes.',
      caption: 'Encuentros y partidas, 2010',
      position: '50% 35%',
    },
    {
      key: 'obras/madrehija',
      alt: 'Detalle de «Madre e hija», composición en azules y turquesas.',
      caption: 'Madre e hija, 2010',
      position: '50% 40%',
    },
  ];

  protected readonly highlights: readonly Highlight[] = [
    {
      title: 'Sobre mí',
      text: 'Un recorrido por mi historia y por la búsqueda de mi identidad.',
      link: '/about',
      image: 'familia/bebe',
    },
    {
      title: 'Obras',
      text: 'Galería de mis obras y acceso al catálogo completo.',
      link: '/obras',
      image: 'obras/madrehija',
    },
    {
      title: 'Muestras',
      text: 'Exposiciones e imágenes de las instalaciones.',
      link: '/muestras',
      image: 'muestras/vestido1',
      position: '10% 20%',
    },
    {
      title: 'Taller de arte',
      text: 'Clases para niños, jóvenes y adultos, presenciales y online.',
      link: '/taller',
      image: 'taller/adultos',
    },
  ];
}
