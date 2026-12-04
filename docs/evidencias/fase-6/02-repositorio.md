# Fase 6 — O repositório aberto: a varredura e o README

Resposta a `Prompts/fase-6-envio/02-repositorio.md`, em 03/12/2026. **Estado:
Etapa 3 feita localmente; à espera do commit, do push forçado e da mudança de
visibilidade, que são do proprietário.** As Etapas 1 e 2 estão abaixo como
foram apresentadas; o resultado da Etapa 3, no fim.

## A varredura

**O método.** Um script sem dependência, fora do repositório, roda
`git grep` sobre os 22 commits de `git rev-list --all`, que incluem o estado
atual. Ele imprime o arquivo, a linha, quantos commits têm a ocorrência e o
valor **mascarado**. Os literais sensíveis já conhecidos entram por variável de
ambiente, para não ficarem escritos em arquivo nenhum. O inventário de
arquivos compara `git log --all --name-only` com `git ls-files`.

**O que foi procurado.** E-mail; caminho de usuário; subdomínio de conta
(`workers.dev`, `github.io`, `vercel.app`, `netlify.app`); chaves com
formato conhecido e atribuições de segredo; CPF, CNPJ e telefone; menções a
outro projeto do proprietário; e os literais conhecidos.

**O inventário.** Os 138 arquivos do histórico são os 138 do estado atual:
nenhum arquivo apagado esconde conteúdo. Não há PDF, `.env`, chave nem
documento de terceiro guardado inteiro. Os binários são a fonte Archivo, com a
licença OFL ao lado, e as duas capturas do portal, feitas das próprias
páginas. `tmp/`, `.env` e `.claude/settings.local.json` estão no
`.gitignore`.

| Achado                                                                 | Onde                                                                                         | Commits | Classe         | Saída proposta                                                  |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------- | -------------- | --------------------------------------------------------------- |
| O subdomínio da conta do Cloudflare, derivado do e-mail do proprietário | `docs/PROCESSO.md`, entrada Hospedagem, linha 1044                                           | 10 de 22 | dado pessoal   | D1                                                              |
| O resumo das três apostas do Projeto V, um projeto anterior do proprietário | `docs/evidencias/fase-1/03b-evidencias-finais.md` › A fragilidade, um mês depois; menções em `IDEIAS.md`, `PROCESSO.md` e no prompt 03b | 21 de 22 | outro projeto  | D4                                                              |
| O nome do Plotopus, outro projeto, como modelo de operação             | `docs/PROCESSO.md`, entrada de 27/11                                                         | 22 de 22 | outro projeto  | manter: só o nome e a estrutura herdada                         |
| O nome de usuário do GitHub                                            | `docs/PROCESSO.md` e `docs/ROADMAP.md`, no endereço do repositório                           | 10 de 22 | inofensivo     | manter: fica público no próprio endereço do repositório         |
| "E-mails" nas pilotos da Fase 3                                        | `docs/evidencias/fase-3/`, linha 9 dos HTML e 4 dos SVG                                       | 18 de 22 | inofensivo     | falso positivo: o `wght@400` das URLs do Google Fonts           |
| "Caminho de usuário" numa banca                                        | `docs/evidencias/fase-2/03-banca-claude.md`, linha 76                                         | 19 de 22 | inofensivo     | falso positivo: trecho de uma URL de notícia                    |
| "Chave" no mapa de tendências                                          | `docs/IDEIAS.md`, linhas 245 e 251                                                            | 21 de 22 | inofensivo     | falso positivo: "risk-to-commercial", numa URL                  |
| As configurações do Claude Code e do Codex                             | `.claude/` e `.codex/`                                                                       | —       | inofensivo     | manter: mostram as travas e o papel da banca, que são prova     |

Nenhum segredo, documento, telefone ou caminho pessoal.

## O histórico

O subdomínio entrou no commit `90d8ce0`, de 02/12/2026, e está nos 10 commits
dali até hoje.

- **(a) Aceitar.** Nada muda. O subdomínio expõe a parte do e-mail antes da
  arroba; com o provedor adivinhado, o e-mail inteiro. O risco é spam e
  tentativa de golpe, não acesso.
