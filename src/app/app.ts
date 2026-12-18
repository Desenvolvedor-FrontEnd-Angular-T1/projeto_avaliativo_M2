import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  // TODO (RF19 e RF22): header, footer, <main> e o link "Pular para o conteúdo".
  template: '<main class="conteiner"><router-outlet /></main>',
})
export class App {}
