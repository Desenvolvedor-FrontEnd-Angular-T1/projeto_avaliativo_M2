// INTEGRAÇÃO + ACESSIBILIDADE: componente com Store real, API simulada e axe-core.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideState, provideStore } from '@ngrx/store';
import { verificarAcessibilidade } from '../../../testing/acessibilidade';
import { favoritosFeature } from '../estado/favoritos.feature';
import { URL_AVISOS } from '../service/aviso-service';
import { PaginaAvisos } from './pagina-avisos';

describe('PaginaAvisos (exemplo)', () => {
  async function abrir() {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore(),
        provideState(favoritosFeature),
      ],
    });
    const fixture = TestBed.createComponent(PaginaAvisos);
    await fixture.whenStable();
    TestBed.inject(HttpTestingController)
      .expectOne(URL_AVISOS)
      .flush([{ id: 1, titulo: 'Aviso', area: 'comunidade', publicadoEm: '2027-01-01' }]);
    await fixture.whenStable();
    return { fixture, tela: fixture.nativeElement as HTMLElement };
  }

  it('favoritar atualiza o contador na tela', async () => {
    const { fixture, tela } = await abrir();

    tela.querySelector('button')!.click();
    await fixture.whenStable();

    expect(tela.textContent).toContain('Favoritos: 1');
  });

  it('não tem violações de acessibilidade', async () => {
    const { tela } = await abrir();

    await verificarAcessibilidade(tela);
  });
});
