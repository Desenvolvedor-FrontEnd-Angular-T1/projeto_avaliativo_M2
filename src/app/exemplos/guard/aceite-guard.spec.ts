// Teste o guard PELA ROTA: assim você confere também se ele está ligado corretamente.
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { aceiteGuard } from './aceite-guard';

@Component({ template: '' })
class PaginaFalsa {}

describe('aceiteGuard', () => {
  beforeEach(() => {
    localStorage.removeItem('exemplo.aceite');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'exemplos', component: PaginaFalsa },
          { path: 'restrita', component: PaginaFalsa, canActivate: [aceiteGuard] },
        ]),
      ],
    });
  });

  async function visitar(url: string): Promise<string> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return TestBed.inject(Router).url;
  }

  it('libera quem aceitou', async () => {
    localStorage.setItem('exemplo.aceite', 'sim');

    expect(await visitar('/restrita')).toBe('/restrita');
  });

  it('redireciona quem não aceitou', async () => {
    expect(await visitar('/restrita')).toContain('/exemplos?voltarPara');
  });
});