- **(b) Reescrever só esses 10 commits**, trocando o subdomínio por uma
  descrição, com `git filter-branch`, que já vem no Git. As datas dos commits
  ficam como estão. Os hashes dos 10 mudam, e o diário e as evidências citam
  seis deles em oito lugares, que um commit final atualiza:

  | Hash citado | Onde                                                      |
  | ----------- | --------------------------------------------------------- |
  | `35b1700`   | `PROCESSO.md`, linha 1129; `14-movimento-site.md`, linha 70 |
  | `7b2317e`   | `PROCESSO.md`, linha 1129; `14-movimento-site.md`, linha 67 |
  | `5f5b9da`   | `PROCESSO.md`, linha 1173                                  |
  | `7c8f316`   | `PROCESSO.md`, linha 1173                                  |
  | `124b786`   | `PROCESSO.md`, linha 1206                                  |
  | `f785638`   | `13-fontes.md`, linha 56                                   |

  Os hashes anteriores, como `208a2e6`, `4edc473` e `3bf7fea`, não mudam. O
  envio exige push forçado em `main`, e o `.claude/settings.json` do próprio
  repositório o proíbe ao agente: **quem roda o push forçado é o
  proprietário**, no terminal dele. O push forçado publica o site de novo, com
  as mesmas `pranchas/`, e a conferência por bytes prova que nada mudou. Os
  commits antigos ficam sem referência no GitHub; como o repositório é
  privado e não tem fork, ninguém de fora os conhece.
- **(c) Repositório novo, só com o estado atual.** Perde os 22 commits com
  data, que provam a semana de trabalho, e deixa dois repositórios: o privado,
  ligado ao Pages, e o público, que envelhece a cada correção.

**Recomendação: (b).** É barata, com 10 commits e 8 citações, e guarda o
histórico datado, que também é prova do processo. Se a D4 for "tirar", a
reescrita começa em 28/11, toca 21 dos 22 commits e muda também os hashes
anteriores; o método é o mesmo.

## O README, em rascunho

Português, com uma linha em inglês no topo (D2). 307 palavras visíveis, por
script; os 11 links relativos existem, com as âncoras no padrão do GitHub,
também por script.

````markdown
# Sameline — o processo

