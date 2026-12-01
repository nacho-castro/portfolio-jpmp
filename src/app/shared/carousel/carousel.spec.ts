import { TestBed } from '@angular/core/testing';
import { provideJpmpImages } from '../../core/image-loader';
import { Carousel, type CarouselSlide } from './carousel';

const SLIDES: CarouselSlide[] = [
  { key: 'obras/banner', alt: 'Uno' },
  { key: 'obras/encuentros', alt: 'Dos' },
  { key: 'obras/madrehija', alt: 'Tres' },
];

describe('Carousel', () => {
  async function setup() {
    TestBed.configureTestingModule({ imports: [Carousel], providers: [provideJpmpImages()] });
    const fixture = TestBed.createComponent(Carousel);
    fixture.componentRef.setInput('slides', SLIDES);
    fixture.componentRef.setInput('label', 'Obras destacadas');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const activeLabel = () =>
      el.querySelector('.carousel__dot[aria-current]')?.getAttribute('aria-label');
    return { fixture, el, activeLabel };
  }

  it('expone semántica de carrusel accesible', async () => {
    const { el } = await setup();
    const region = el.querySelector('section')!;
    expect(region.getAttribute('aria-roledescription')).toBe('carrusel');
    expect(region.getAttribute('aria-label')).toBe('Obras destacadas');
    const slides = el.querySelectorAll('[aria-roledescription="diapositiva"]');
    expect(slides.length).toBe(3);
    expect(slides[1]?.getAttribute('aria-hidden')).toBe('true');
    expect(
      el.querySelector('[aria-label="Iniciar presentación"], [aria-label="Detener presentación"]'),
    ).not.toBeNull();
  });

  it('carga sólo la imagen de la primera diapositiva al inicio', async () => {
    const { el } = await setup();
    expect(el.querySelectorAll('.carousel__slide img').length).toBe(1);
    expect(el.querySelector('.carousel__slide img')?.getAttribute('fetchpriority')).toBe('high');
  });

  it('avanza y retrocede de forma circular, cargando la imagen al mostrarla', async () => {
    const { fixture, el, activeLabel } = await setup();
    el.querySelector<HTMLButtonElement>('[aria-label="Obra anterior"]')!.click();
    await fixture.whenStable();
    expect(activeLabel()).toBe('Mostrar obra 3');
    el.querySelector<HTMLButtonElement>('[aria-label="Obra siguiente"]')!.click();
    await fixture.whenStable();
    expect(activeLabel()).toBe('Mostrar obra 1');
    expect(el.querySelectorAll('.carousel__slide img').length).toBe(3);
  });

  it('el botón de pausa alterna su etiqueta', async () => {
    const { fixture, el } = await setup();
    const btn = el.querySelector<HTMLButtonElement>('.carousel__controls button')!;
    const before = btn.getAttribute('aria-label');
    btn.click();
    await fixture.whenStable();
    expect(btn.getAttribute('aria-label')).not.toBe(before);
  });
});
