import { IMAGE_BREAKPOINTS, imageUrl, isImageKey, jpmpImageLoader } from './image-loader';
import { IMAGES } from './images.generated';

describe('image-loader', () => {
  it('elige el ancho generado más chico que cubra el pedido', () => {
    const { hash } = IMAGES['obras/banner'];
    expect(imageUrl('obras/banner', 700)).toBe(`/img/obras/banner.${hash}-800.webp`);
    expect(imageUrl('obras/banner', 320)).toBe(`/img/obras/banner.${hash}-320.webp`);
  });

  it('no pide un ancho mayor al original (usa el más grande disponible)', () => {
    const { hash, width } = IMAGES['obras/mapa'];
    expect(imageUrl('obras/mapa', 1600)).toBe(`/img/obras/mapa.${hash}-${width}.webp`);
  });

  it('traduce claves del manifiesto y deja pasar URLs desconocidas', () => {
    expect(jpmpImageLoader({ src: 'profile', width: 480 })).toMatch(
      /^\/img\/profile\.\w{8}-480\.webp$/,
    );
    expect(jpmpImageLoader({ src: 'https://example.com/a.jpg', width: 480 })).toBe(
      'https://example.com/a.jpg',
    );
  });

  it('valida claves sin aceptar propiedades heredadas', () => {
    expect(isImageKey('profile')).toBe(true);
    expect(isImageKey('toString')).toBe(false);
  });

  it('cada imagen del manifiesto tiene todos los breakpoints hasta su ancho real', () => {
    for (const [key, meta] of Object.entries(IMAGES)) {
      for (const bp of IMAGE_BREAKPOINTS.filter((b) => b < meta.width)) {
        expect(meta.widths, `${key} @${bp}`).toContain(bp);
      }
    }
  });
});
