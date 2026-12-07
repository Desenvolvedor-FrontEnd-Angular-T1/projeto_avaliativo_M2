// VALIDADOR PERSONALIZADO: devolve null quando está certo, ou um objeto com o erro.
// Uso: titulo: ['', [Validators.required, semApenasEspacos]]
import { AbstractControl, ValidationErrors } from '@angular/forms';

export function semApenasEspacos(controle: AbstractControl): ValidationErrors | null {
  const valor = String(controle.value ?? '');
  const soEspacos = valor.length > 0 && valor.trim().length === 0;
  return soEspacos ? { apenasEspacos: true } : null;
}
