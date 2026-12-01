import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { WikiLink } from './wiki-link';

@Component({
  imports: [WikiLink],
  template: `<app-wiki-link article="Ejército_Revolucionario_del_Pueblo_(Argentina)"
    >ERP</app-wiki-link
  >`,
})
class Host {}

describe('WikiLink', () => {
  it('enlaza a Wikipedia en español, en pestaña nueva y con aviso accesible', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const a = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    expect(a.href).toBe(
      'https://es.wikipedia.org/wiki/Ej%C3%A9rcito_Revolucionario_del_Pueblo_(Argentina)',
    );
    expect(a.target).toBe('_blank');
    expect(a.rel).toBe('noopener noreferrer');
    expect(a.textContent).toContain('ERP');
    expect(a.textContent).toContain('Wikipedia, se abre en una pestaña nueva');
  });
});
