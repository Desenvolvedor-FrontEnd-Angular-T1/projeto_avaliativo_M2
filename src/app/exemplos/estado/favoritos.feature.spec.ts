// Reducer é função pura: testar é chamar e comparar.
import { FavoritosActions } from './favoritos.actions';
import { estadoInicial, favoritosFeature } from './favoritos.feature';

describe('favoritosFeature', () => {
  const alternar = FavoritosActions.alternar({ avisoId: 1 });

  it('marca um favorito', () => {
    expect(favoritosFeature.reducer(estadoInicial, alternar).ids).toEqual([1]);
  });

  it('desmarca quando já era favorito', () => {
    expect(favoritosFeature.reducer({ ids: [1] }, alternar).ids).toEqual([]);
  });

  it('o selector conta os favoritos', () => {
    expect(favoritosFeature.selectTotal.projector([1, 2])).toBe(2);
  });
});