*The working process behind [sameline.pages.dev](https://sameline.pages.dev/), a fictional company set in 2035. The documents are in Portuguese.*

Este repositório é o processo por trás de [sameline.pages.dev](https://sameline.pages.dev/), o site de uma empresa fictícia de 2035, feito em uma semana para o case do programa Compass, da Norte Venture. A empresa, os fundadores, os clientes e os números de 2035 são ficção; os fatos de 2026 têm fonte.

## Como ler em cinco minutos

1. **[O diário](docs/PROCESSO.md#diário).** Uma entrada por tarefa: o que foi feito, com qual IA, o que funcionou, o que não funcionou e quem decidiu. Comece pelas linhas "Não funcionou".
2. **[Os prompts](Prompts/README.md#fila).** Toda tarefa nasceu como um prompt escrito, a partir de três templates; a fila mostra a ordem.
3. **[A divergência entre IAs](docs/IDEIAS.md#divergência-entre-ias).** Claude e Codex receberam o mesmo pedido sem ver um ao outro: o que convergiu, o que divergiu e o que nenhum dos dois viu.
4. **As bancas.** Cada IA criticou o trabalho sem ver a crítica da outra; as críticas foram conferidas na fonte e sintetizadas: [a ideia](docs/IDEIAS.md#finalistas-e-crítica), [o cânone](docs/evidencias/fase-2/03-sintese.md) e [o site](docs/evidencias/fase-4/06-sintese.md).
5. **[O cânone](docs/EMPRESA.md).** A única fonte de todo fato da ficção, com a conta de cada número grande. A regra: nenhuma página usa fato que não esteja nele.
6. **[As respostas brutas](docs/evidencias/).** O que cada IA devolveu, sem edição, por fase.

## Como foi feito

- **As regras vieram antes da ideia.** O [`AGENTS.md`](AGENTS.md) é a instrução comum às duas IAs. O cânone impede a ficção de se contradizer. O [`scripts/captura.mjs`](scripts/captura.mjs) fotografa cada página no computador e no celular e avisa o que quebrou.
- **O site** é HTML e CSS estáticos, sem build, em [`pranchas/`](pranchas/). Só essa pasta é publicada.
- **As decisões grandes** — a ideia, o nome, o preço, a identidade — são do proprietário. A IA propõe, e o diário registra quem decidiu cada coisa.

## Ferramentas de IA

- Claude Code (Claude Opus 5.5)
- Codex
````

Se o `00-banca-ia.md` usar IAs de fora antes do aceite, elas entram em
`PROCESSO.md` › Ferramentas de IA usadas e, depois, na última seção do
README.

## O que muda no roteiro

A linha do repositório entra no B6 de `01-roteiro.md` › A versão final, já
contada, e o link do repositório vai na descrição do vídeo.

## As decisões do proprietário

| Decisão                  | Opções                                                              | Recomendação                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1 — o histórico         | (a) aceitar; (b) reescrever os 10 commits; (c) repositório novo      | (b), com o push forçado rodado por você                                                                                                                         |
| D2 — a língua do README  | português; inglês; português com uma linha em inglês                 | português com uma linha em inglês, como no rascunho                                                                                                            |
| D3 — a ficha do GitHub   | descrição e site preenchidos; em branco                              | preenchidos, com `https://sameline.pages.dev/`                                                                                                                 |
| D4 — o Projeto V         | manter; tirar o resumo das três apostas, com reescrita desde 28/11   | manter, se o Projeto V não estiver mais em curso: as apostas vêm de um relatório anterior que já as dava por superadas, e mostram de onde veio o foco em IA. Se ele estiver em curso, tirar |

## Etapa 3 — Depois do aceite

**O aceite**, em 03/12/2026: "Aceito os Ds, mas D2 deve ser em ingles mesmo".
D1 (b), D2 em inglês, D3 preenchida e D4 mantém o Projeto V.

**A reescrita.** Antes, uma tag local, `antes-da-reescrita`, no `59b5b3f`, e
o trabalho do dia guardado no stash. O `git filter-branch --index-filter`
trocou, nos 10 commits desde `90d8ce0`, o subdomínio por "um endereço
`workers.dev` da conta", e o stash voltou sem conflito. A conferência:

- 22 commits em `main`, com as mesmas datas;
- entre o antes e o depois, um arquivo e uma linha: `docs/PROCESSO.md`, a
  1044;
- `pranchas/` idêntica nos dois, por `git diff`;
- o subdomínio e o literal conhecido: zero ocorrências nos 22 commits.

| Antes     | Depois    | Antes     | Depois    |
| --------- | --------- | --------- | --------- |
| `90d8ce0` | `6cb6cd6` | `7c8f316` | `0ec8d5e` |
| `f785638` | `72bc046` | `5f5b9da` | `068603e` |
| `35b1700` | `7ee413c` | `6748208` | `48d6ed9` |
| `7b2317e` | `0ffba60` | `124b786` | `21867cc` |
| `d0ec791` | `38d53f3` | `59b5b3f` | `25af50d` |

As oito citações dos seis hashes listados na Etapa 2 foram trocadas pelos
novos, em `PROCESSO.md`, `13-fontes.md` e `14-movimento-site.md`; nenhuma
citação antiga sobrou fora desta evidência.

**O README**, na raiz, em inglês: 288 palavras visíveis, os 10 links relativos
existem, com as âncoras, por script. É o rascunho acima, traduzido, com "the
author" no lugar de "o proprietário".

**A ficha do GitHub**, pelo `gh`: a descrição "The process behind
sameline.pages.dev, a fictional company set in 2035, built with Claude Code and
Codex." e o site `https://sameline.pages.dev/`. O repositório segue privado.

**O que falta, nesta ordem:**

1. o commit do dia, com a autorização do proprietário;
2. o push forçado, rodado por ele:
   `git -c http.sslBackend=schannel push --force-with-lease=main:59b5b3f origin main`.
   O `--force-with-lease` só sobrescreve se o remoto ainda estiver no
   `59b5b3f`;
3. a conferência do site no ar, por bytes, contra o commit;
4. a visibilidade, mudada por ele, em Settings › General › Danger Zone ›
   Change visibility, ou por
   `gh repo edit rudenvil-star/sameline --visibility public --accept-visibility-change-consequences`;
5. a conferência numa aba anônima: o README abre e os links funcionam;
6. depois de tudo conferido, apagar a tag `antes-da-reescrita` e o
   `refs/original` locais, que guardam os commits antigos.

**A correção, em 04/12/2026.** O proprietário rodou o push forçado, e o site
no ar conferiu com o `e038e67`. Depois tornou o `sameline` público, e a
conferência sem login achou os dez commits antigos ainda abertos por
endereço direto: o GitHub guarda commits órfãos até uma limpeza interna, e
os endereços estavam na tabela acima e na lista pública de eventos. O plano
não previa isso. O proprietário aceitou a recomendação:

- o `sameline` voltou a privado, e sem login os commits antigos dão 404; ele
  segue ligado ao Cloudflare Pages e publica o site;
- o processo ficou público em `rudenvil-star/sameline-process`, criado vazio
  e com o `main` enviado do zero. Antes do envio, nenhum dos 23 commits tinha
  o subdomínio ou o e-mail. Sem login, os commits antigos dão 404, não há
  tag, e o README abre com os 10 links e as quatro âncoras;
- o remoto local `processo` aponta para ele, e cada push vai aos dois;
- a tag `antes-da-reescrita` e o `refs/original` locais foram apagados.
