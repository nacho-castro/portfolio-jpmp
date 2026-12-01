import { RenderMode, type ServerRoute } from '@angular/ssr';

/**
 * Todas las páginas se prerenderizan a HTML estático en el build (SSG):
 * carga instantánea, SEO completo y contenido legible por crawlers de IA sin JavaScript.
 */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
