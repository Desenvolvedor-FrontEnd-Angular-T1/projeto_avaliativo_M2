# Documento funcional: TechAgenda

O **que** o sistema faz. O **como** está no [refinamento técnico](02-refinamento-tecnico.md).

## 1. Problema e objetivo

Comunidades de tecnologia divulgam eventos em planilhas, grupos e imagens soltas. A informação se
perde, ninguém sabe quantas vagas restam e cada evento tem um formulário diferente.
A TechAgenda reúne os eventos em um só lugar e permite a inscrição com poucos cliques.

## 2. Perfis

| Perfil | Pode | Usuário de teste |
| --- | --- | --- |
| Visitante | ver início, lista, detalhe e contato | sem login |
| Aluno | tudo do visitante, inscrever-se e ver ou cancelar inscrições | `averyp` / `averyppass` |
| Admin | tudo do aluno e cadastrar, editar e excluir eventos | `emilys` / `emilyspass` |

## 3. Regras de negócio

| # | Regra |
| --- | --- |
| RN01 | Vagas restantes = vagas − inscritos (considerando também as inscrições feitas na aplicação) |
| RN02 | Sem vagas, a inscrição fica bloqueada e o evento mostra "Esgotado" |
| RN03 | Com 5 vagas ou menos, o evento destaca "Últimas vagas" em **texto** |
| RN04 | Não é permitido inscrever-se duas vezes no mesmo evento |
| RN05 | Preço 0 aparece como "Gratuito"; os demais em reais |
| RN06 | Evento presencial mostra o local; evento online, o link |
| RN07 | A inscrição e o contato são simulações: não há pagamento nem envio real |
| RN08 | A senha nunca é armazenada |

## 4. Mapa de navegação

```mermaid
flowchart TD
  I["/ Início"] --> L["/eventos"]
  L --> D["/eventos/:id"]
  D --> F["/eventos/:id/inscricao"]
  F --> M["/inscricoes"]
  F -.sem login.-> LG["/login"]
  M -.sem login.-> LG
  LG -.volta ao destino.-> F
  A["/admin"] --> N["/admin/eventos/novo"]
  A --> E["/admin/eventos/:id/editar"]
  A -.sem permissão.-> AN["/acesso-negado"]
  I --> C["/contato"]
```

Qualquer outro endereço mostra a página 404 com link para `/eventos`.

## 5. Telas

Os protótipos mostram o resultado esperado. Cores e detalhes podem mudar; o comportamento não.

### 5.1 Início (`/`)

Apresenta a agenda, destaca os próximos eventos e leva à lista.

![Início](prototipos/01-inicio.png)

### 5.2 Lista de eventos (`/eventos`)

| Elemento | Comportamento |
| --- | --- |
| Busca por título | filtra enquanto a pessoa digita |
| Categoria e modalidade | combinam com a busca |
| Card | imagem, categoria, modalidade, título, data, local, preço, vagas e "Inscrever-se" |
| Estados | carregando; erro com "Tentar de novo"; "Nenhum evento encontrado" com "Limpar filtros" |

![Lista](prototipos/02-lista-eventos.png)
![Sem resultado](prototipos/03-lista-sem-resultado.png)

### 5.3 Detalhe (`/eventos/:id`)

Título, descrição, data, local ou link, palestrante, preço, vagas e "Inscrever-se". Em eventos
presenciais, o tempo na cidade; se a API não responder, um texto alternativo.
Evento inexistente: "Evento não encontrado" com link de volta.

![Detalhe](prototipos/04-detalhe-evento.png)

### 5.4 Inscrição (`/eventos/:id/inscricao`, exige login)

| Campo | Regra | Mensagem sugerida |
| --- | --- | --- |
| Nome completo | obrigatório, 3 a 80 caracteres | Informe o nome (3 a 80 caracteres). |
| E-mail | obrigatório e válido | Informe um e-mail válido. |
| Telefone | obrigatório, com máscara | Informe o telefone com DDD. |
| CPF | obrigatório, máscara e dígitos verificadores | Informe um CPF válido. |
| CEP | 8 números; preenche o endereço (viaCEP) | CEP não encontrado. |
| Aceite dos termos | obrigatório | |

O botão fica desabilitado enquanto o formulário for inválido, durante o envio ou sem vagas.
Ao confirmar, o contador do cabeçalho aumenta.

![Inscrição](prototipos/06-inscricao.png)

### 5.5 Minhas inscrições (`/inscricoes`, exige login)

Lista, total e botão "Cancelar". Ao cancelar, aparece "Inscrição em _nome do evento_ cancelada.".
Sem inscrições: mensagem e link para os eventos.

![Minhas inscrições](prototipos/07-minhas-inscricoes.png)

### 5.6 Contato (`/contato`)

Nome, e-mail e mensagem (Template-Driven). Sucesso: confirmação em snackbar e formulário limpo.

![Contato](prototipos/09-contato.png)

### 5.7 Login e acesso negado

![Login](prototipos/05-login.png)
![Acesso negado](prototipos/08-acesso-negado.png)

### 5.8 Administração (perfil admin)

Lista com criar, editar e excluir (com confirmação). Evento presencial exige local; online, link.
Na versão publicada, avisar que a gravação só funciona com a API local.

![Painel](prototipos/10-painel-admin.png)
![Formulário](prototipos/11-formulario-evento.png)
![Confirmação](prototipos/12-confirmar-exclusao.png)

### 5.9 Página não encontrada

![404](prototipos/13-nao-encontrada.png)

### 5.10 No celular

<p>
  <img src="prototipos/celular-01-inicio.png" alt="Início no celular" width="200" />
  <img src="prototipos/celular-03-detalhe.png" alt="Detalhe no celular" width="200" />
  <img src="prototipos/celular-04-inscricao.png" alt="Inscrição no celular" width="200" />
</p>

## 6. Histórias de usuário e critérios de aceite

| # | História | Aceite |
| --- | --- | --- |
| H1 | Como visitante, quero buscar e filtrar eventos para achar o que me interessa | resultado muda sem recarregar; dá para limpar |
| H2 | Como visitante, quero ver o detalhe para decidir se participo | todos os dados; trata evento inexistente |
| H3 | Como aluno, quero entrar para me inscrever | volta ao destino após o login; erro claro |
| H4 | Como aluno, quero me inscrever para garantir a vaga | valida campos; não duplica; respeita vagas |
| H5 | Como aluno, quero ver e cancelar inscrições | total correto; aviso ao cancelar |
| H6 | Como visitante, quero falar com a organização | erros por campo; confirmação |
| H7 | Como admin, quero manter os eventos | criar, editar, excluir; lista atualizada |
| H8 | Como pessoa que usa teclado ou leitor de tela, quero usar todas as funções | foco visível; rótulos; avisos anunciados |

## 7. Fora do escopo

Pagamento, envio de e-mail, back-end real, cadastro de novos usuários.
