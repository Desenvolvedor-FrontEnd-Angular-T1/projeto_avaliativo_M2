# Guia de Git e GitHub

## GitFlow

```
main      o que está publicado (recebe a develop por pull request de release)
develop   junta as funcionalidades
feature/* uma por funcionalidade, criada a partir da develop
```

## Ciclo de uma funcionalidade

```bash
git checkout develop && git pull
git checkout -b feature/lista-eventos
# trabalhe, com commits pequenos
git add src/app/features/eventos
git commit -m "implementa a listagem de eventos"
git push -u origin feature/lista-eventos
```

No GitHub: abra o pull request para a `develop`, revise as próprias mudanças, comente ao menos
um ponto de melhoria e só então integre. **Não apague a branch.**

## Mensagens de commit

| Boa | Evite |
| --- | --- |
| `implementa o validador de CPF` | `ajustes` |
| `corrige o filtro por categoria` | `agora vai` |
| `refatora: centraliza o tratamento de erro` | `commit final 2` |

## Duas sequências obrigatórias

**Migração JavaScript → TypeScript (RF03)**

1. Commit com `src/legado/vagas.js` como está (ele já vem no modelo: se for o seu primeiro
   commit, ele já vale).
2. Commit com `shared/utils/vagas.ts` e a remoção do `.js`.

**TDD do pipe (RF10 e RF21)**

1. Commit com o teste **falhando**.
2. Commit com a solução e o teste passando.

## Modelo de pull request

```markdown
## O que mudou
-

## Como testar
1.

## Auto-revisão
- Um ponto que eu melhoraria:
```

## Plugins sugeridos (VS Code)

| Plugin | Para quê |
| --- | --- |
| Git Graph | ver as branches e os merges |
| GitLens | saber quem e quando mudou cada linha |
| GitHub Pull Requests | abrir e revisar sem sair do editor |

Cite no README o que você usou **e como**.

## Cuidados

Nunca versione `node_modules`, `dist` ou chaves. Se uma chave for enviada por engano, troque-a:
apagar o arquivo depois não a remove do histórico.
