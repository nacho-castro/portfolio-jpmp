import { type ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import {
  TitleStrategy,
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { provideJpmpImages } from './core/image-loader';
import { SeoTitleStrategy } from './core/seo';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Antes, al cambiar de sección se mantenía el scroll de la página anterior.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({ skipInitialTransition: true }),
    ),
    // Reutiliza el HTML prerenderizado (sin parpadeo ni CLS). La hidratación incremental
    // deja como HTML estático lo que está fuera de pantalla hasta que se necesita (`@defer`).
    provideClientHydration(withIncrementalHydration()),
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
    provideJpmpImages(),
  ],
};
