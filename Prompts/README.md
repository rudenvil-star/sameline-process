# Prompts

Cada tarefa do case nasce como um prompt escrito aqui, a partir de um dos três
templates. Um prompt, uma entrega.

| Template                 | Para quê                                            |
| ------------------------ | --------------------------------------------------- |
| `TEMPLATE-EXPLORACAO.md` | pesquisa e ideação: divergir, convergir ou criticar |
| `TEMPLATE-PRANCHA.md`    | construir uma prancha                               |
| `TEMPLATE-FIX.md`        | corrigir uma falha observada numa prancha           |

## Onde nasce

`Prompts/fase-<n>-<nome>/<nn>-<assunto>.md` — por exemplo,
`Prompts/fase-1-ideia/01-tendencias.md`. Os caminhos relativos dos
templates supõem essa profundidade: `../../AGENTS.md` é a raiz.

## Como executar

- **Claude Code ou Codex, neste repositório:** "Execute
  `Prompts/fase-<n>-<nome>/<nn>-<assunto>.md`." O agente lê o `AGENTS.md` pela
  âncora do próprio prompt.
- **Outra IA, fora do repositório** (ChatGPT, Gemini e outras): cole o prompt
  e, logo depois, o conteúdo dos documentos que ele cita em Referências. A
  resposta volta para o repositório pelo agente principal, que a registra em
  `IDEIAS.md` com a origem e uma entrada no diário. Vale sobretudo para
  exploração, onde comparar modelos é parte do método.

## Fila

O estado de cada prompt. A fila é só a lista do que existe; a sequência
oficial continua sendo `docs/ROADMAP.md`.

| Prompt                                     | Fase | Estado   |
| ------------------------------------------ | ---- | -------- |
| `fase-1-ideia/01-tendencias.md`            | 1    | entregue |
| `fase-1-ideia/02-lista-longa.md`           | 1    | entregue |
| `fase-1-ideia/03-convergir.md`             | 1    | entregue |
| `fase-1-ideia/03b-evidencias-ia.md`        | 1    | entregue |
| `fase-1-ideia/04-banca.md`                 | 1    | entregue |
| `fase-2-canone/01-conexao.md`              | 2    | aceito   |
| `fase-2-canone/02-canone.md`               | 2    | aceito   |
| `fase-2-canone/03-banca.md`                | 2    | aceito   |
| `fase-3-identidade/01-direcoes.md`         | 3    | aceito   |
| `fase-3-identidade/02-identidade.md`       | 3    | aceito   |
| `fase-4-pranchas/01-map.md`                | 4    | aceito   |
| `fase-4-pranchas/01b-map-brasil.md`        | 4    | aceito   |
| `fase-4-pranchas/02-site.md`               | 4    | aceito   |
| `fase-4-pranchas/03-sell.md`               | 4    | aceito   |
| `fase-4-pranchas/04-model.md`              | 4    | aceito   |
| `fase-4-pranchas/05-story.md`              | 4    | aceito   |
| `fase-4-pranchas/06-banca.md`              | 4    | aceito   |
| `fase-5-publicacao/01-navegacao.md`        | 5    | aceito   |
| `fase-5-publicacao/02-revisao-cruzada.md`  | 5    | aceito   |
| `fase-5-publicacao/03-valores.md`          | 5    | aceito   |
| `fase-5-publicacao/04-portal-proposta.md`  | 5    | aceito   |
| `fase-5-publicacao/05-portal-comprador.md` | 5    | aceito   |
| `fase-5-publicacao/06-portal-vendedor.md`  | 5    | aceito   |
| `fase-5-publicacao/07-portal-no-site.md`   | 5    | aceito   |
| `fase-5-publicacao/08-portal-validacao.md` | 5    | aceito   |
| `fase-5-publicacao/09-celular.md`          | 5    | aceito   |
| `fase-5-publicacao/10-valores-story.md`    | 5    | aceito   |
| `fase-5-publicacao/11-hospedagem.md`       | 5    | aceito   |
| `fase-5-publicacao/12-movimento.md`        | 5    | aceito   |
| `fase-5-publicacao/13-fontes.md`           | 5    | aceito   |
| `fase-5-publicacao/14-movimento-site.md`   | 5    | aceito   |
| `fase-5-publicacao/15-relatorio.md`        | 5    | aceito   |
| `fase-6-envio/00-banca-ia.md`              | 6    | aceito   |
| `fase-6-envio/00b-link-carta.md`           | 6    | aceito   |
| `fase-6-envio/01-roteiro.md`               | 6    | aceito   |
| `fase-6-envio/02-repositorio.md`           | 6    | aceito   |
| `fase-6-envio/03-unifilar.md`              | 6    | aceito   |
| `fase-6-envio/04-fix-contrato.md`          | 6    | aceito   |
| `fase-6-envio/05-fix-atraso.md`            | 6    | aceito   |

Estados: `rascunho` · `ativo` · `entregue` · `aceito`.
