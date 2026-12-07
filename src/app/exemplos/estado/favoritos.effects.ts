// EFFECT: efeitos colaterais (HTTP, localStorage) ficam fora do reducer.
import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { tap, withLatestFrom } from 'rxjs';
import { FavoritosActions } from './favoritos.actions';
import { favoritosFeature } from './favoritos.feature';

export const persistirFavoritos = createEffect(
  (actions$ = inject(Actions), store = inject(Store)) =>
    actions$.pipe(
      ofType(FavoritosActions.alternar),
      withLatestFrom(store.select(favoritosFeature.selectIds)),
      tap(([, ids]) => localStorage.setItem('exemplo.favoritos', JSON.stringify(ids))),
    ),
  { functional: true, dispatch: false },
);
// DESAFIO: este exemplo grava, mas não recupera ao abrir a aplicação. O RF14 pede os dois.
