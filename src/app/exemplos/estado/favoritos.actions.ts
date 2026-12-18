// ACTIONS descrevem O QUE aconteceu. Quem decide o que muda é o reducer.
import { createActionGroup, props } from '@ngrx/store';

export const FavoritosActions = createActionGroup({
  source: 'Favoritos',
  events: {
    Alternar: props<{ avisoId: number }>(),
  },
});
