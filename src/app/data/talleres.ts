import type { ImageKey } from '../core/images.generated';

export interface Taller {
  readonly audience: string;
  readonly image: ImageKey;
  readonly alt: string;
  readonly description: string;
}

export const TALLERES: readonly Taller[] = [
  {
    audience: 'Adultos',
    image: 'taller/adultos',
    alt: 'Manos pintando con acuarelas sobre una mesa con paletas y pinceles.',
    description:
      'El taller para adultos comienza con las bases del dibujo y sus elementos (puntos, líneas, texturas), pasando a composición de obras figurativas o abstractas según el objetivo de cada alumno. Vemos proporción de objetos, figura humana, retrato, partes del rostro, paisaje, espacialidad, volumen, perspectiva, color, figura-fondo, superposición, etc.',
  },
  {
    audience: 'Jóvenes',
    image: 'taller/tallercasa',
    alt: 'Mesa de trabajo del taller con materiales de arte y obras colgadas en la pared.',
    description:
      'El taller de adolescentes, ya sea de modo individual o grupal, aborda el trabajo de líneas, formas y figuras, pasando luego a rostros, expresiones faciales y composición de la figura humana. Esto es trabajado por medio de la creación de dibujos, pintura, collage, cómics, anime, historietas, retratos, dibujos fantásticos, figuración y abstracción. Las propuestas son adaptadas a las preferencias y búsquedas de cada alumno.',
  },
  {
    audience: 'Niños',
    image: 'taller/joven',
    alt: 'Dibujo a lápiz de unos labios, con lápices de colores y una regla sobre la mesa.',
    description:
      'En el taller de niños exploraremos diferentes materiales en un ámbito lúdico y artístico para que incorporen el arte a través del juego. Haremos collages, dibujos, pinturas, manualidades, aprendiendo al mismo tiempo diferentes estilos artísticos.',
  },
];
