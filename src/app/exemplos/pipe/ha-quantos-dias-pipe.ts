// Uso no template: {{ aviso.publicadoEm | haQuantosDias }}
import { Pipe, PipeTransform } from '@angular/core';

const UM_DIA = 24 * 60 * 60 * 1000; // constante com nome evita "número mágico"

@Pipe({ name: 'haQuantosDias' })
export class HaQuantosDiasPipe implements PipeTransform {
  // O segundo parâmetro tem valor DEFAULT: o teste passa uma data fixa.
  transform(data: string, agora: Date = new Date()): string {
    const inicio = new Date(data);
    if (Number.isNaN(inicio.getTime())) {
      return 'data desconhecida';
    }
    const dias = Math.floor((meiaNoite(agora) - meiaNoite(inicio)) / UM_DIA);
    if (dias <= 0) {
      return 'hoje';
    }
    return dias === 1 ? 'há 1 dia' : `há ${dias} dias`;
  }
}

const meiaNoite = (data: Date): number => new Date(data).setHours(0, 0, 0, 0);
