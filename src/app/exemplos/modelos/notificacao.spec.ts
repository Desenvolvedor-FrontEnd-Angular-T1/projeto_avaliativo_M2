import { Notificacao } from './notificacao';

describe('Notificacao.criar', () => {
  it('o SMS corta o texto em 160 caracteres', () => {
    const sms = Notificacao.criar('sms', 'Ana', 'a'.repeat(200));

    expect(sms.formatar().length).toBe(160);
  });

  it('o e-mail mantém o texto inteiro e acrescenta o assunto', () => {
    const email = Notificacao.criar('email', 'Ana', 'Reunião às 19h');

    expect(email.enviarPara()).toBe('Ana: Assunto: aviso\nReunião às 19h');
  });
});
