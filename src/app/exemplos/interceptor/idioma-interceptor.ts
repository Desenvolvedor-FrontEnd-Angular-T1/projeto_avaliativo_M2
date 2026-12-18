// INTERCEPTOR: altera pedidos HTTP em um só lugar (padrão Decorator).
// O pedido é imutável: use clone().
import { HttpInterceptorFn } from '@angular/common/http';

export const idiomaInterceptor: HttpInterceptorFn = (pedido, proximo) => {
  // Cuidado: escolha QUAIS endereços recebem o cabeçalho. Com token, isso é segurança.
  if (!pedido.url.startsWith('http://localhost:3001')) {
    return proximo(pedido);
  }
  return proximo(pedido.clone({ setHeaders: { 'Accept-Language': 'pt-BR' } }));
};
