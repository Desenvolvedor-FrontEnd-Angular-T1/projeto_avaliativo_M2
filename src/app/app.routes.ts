// Mapa de rotas. Use sempre lazy loading (loadComponent / loadChildren).
import { Routes } from '@angular/router';

export const routes: Routes = [
  // TODO: acrescente aqui as rotas da TechAgenda (veja docs/01-documento-funcional.md).
  {
    path: 'exemplos',
    title: 'Exemplos comentados',
    loadComponent: () =>
      import('./exemplos/pagina-avisos/pagina-avisos').then((m) => m.PaginaAvisos),
  },
  { path: '', pathMatch: 'full', redirectTo: 'exemplos' }, // TODO: troque pela página inicial
];
