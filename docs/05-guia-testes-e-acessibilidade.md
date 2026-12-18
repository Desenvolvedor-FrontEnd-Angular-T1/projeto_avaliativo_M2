# Guia de testes e acessibilidade

## Como rodar

```bash
npm test           # fica observando as mudanças
npm run test:ci    # uma vez, sem abrir o navegador
```

## O que a proposta exige (RF21): 12 testes ou mais, escritos por você

| # | Teste | Exemplo para estudar |
| --- | --- | --- |
| a | pipe `precoOuGratis` com TDD | `exemplos/pipe` |
| b | EventoService: sucesso e erro | `exemplos/service` |
| c | reducer e selectors das inscrições | `exemplos/estado` |
| d | integração de "Minhas inscrições": vazio, com item, após cancelar | `exemplos/pagina-avisos` |
| e | axe-core em 2 páginas | `exemplos/pagina-avisos` e `testing/acessibilidade.ts` |

Cada unidade precisa de um caminho feliz e um triste. Não use `fit` nem `xit`.
Ao apagar os exemplos, os testes deles saem da contagem.

## Estrutura de um teste

```ts
it('descreve o comportamento esperado', () => {
  // Preparar
  // Agir
  // Conferir
});
```

Teste o que a pessoa vê (texto na tela, endereço da rota), não detalhes internos.

## Checklist de acessibilidade (RF22)

- [ ] `header`, `nav`, `main`, `footer`
- [ ] um `h1` por página
- [ ] link "Pular para o conteúdo" (confira se ele leva mesmo ao conteúdo)
- [ ] rótulo em todos os campos e erro ligado ao campo
- [ ] foco visível em links, botões e campos
- [ ] contraste mínimo AA
- [ ] imagens com `alt` (vazio quando forem decorativas)
- [ ] botões repetidos com nome que diga a qual item pertencem
- [ ] avisos em uma região `role="status"` que já exista na tela

## Teste manual com teclado

Use só Tab, Shift+Tab, Enter e Espaço. Registre no README:

| O que fiz | O que observei | O que mudaria |
| --- | --- | --- |
| | | |

## Depuração (RF26)

Quando algo falhar: **Console** (erros), **Network** (o pedido saiu? o que voltou?),
**Sources** (breakpoint), **Angular DevTools** (componentes) e **Redux DevTools** (actions e
estado). Anote sintoma, como achou a causa e como corrigiu, e tire o print **na hora**.
