// PÁGINA REATIVA: a tela é o resultado de dois fluxos (dados e busca).
// Trata os três estados que toda lista tem: carregando, erro e vazio.
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
} from 'rxjs';
import { CardAviso } from '../card-aviso/card-aviso';
import { FavoritosActions } from '../estado/favoritos.actions';
import { favoritosFeature } from '../estado/favoritos.feature';
import { Aviso } from '../modelos/aviso';
import { AvisoService } from '../service/aviso-service';

interface Tela {
  carregando: boolean;
  erro: string;
  avisos: Aviso[];
}

@Component({
  selector: 'app-pagina-avisos',
  imports: [ReactiveFormsModule, CardAviso],
  templateUrl: './pagina-avisos.html',
})
export class PaginaAvisos {
  private readonly service = inject(AvisoService);
  private readonly store = inject(Store);

  protected readonly busca = new FormControl('', { nonNullable: true });
  protected readonly favoritos = this.store.selectSignal(favoritosFeature.selectIds);
  protected readonly total = this.store.selectSignal(favoritosFeature.selectTotal);

  private readonly dados$ = this.service.listar().pipe(
    map((avisos): Tela => ({ carregando: false, erro: '', avisos })),
    catchError((erro: Error) => of<Tela>({ carregando: false, erro: erro.message, avisos: [] })),
    startWith<Tela>({ carregando: true, erro: '', avisos: [] }),
  );

  private readonly termo$ = this.busca.valueChanges.pipe(
    debounceTime(300), // espera a pessoa parar de digitar
    distinctUntilChanged(),
    startWith(''),
  );

  // toSignal assina e CANCELA a assinatura sozinho: nada fica aberto.
  protected readonly tela = toSignal(
    combineLatest([this.dados$, this.termo$]).pipe(
      map(([tela, termo]) => ({
        ...tela,
        avisos: tela.avisos.filter((a) => a.titulo.toLowerCase().includes(termo.toLowerCase())),
      })),
    ),
  );

  alternarFavorito(avisoId: number): void {
    this.store.dispatch(FavoritosActions.alternar({ avisoId }));
  }
}
