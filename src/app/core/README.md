# core/

O que existe **uma vez só** na aplicação.

| Pasta sugerida | Conteúdo | Requisitos |
| --- | --- | --- |
| `layout/` | header e footer | RF19 |
| `services/` | EventoService, CepService, service da API do RapidAPI | RF06, RF11, RF13 |
| `state/` | feature `inscricoes` do NgRx | RF14 |
| `auth/` | AuthService, interceptor e guards | RF16, RF17 |

`core` pode usar `shared`. Nunca importe uma `feature` aqui.

Exemplos para estudar: `../exemplos/service`, `../exemplos/estado`, `../exemplos/guard`,
`../exemplos/interceptor`.
