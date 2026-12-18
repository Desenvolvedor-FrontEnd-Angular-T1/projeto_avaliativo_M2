// Tipos de UNIÃO limitam os valores possíveis: o compilador acusa erro de digitação.
export type Area = 'comunidade' | 'infraestrutura';

export interface Aviso {
  readonly id: number; // readonly: não muda depois de criado
  titulo: string;
  area: Area;
  publicadoEm: string; // data em ISO 8601
  autor?: string; // "?" = propriedade opcional
}

// HERANÇA de interface: tudo de Aviso, mais o que é novo.
export interface AvisoFixado extends Aviso {
  fixadoAte: string;
}
