import type { ImageKey } from '../core/images.generated';

export interface Obra {
  readonly image: ImageKey;
  readonly title: string;
  readonly medium: string;
  readonly size: string;
  readonly year: number;
  /** Descripción visual para lectores de pantalla y buscadores. */
  readonly alt: string;
}

export const OBRAS: readonly Obra[] = [
  {
    image: 'obras/quiensoy',
    title: '¿Quién soy? I y II',
    medium: 'Collage, fotocopia color y lápiz',
    size: '38 × 53 cm',
    year: 1999,
    alt: 'Collage en tonos sepia con un rostro dibujado a lápiz entre papeles rasgados.',
  },
  {
    image: 'obras/super1',
    title: 'Superposiciones I',
    medium: 'Collage, transferencia y lápiz',
    size: '30 × 39 cm',
    year: 1995,
    alt: 'Collage de papeles superpuestos en ocres y rojizos con transferencias de motivos circulares.',
  },
  {
    image: 'obras/super2',
    title: 'Superposiciones II',
    medium: 'Collage, transferencia y lápiz',
    size: '30 × 39 cm',
    year: 1995,
    alt: 'Collage de papeles superpuestos en rojos, ocres y grises con transferencias.',
  },
  {
    image: 'obras/tiempo',
    title: 'Tiempo de Reconstrucción',
    medium: 'Collage',
    size: '28 × 32 cm',
    year: 1995,
    alt: 'Collage de relojes circulares superpuestos en tonos azules y grises.',
  },
  {
    image: 'obras/madrehija',
    title: 'Madre e hija',
    medium: 'Técnica mixta sobre tela',
    size: '70 × 90 cm',
    year: 2010,
    alt: 'Composición en azules y turquesas con dos figuras entrelazadas hechas de fragmentos de color.',
  },
  {
    image: 'obras/encuentros',
    title: 'Encuentros y partidas',
    medium: 'Técnica mixta sobre tela',
    size: '70 × 90 cm',
    year: 2010,
    alt: 'Composición abstracta en azules, verdes y celestes con formas fragmentadas.',
  },
  {
    image: 'obras/mapa',
    title: 'Mapa interior saturado',
    medium: 'Técnica mixta sobre tela',
    size: '70 × 110 cm',
    year: 2010,
    alt: 'Líneas ondulantes en colores saturados: azul, amarillo, rojo y verde.',
  },
  {
    image: 'obras/ojosmar',
    title: 'Sus ojos son de mar',
    medium: 'Técnica mixta sobre tela',
    size: '80 × 100 cm',
    year: 2010,
    alt: 'Perfil de un rostro formado por fragmentos de colores sobre ondas azules y verdes.',
  },
];
