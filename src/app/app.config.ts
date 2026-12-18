// Configuração global (providers). Cada recurso do Angular é "ligado" aqui.
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { idiomaInterceptor } from './exemplos/interceptor/idioma-interceptor';
import { persistirFavoritos } from './exemplos/estado/favoritos.effects';
import { favoritosFeature } from './exemplos/estado/favoritos.feature';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: o parâmetro da rota chega como input() no componente.
    provideRouter(routes, withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    // Os itens abaixo usam os EXEMPLOS: substitua pelos seus ao desenvolver.
    provideHttpClient(withInterceptors([idiomaInterceptor])),
    provideStore(),
    provideState(favoritosFeature),
    provideEffects({ persistirFavoritos }),
    provideStoreDevtools({ maxAge: 25 }),
  ],
};
