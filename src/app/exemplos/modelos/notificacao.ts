// POO: classe abstrata (superclasse), herança, polimorfismo e método estático.
export abstract class Notificacao {
  protected constructor(
    private readonly destinatario: string, // private: só esta classe acessa
    protected readonly texto: string, // protected: esta classe e as subclasses
  ) {}

  /** Cada subclasse é obrigada a implementar do seu jeito. */
  abstract formatar(): string;

  enviarPara(): string {
    return `${this.destinatario}: ${this.formatar()}`;
  }

  /** Método ESTÁTICO: chamado na classe, sem precisar de um objeto. */
  static criar(canal: 'email' | 'sms', destinatario: string, texto: string): Notificacao {
    return canal === 'email'
      ? new NotificacaoEmail(destinatario, texto)
      : new NotificacaoSms(destinatario, texto);
  }
}

class NotificacaoEmail extends Notificacao {
  constructor(destinatario: string, texto: string) {
    super(destinatario, texto);
  }

  override formatar(): string {
    return `Assunto: aviso\n${this.texto}`;
  }
}

class NotificacaoSms extends Notificacao {
  constructor(destinatario: string, texto: string) {
    super(destinatario, texto);
  }

  override formatar(): string {
    return this.texto.slice(0, 160);
  }
}
