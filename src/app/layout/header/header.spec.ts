import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideJpmpImages } from '../../core/image-loader';
import { Header } from './header';

@Component({ template: '' })
class Dummy {}

describe('Header', () => {
  async function setup() {
    TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([
          { path: '', component: Dummy },
          { path: 'obras', component: Dummy },
        ]),
        provideJpmpImages(),
      ],
    });
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector<HTMLButtonElement>('.header__toggle')!;
    return { fixture, el, toggle };
  }

  it('muestra los 5 enlaces de navegación', async () => {
    const { el } = await setup();
    const labels = [...el.querySelectorAll('.header__link')].map((a) => a.textContent?.trim());
    expect(labels).toEqual(['Inicio', 'Sobre mí', 'Obras', 'Muestras', 'Taller']);
  });

  it('el botón de menú refleja su estado con aria-expanded y texto accesible', async () => {
    const { fixture, el, toggle } = await setup();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-controls')).toBe('main-nav');
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.textContent).toContain('Cerrar menú');
    expect(el.querySelector('#main-nav')?.classList).toContain('is-open');
  });

  it('se cierra con Escape', async () => {
    const { fixture, toggle } = await setup();
    toggle.click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('se cierra al navegar y marca la página actual con aria-current', async () => {
    const { fixture, el, toggle } = await setup();
    toggle.click();
    await fixture.whenStable();
    await TestBed.inject(Router).navigateByUrl('/obras');
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    const current = el.querySelector('[aria-current="page"]');
    expect(current?.textContent?.trim()).toBe('Obras');
  });
});
