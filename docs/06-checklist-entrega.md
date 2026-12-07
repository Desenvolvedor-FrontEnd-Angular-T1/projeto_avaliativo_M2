# Checklist de entrega

## Código

- [ ] `npm install`, `npm run api` e `npm start` funcionam em uma cópia limpa
- [ ] `db.json` com 12+ eventos, 3+ categorias e 4+ palestrantes
- [ ] sem `any`, sem `console.log` esquecido, sem código comentado
- [ ] `src/app/exemplos/`, a rota `/exemplos`, os providers de exemplo e a coleção `avisos` removidos
- [ ] `src/legado/vagas.js` migrado e removido
- [ ] `npm run format:check` sem apontamentos
- [ ] `npm run test:ci` com 12+ testes seus passando
- [ ] `npm run build` sem erros

## Funcionamento (teste como usuário)

- [ ] lista com carregando, erro (API desligada) e vazio
- [ ] busca e filtros
- [ ] `/eventos/999` mostra "Evento não encontrado"
- [ ] `/inscricoes` sem login leva ao `/login` e volta depois
- [ ] CPF inválido é recusado e CEP preenche o endereço
- [ ] inscrição repetida é bloqueada; contador e total corretos; persiste ao recarregar
- [ ] aluno em `/admin` vai para `/acesso-negado`; admin cria, edita e exclui
- [ ] celular, tablet e desktop

## Entrega

- [ ] repositório **privado**, com mentor e operação adicionados
- [ ] tudo integrado na `main`, branches preservadas
- [ ] aplicação publicada e abrindo `/eventos` ao recarregar
- [ ] Trello público com 2 sprints registradas
- [ ] vídeo de até 8 minutos, acessível por link
- [ ] README completo
- [ ] links enviados no AVA dentro do prazo
- [ ] consigo explicar cada trecho do meu código
