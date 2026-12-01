import { TestBed } from '@angular/core/testing';
import { provideJpmpImages } from '../../core/image-loader';
import { Lightbox, type LightboxItem } from './lightbox';

const ITEMS: LightboxItem[] = [
  { key: 'obras/mapa', alt: 'Líneas ondulantes', caption: 'Mapa interior saturado' },
  { key: 'obras/ojosmar', alt: 'Perfil de un rostro', caption: 'Sus ojos son de mar' },
];

describe('Lightbox', () => {
  async function setup() {
    TestBed.configureTestingModule({ imports: [Lightbox], providers: [provideJpmpImages()] });
    const fixture = TestBed.createComponent(Lightbox);
    fixture.componentRef.setInput('items', ITEMS);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector('dialog')!;
    const caption = () => el.querySelector('figcaption')?.textContent?.replace(/\s+/g, ' ').trim();
    return { fixture, el, dialog, caption };
  }

  it('abre en el índice pedido y devuelve el foco al cerrar', async () => {
    const { fixture, dialog, caption } = await setup();
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();

    fixture.componentInstance.open(1);
    await fixture.whenStable();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(caption()).toContain('Sus ojos son de mar');
    expect(caption()).toContain('2 de 2');

    fixture.componentInstance.close();
    await fixture.whenStable();
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });

  it('navega con las flechas del teclado de forma circular', async () => {
    const { fixture, dialog, caption } = await setup();
    fixture.componentInstance.open(0);
    await fixture.whenStable();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await fixture.whenStable();
    expect(caption()).toContain('Sus ojos son de mar');
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(caption()).toContain('Mapa interior saturado');
  });

  it('los controles tienen nombre accesible', async () => {
    const { el } = await setup();
    const labels = [...el.querySelectorAll('button')].map((b) => b.getAttribute('aria-label'));
    expect(labels).toEqual(['Cerrar visor', 'Imagen anterior', 'Imagen siguiente']);
  });
});
