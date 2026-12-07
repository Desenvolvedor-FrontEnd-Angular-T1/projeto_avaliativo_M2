# TechAgenda: Projeto Avaliativo do Módulo 2

Front-End Angular T1 · SENAI/SC · Semana 12

Você vai construir a **TechAgenda**, uma agenda de eventos de tecnologia com inscrição, login por
perfil e painel administrativo. Este repositório é o **ponto de partida**: documentação,
protótipos, a estrutura de pastas e exemplos comentados. A solução é sua.

![Visão geral](docs/prototipos/00-visao-geral.png)

## Por onde começar

| Passo | Leia ou faça |
| --- | --- |
| 1 | A proposta oficial no AVA (prazo, notas e critérios) |
| 2 | [Documento funcional](docs/01-documento-funcional.md): o que o sistema faz, tela a tela |
| 3 | [Refinamento técnico](docs/02-refinamento-tecnico.md): como organizar e em que ordem |
| 4 | [Plano de sprints e Trello](docs/03-plano-de-sprints-trello.md) |
| 5 | [Guia de Git e GitHub](docs/04-guia-git.md) |
| 6 | Rodar os [exemplos comentados](src/app/exemplos/README.md) |
| 7 | [Guia de testes e acessibilidade](docs/05-guia-testes-e-acessibilidade.md) |
| 8 | Antes de enviar: [checklist de entrega](docs/06-checklist-entrega.md) |

Em caso de diferença entre este repositório e a proposta do AVA, **vale a proposta**.

## Crie o seu repositório

O projeto é individual e o repositório precisa ser **privado**.

1. Baixe este modelo (botão **Code → Download ZIP**) e descompacte em uma pasta nova.
2. Crie um repositório **privado** vazio no seu GitHub.
3. Na pasta:

```bash
git init -b main
git add -A
git commit -m "adiciona o modelo inicial do projeto"
git remote add origin https://github.com/SEU-USUARIO/tech-agenda.git
git push -u origin main
git checkout -b develop
git push -u origin develop
```

4. Adicione as pessoas indicadas na proposta como colaboradoras.

## Rodando

Requisitos: Node.js 22 ou mais recente e npm.

```bash
npm install
npm run api        # terminal 1: http://localhost:3001
npm start          # terminal 2: http://localhost:4200
npm run test:ci    # testes uma vez (precisa do Google Chrome)
```

## O que já vem pronto e o que é seu

| Já vem | Você faz |
| --- | --- |
| Configuração do Angular, TypeScript strict e aliases | Todas as telas, services, estado e autenticação |
| Environments e script da chave do RapidAPI | O consumo da API |
| `db.json` com 3 eventos e 2 palestrantes | Completar para 12 eventos, 3 categorias e 4 palestrantes (e os arquivos de `public/api/`) |
| `src/legado/vagas.js` | Migrar para TypeScript (RF03) |
| Partials de variáveis e mixins | Layout, componentes e responsividade |
| Exemplos em `src/app/exemplos/` | A sua implementação (e apagar os exemplos) |

Quando for documentar o seu projeto, parta do
[modelo de README](docs/modelos/README-aluno-modelo.md).
