# Refinamento técnico: TechAgenda

Decisões, contratos e a divisão do trabalho. Não há código da solução aqui: os padrões estão
demonstrados em [`src/app/exemplos`](../src/app/exemplos/README.md).

## 1. Stack

Angular 22, TypeScript 6 (`strict`), Angular Material 22, NgRx 22, ngx-mask, SCSS, Jasmine,
Karma, axe-core e json-server 0.17.

## 2. Arquitetura

```
src/
├── environments/     URLs por ambiente (nunca espalhe URL pelo código)
├── styles/           _variaveis, _mixins, _base
└── app/
    ├── core/         layout, services, state, auth
    ├── shared/       models, domain, utils, pipes, directives, components
    └── features/     uma pasta por área, com lazy loading
```

Dependências permitidas: `features → core → shared`. Nunca no sentido contrário.

```
Componente → Service → HttpClient → API
Componente → (Facade) → Store → action → reducer → selector → Componente
                                   └→ effect → localStorage
```

## 3. Modelo de dados

| Entidade | Campos |
| --- | --- |
| Evento | id, titulo, descricao, categoria, modalidade, data (ISO), local, link, preco, vagas, inscritos, imagem, palestranteId |
| Palestrante | id, nome, mini, foto |
| Inscrição | evento, usuário, dados do participante (com endereço), data |
| Usuário | id, nome, e-mail, perfil |

Perguntas para decidir: o que é opcional? O que é `readonly`? Quais campos são união de textos?
Onde faz sentido uma interface estender outra?

## 4. Contratos

### Services

| Service | Operações | Observação |
| --- | --- | --- |
| EventoService | `listar`, `buscarPorId`, `criar`, `atualizar`, `excluir` | retornam `Observable` tipado; erros tratados |
| CepService | buscar por CEP | a viaCEP responde 200 com `erro` quando o CEP não existe |
| Service do RapidAPI | consultar | nunca quebra a tela; tem conteúdo alternativo |
| AuthService | entrar, sair; usuário, está logado, é admin | signals |

### Endpoints

| Método e URL | Uso |
| --- | --- |
| `GET/POST http://localhost:3001/eventos` | listar e criar |
| `GET/PUT/DELETE http://localhost:3001/eventos/:id` | detalhe, editar, excluir |
| `GET http://localhost:3001/palestrantes` | palestrantes |
| `POST https://dummyjson.com/auth/login` | devolve o token |
| `GET https://dummyjson.com/auth/me` | dados e `role` do usuário (envie o token) |
| `GET https://viacep.com.br/ws/{cep}/json/` | endereço |

Na versão publicada não há json-server: a produção lê `public/api/eventos.json`. Arquivo estático
não tem `/eventos/:id` nem aceita gravação. Pense em como o service lida com isso.

### Estado das inscrições

| Peça | Responsabilidade |
| --- | --- |
| Actions | inscrever, cancelar, restaurar |
| Reducer | aplicar as regras RN01, RN02 e RN04 |
| Selectors | lista, quantidade, valor total |
| Effects | gravar e recuperar do `localStorage` |

## 5. Segurança

- O token vai **somente** para a API do projeto e a DummyJSON.
- A chave do RapidAPI fica fora do Git: `src/environments/chaves.ts` é gerado por
  `scripts/gerar-chaves.mjs` a partir da variável `RAPIDAPI_KEY`. Modelo:
  `chaves.example.ts`.
- Guard protege a navegação, não os dados. Saiba explicar essa diferença.
- Se o app aceitar um endereço de retorno após o login, aceite só caminhos internos.

## 6. Interface

| Faixa | Largura | Colunas da grade |
| --- | --- | --- |
| celular | base | 1 |
| tablet | a partir de 600 px | 2 |
| desktop | a partir de 960 px | 3 |

Cores e breakpoints em [`_variaveis.scss`](../src/styles/_variaveis.scss). Escreva o CSS do
celular primeiro e use o mixin `a-partir-de`.

## 7. Ordem de construção

| # | Entrega | Requisitos | Depende de | Pronto quando |
| --- | --- | --- | --- | --- |
| 1 | Dados e rotas vazias | RF01, RF05 | | `npm start` e `npm run api` funcionam |
| 2 | Migração de `vagas.js` | RF03 | | 2 commits: original e migrado |
| 3 | Modelos e classes | RF02, RF04 | 2 | factory testada, sem `any` |
| 4 | Pipe (TDD) e diretiva | RF10, RF21 | 3 | commits vermelho e verde |
| 5 | Services | RF06 | 3 | spec de sucesso e erro |
| 6 | Lista com busca | RF07, RF08 | 4, 5 | três estados e filtros |
| 7 | Detalhe e API externa | RF09, RF13, RF25 | 5 | `@defer` e 404 de evento |
| 8 | Login, interceptor, guards | RF16, RF17 | 5 | rotas testadas |
| 9 | NgRx | RF14 | 3 | regras testadas, contador |
| 10 | Inscrição, contato, minhas inscrições | RF11, RF12, RF15 | 8, 9 | fluxo completo |
| 11 | Admin | RF18 | 8 | CRUD com confirmação |
| 12 | Layout e responsividade | RF19, RF20, RF22 | 6 | 3 larguras e teclado |
| 13 | Testes de integração e axe | RF21 | 10 | 12+ testes seus |
| 14 | Deploy e README | RF23 a RF28 | todos | link funcionando ao recarregar |

## 8. Riscos comuns

| Sintoma | Onde olhar |
| --- | --- |
| `Failed to load` na lista | a API está rodando? (`npm run api`) |
| Rota protegida abre sem login | o guard está sendo **executado**? teste pela rota |
| Contador some ao recarregar | effect de recuperação |
| 404 ao recarregar no site publicado | redirecionamento de SPA (`netlify.toml`) |
| Busca para depois de um erro | onde está o `catchError` dentro do fluxo? |
