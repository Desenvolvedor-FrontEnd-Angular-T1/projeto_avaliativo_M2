# features/

Uma pasta por área de tela, sempre carregada sob demanda.

| Pasta sugerida | Rotas | Requisitos |
| --- | --- | --- |
| `inicio/` | `/` | RF19 |
| `eventos/` | `/eventos`, `/eventos/:id`, `/eventos/:id/inscricao` | RF07 a RF11, RF13 |
| `inscricoes/` | `/inscricoes` | RF15 |
| `contato/` | `/contato` | RF12 |
| `auth/` | `/login`, `/acesso-negado` | RF16, RF17 |
| `admin/` | `/admin/...` | RF18 |
| `nao-encontrada/` | `**` | seção 5 |

Exemplo para estudar: `../exemplos/pagina-avisos` (carregando, erro, vazio e busca reativa).
