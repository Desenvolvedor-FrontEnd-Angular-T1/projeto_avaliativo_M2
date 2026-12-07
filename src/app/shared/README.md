# shared/

Peças **reutilizáveis**, sem regra de tela.

| Pasta sugerida | Conteúdo | Requisitos |
| --- | --- | --- |
| `models/` | Evento, Palestrante, Inscricao, Usuario | RF02 |
| `domain/` | EventoBase, EventoPresencial, EventoOnline, EventoFactory | RF04 |
| `utils/` | `vagas.ts` (migrado), filtro e validador de CPF | RF03, RF08, RF11 |
| `pipes/` | precoOuGratis (comece pelo teste) | RF10, RF21 |
| `directives/` | appDestaqueVagas | RF10 |
| `components/` | card do evento, cabeçalho de página | RF07 |
| `index.ts` | barrel que reexporta o que for público | RF01 |

`shared` não importa `core` nem `features`.

Exemplos para estudar: `../exemplos/modelos`, `../exemplos/pipe`, `../exemplos/validador`.
