// HttpTestingController: nenhum pedido real é feito; o teste responde no lugar da API.
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AvisoService, URL_AVISOS } from './aviso-service';

describe('AvisoService', () => {
  let service: AvisoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AvisoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify()); // nenhum pedido inesperado ficou para trás

  it('devolve a lista no sucesso', () => {
    let quantidade = 0;
    service.listar().subscribe((avisos) => (quantidade = avisos.length));

    http.expectOne(URL_AVISOS).flush([{ id: 1 }, { id: 2 }]);

    expect(quantidade).toBe(2);
  });

  it('devolve uma mensagem amigável no erro', () => {
    let mensagem = '';
    service.listar().subscribe({ error: (erro: Error) => (mensagem = erro.message) });

    http.expectOne(URL_AVISOS).flush('', { status: 500, statusText: 'Erro' });

    expect(mensagem).toBe('Não foi possível carregar os avisos.');
  });
});
