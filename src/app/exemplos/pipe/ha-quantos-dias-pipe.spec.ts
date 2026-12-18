// TDD: 1) escreva este teste e veja falhar (commit "vermelho");
//      2) escreva o pipe até passar (commit "verde"); 3) melhore o código.
// Cada teste segue Preparar, Agir, Conferir. Teste o caminho feliz E o triste.
import { HaQuantosDiasPipe } from './ha-quantos-dias-pipe';

describe('HaQuantosDiasPipe', () => {
  const pipe = new HaQuantosDiasPipe();
  const hoje = new Date('2027-02-10T12:00:00');

  it('mostra "hoje" para a data atual', () => {
    expect(pipe.transform('2027-02-10T08:00:00', hoje)).toBe('hoje');
  });

  it('usa singular e plural', () => {
    expect(pipe.transform('2027-02-09T08:00:00', hoje)).toBe('há 1 dia');
    expect(pipe.transform('2027-02-01T08:00:00', hoje)).toBe('há 9 dias');
  });

  it('avisa quando a data é inválida', () => {
    expect(pipe.transform('ontem', hoje)).toBe('data desconhecida');
  });
});
