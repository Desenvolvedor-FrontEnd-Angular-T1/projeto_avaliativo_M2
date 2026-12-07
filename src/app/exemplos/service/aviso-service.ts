// SERVICE: o único lugar que fala com a API. Componentes não usam HttpClient.
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { Aviso } from '../modelos/aviso';

// No seu projeto a URL vem do environment: import { environment } from '@env/environment';
export const URL_AVISOS = 'http://localhost:3001/avisos';

@Injectable({ providedIn: 'root' }) // injeção de dependência: uma instância para toda a app
export class AvisoService {
  private readonly http = inject(HttpClient);

  listar(): Observable<Aviso[]> {
    return this.http.get<Aviso[]>(URL_AVISOS).pipe(
      // Transforme o erro técnico em uma mensagem que a pessoa entende.
      catchError(() => throwError(() => new Error('Não foi possível carregar os avisos.'))),
    );
  }
}
// PENSE: com vários métodos, repetir o catchError seria duplicação. Como evitar? (RF23, RF24)
