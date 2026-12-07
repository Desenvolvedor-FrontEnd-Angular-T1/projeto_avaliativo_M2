// REDUCER: função pura (estado atual + action) => estado novo. Nunca altere o estado antigo.
import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { FavoritosActions } from './favoritos.actions';

export interface FavoritosState {
  ids: number[];
}

export const estadoInicial: FavoritosState = { ids: [] };

export const favoritosFeature = createFeature({
  name: 'favoritos',
  reducer: createReducer(
    estadoInicial,
    on(FavoritosActions.alternar, (estado, { avisoId }) => ({
      ids: estado.ids.includes(avisoId)
        ? estado.ids.filter((id) => id !== avisoId)
        : [...estado.ids, avisoId],
    })),
  ),
  // SELECTOR derivado: calculado a partir do estado, sem guardar valor repetido.
  extraSelectors: ({ selectIds }) => ({
    selectTotal: createSelector(selectIds, (ids) => ids.length),
  }),
});
