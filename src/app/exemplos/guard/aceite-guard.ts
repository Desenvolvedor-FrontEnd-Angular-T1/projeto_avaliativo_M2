// GUARD funcional: true libera a rota; uma UrlTree redireciona.
// Exemplo: só entra quem aceitou as regras do mural. (Login e perfil são com você!)
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const aceiteGuard: CanActivateFn = (_rota, estado) => {
  if (localStorage.getItem('exemplo.aceite') === 'sim') {
    return true;
  }
  // Guarda o destino para voltar depois.
  return inject(Router).createUrlTree(['/exemplos'], { queryParams: { voltarPara: estado.url } });
};
// Na rota: { path: 'x', canActivate: [aceiteGuard], ... }  (passe a função, não a chame)
