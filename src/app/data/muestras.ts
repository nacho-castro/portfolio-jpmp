import type { ImageKey } from '../core/images.generated';

export interface MuestraImage {
  readonly key: ImageKey;
  readonly alt: string;
}

export interface Muestra {
  readonly id: string;
  readonly title: string;
  readonly place?: string;
  readonly description?: string;
  readonly images: readonly MuestraImage[];
}

export const MUESTRAS: readonly Muestra[] = [
  {
    id: 'roma',
    title: 'Muestra G.I.R, Roma',
    place: 'Casa della Memoria, Roma (Italia)',
    images: [
      {
        key: 'muestras/roma',
        alt: 'Vestido blanco suspendido del techo junto a paneles con fotografías y visitantes.',
      },
      {
        key: 'muestras/roma2',
        alt: 'Vitrina con cartas, fotografías y recortes de diarios del archivo personal.',
      },
      {
        key: 'muestras/roma3',
        alt: 'Sala con el vestido suspendido, cartas colgantes y una vitrina con documentos.',
      },
    ],
  },
  {
    id: 'otamendi',
    title: 'Muestra G.I.R, Palacio Otamendi',
    place: 'Palacio Otamendi, San Fernando (Buenos Aires)',
    images: [
      {
        key: 'muestras/otamendi',
        alt: 'Sala del Palacio Otamendi con obras enmarcadas en las paredes blancas.',
      },
      {
        key: 'muestras/vestido1',
        alt: 'Vestido blanco junto a una ventana, rodeado de cartas y fotografías colgantes.',
      },
      {
        key: 'muestras/otamendi2',
        alt: 'Sala con pinturas de colores vibrantes colgadas en las paredes.',
      },
    ],
  },
  {
    id: 'pilar',
    title: 'Muestra G.I.R, Casa de la Memoria de Pilar',
    place: 'Casa de la Memoria, Pilar (Buenos Aires)',
    images: [
      {
        key: 'muestras/pilar',
        alt: 'Vestido blanco junto a un mueble antiguo de madera con fotografías familiares.',
      },
      {
        key: 'muestras/pilar2',
        alt: 'Una visitante observa la instalación de muñecas iluminada en la penumbra.',
      },
      {
        key: 'muestras/pilar3',
        alt: 'Instalación «Juguetes» con muebles de juguete y un panel de fotografías.',
      },
      {
        key: 'muestras/pilar4',
        alt: 'Una persona fotografía con su celular las obras de la muestra.',
      },
    ],
  },
  {
    id: 'juguetes',
    title: 'Muestra Juguetes',
    place: 'Biblioteca Nacional, Buenos Aires',
    description:
      'La obra «JUGUETES», perteneciente a la Muestra G.I.R, es la instalación que representa el momento en el que desapareció mi madre, estando con ella en Lanús. Está realizada con muñecas y muebles de juguete que fueron de mis hijos. Con los mismos elementos realicé un ploteo, video y material audiovisual. Esta muestra fue expuesta en la Biblioteca Nacional de Buenos Aires luego de la pandemia, de septiembre de 2021 a marzo de 2022.',
    images: [
      {
        key: 'muestras/juguetes',
        alt: 'Panel «Juguetes» con fotografías de la instalación y textos sobre el 15 de mayo de 1977.',
      },
      {
        key: 'muestras/juguetes2',
        alt: 'Muñecas y muebles de juguete dispuestos sobre telas de colores.',
      },
      {
        key: 'muestras/juguetes3',
        alt: 'Una muñeca iluminada en la oscuridad entre otros juguetes.',
      },
      {
        key: 'muestras/juguetes4',
        alt: 'Estantes con muebles de juguete blancos y pequeñas fotografías familiares.',
      },
      {
        key: 'muestras/juguetespilar',
        alt: 'Instalación en sala oscura con sillas de juguete y un panel de fotografías.',
      },
    ],
  },
  {
    id: 'sumergidos',
    title: 'Muestra Sumergidos',
    description:
      'La muestra «SUMERGIDOS» es una serie de fotografías realizadas en el río de San Fernando, con reflejos y composiciones abstractas que sumé luego a la muestra G.I.R.',
    images: [
      {
        key: 'muestras/sumergidos',
        alt: 'Fotografía abstracta de reflejos en el agua en azul intenso con trazos rojos y blancos.',
      },
      {
        key: 'muestras/sumergidos2',
        alt: 'Reflejos plateados y azules ondulando sobre la superficie del río.',
      },
      {
        key: 'muestras/sumergidos3',
        alt: 'Reflejos violetas y dorados sobre agua oscura.',
      },
    ],
  },
  {
    id: 'san-gines',
    title: 'Muestra G.I.R, Casa de San Ginés',
    place: 'Casa de San Ginés, Buenos Aires',
    images: [
      {
        key: 'muestras/gines',
        alt: 'Vestido blanco exhibido con cartas y documentos a su alrededor.',
      },
      {
        key: 'muestras/gines2',
        alt: 'Jorgelina conversa con un grupo de visitantes entre obras enmarcadas.',
      },
      {
        key: 'muestras/gines3',
        alt: 'Visitantes recorren la sala y fotografían las obras enmarcadas.',
      },
    ],
  },
];
