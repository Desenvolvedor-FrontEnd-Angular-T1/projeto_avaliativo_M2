import { FormControl } from '@angular/forms';
import { semApenasEspacos } from './sem-apenas-espacos';

describe('semApenasEspacos', () => {
  it('aceita texto de verdade', () => {
    expect(semApenasEspacos(new FormControl('Olá'))).toBeNull();
  });

  it('recusa somente espaços', () => {
    expect(semApenasEspacos(new FormControl('   '))).toEqual({ apenasEspacos: true });
  });
});
