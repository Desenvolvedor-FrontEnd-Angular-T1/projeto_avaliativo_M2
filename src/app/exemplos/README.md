# Exemplos comentados

Um **mural de avisos** com favoritos. Usa as mesmas técnicas que a TechAgenda pede, em um assunto
diferente. A ideia é ler, entender, e então escrever a sua versão no assunto do projeto.

Veja funcionando: `npm run api`, `npm start` e abra `http://localhost:4200/exemplos`.

| Pasta | O que ensina | Na TechAgenda vira |
| --- | --- | --- |
| `modelos/` | união, readonly, opcional, herança, classe abstrata, método estático | RF02, RF04 |
| `pipe/` | pipe próprio e teste escrito antes | RF10, RF21 |
| `validador/` | validador personalizado de formulário | RF11 |
| `service/` | HttpClient, Observable tipado, erro, `HttpTestingController` | RF06 |
| `estado/` | NgRx: actions, `createFeature`, effect e testes | RF14 |
| `guard/` | guard funcional e teste pela rota | RF17 |
| `interceptor/` | alterar um pedido HTTP em um só lugar | RF16 |
| `card-aviso/` | `@Input` e `@Output` | RF07 |
| `pagina-avisos/` | carregando, erro, vazio e busca com RxJS | RF07, RF08 |

**Antes de entregar:** apague esta pasta, as rotas e providers que a usam e a coleção `avisos`
do `db.json`. Copiar os exemplos trocando nomes não demonstra aprendizado: no vídeo você vai
explicar o seu código.
