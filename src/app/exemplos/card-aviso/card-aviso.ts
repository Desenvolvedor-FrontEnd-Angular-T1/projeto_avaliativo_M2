// COMPONENTE DE APRESENTAÇÃO: recebe dados por @Input e avisa o pai por @Output.
// Ele não conhece service nem Store: por isso é fácil de reutilizar.
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Aviso } from '../modelos/aviso';
import { HaQuantosDiasPipe } from '../pipe/ha-quantos-dias-pipe';

@Component({
  selector: 'app-card-aviso',
  imports: [MatButtonModule, MatCardModule, HaQuantosDiasPipe],
  template: `
    <mat-card appearance="outlined">
      <mat-card-content>
        <h2>{{ aviso.titulo }}</h2>
        <p>{{ aviso.area }} · {{ aviso.publicadoEm | haQuantosDias }}</p>
      </mat-card-content>
      <mat-card-actions>
        <!-- [property binding] e (event binding) -->
        <button
          mat-stroked-button
          type="button"
          [attr.aria-pressed]="favorito"
          [attr.aria-label]="'Favoritar ' + aviso.titulo"
          (click)="alternar.emit(aviso.id)"
        >
          {{ favorito ? '★ Favorito' : '☆ Favoritar' }}
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: 'h2 { font-size: 1.1rem; margin: 0; }',
})
export class CardAviso {
  @Input({ required: true }) aviso!: Aviso;
  @Input() favorito = false;
  @Output() readonly alternar = new EventEmitter<number>();
}
