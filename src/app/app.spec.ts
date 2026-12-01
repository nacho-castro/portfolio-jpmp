import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { provideJpmpImages } from './core/image-loader';

describe('App', () => {
  async function setup() {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideJpmpImages()],
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('tiene los landmarks principales y el enlace para saltar al contenido', async () => {
    const { el } = await setup();
    expect(el.querySelector('header')).not.toBeNull();
    expect(el.querySelector('nav[aria-label="Principal"]')).not.toBeNull();
    expect(el.querySelector('main#main')).not.toBeNull();
    expect(el.querySelector('footer')).not.toBeNull();
    expect(el.querySelector('.skip-link')?.textContent).toContain('Saltar al contenido');
  });

  it('el enlace de salto enfoca el contenido sin navegar', async () => {
    const { el } = await setup();
    document.body.appendChild(el);
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    el.querySelector('.skip-link')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement?.id).toBe('main');
    el.remove();
  });

  it('los enlaces que abren pestaña nueva usan rel="noopener noreferrer" y lo anuncian', async () => {
    const { el } = await setup();
    const external = [...el.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]')];
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a.rel).toContain('noopener');
      expect(a.rel).toContain('noreferrer');
      expect(a.textContent).toContain('pestaña nueva');
    }
  });
});
