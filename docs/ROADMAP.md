# Roadmap

A única sequência oficial do case. De sexta, 27 de novembro, a sexta, 4 de
dezembro de 2026. Meta interna de envio: 4 de dezembro, 18h (Brasília); o
23:59 é margem, não meta.

Estados: `a fazer` · `em curso` · `aguardando aceite` · `concluída`.

| Fase | Nome          | Janela                | Estado    |
| ---- | ------------- | --------------------- | --------- |
| 0    | Base          | sex 27                | concluída |
| 1    | Ideia         | sex 27 noite – sáb 28 | concluída |
| 2    | Cânone        | dom 29                | concluída |
| 3    | Identidade    | seg 30                | concluída |
| 4    | Pranchas      | ter 1 – qua 2         | concluída |
| 5    | Publicação    | qui 3                 | a fazer   |
| 6    | Vídeo e envio | qui 3 noite – sex 4   | a fazer   |

**Próxima ação:** escrever o primeiro prompt da Fase 5, o da navegação entre
as seis páginas. Depois vêm a revisão cruzada contra o cânone, a conferência
em 390×844 e a hospedagem. Os artigos da REN 1.000 precisam ser conferidos no
texto oficial, e quem abre é o proprietário, porque o site da ANEEL recusa
leitura automática. A Fase 4 fechou em 02/12/2026, no prazo, com as seis
páginas aceitas pelo proprietário.

## Fase 0 — Base

O workspace que não depende da ideia: regras, templates, diário e captura.

- Entrega: `AGENTS.md`, `CLAUDE.md`, `docs/` (case, roadmap, ideias, cânone
  vazio, diário), templates em `Prompts/`, `scripts/captura.mjs`, papel `banca`
  para Claude Code e Codex, Git iniciado.
- Saída: um agente recebe um prompt e segue as regras sem explicação extra.

## Fase 1 — Ideia

- Entrega: tendências de 2026 com fonte e projeção para 2035; lista longa de 20
  a 30 ideias, gerada com mais de uma IA; filtro de `IDEIAS.md` aplicado;
  três finalistas; crítica da `banca` sobre cada uma; escolha.
- Saída: a ideia escolhida e as descartadas, cada uma com o seu motivo, em
  `IDEIAS.md`. **A escolha é do proprietário.**

## Fase 2 — Cânone

- Entrega: `docs/EMPRESA.md` completo; decisão de formato e lista de pranchas
  registradas neste roadmap, na Fase 4; crítica da `banca` ao cânone, no Codex
  e no Claude Code, com os erros corrigidos.
- Saída: nenhum nome, número ou data em aberto; as contas do modelo de negócio
  fecham; todo fato de 2026 que entrou no cânone foi reaberto na fonte — o
  mapa de tendências da Fase 1 não foi reverificado link a link.

## Fase 3 — Identidade

- Entrega, em rodadas, pelo prompt `fase-3-identidade/01-direcoes.md`: cada
  rodada traz pelo menos três alternativas — nome e marca, paleta,
  tipografia, voz e a prancha-piloto em cada uma —, e o proprietário itera até
  escolher. Depois, o prompt 02 transforma a escolhida em `pranchas/GUIA.md`,
  `pranchas/base.css` e a piloto `index.html`, e leva o nome ao cânone.
- Saída: a prancha-piloto aprovada pelo proprietário. Ela trava o estilo das
  demais.

## Fase 4 — Pranchas

- Entrega: uma prancha por prompt, pelo `TEMPLATE-PRANCHA.md`; correções pelo
  `TEMPLATE-FIX.md`. A lista nasce na Fase 2.
- Saída: as pranchas do núcleo aprovadas e revisadas pela `banca`.

### Formato e lista de pranchas

Proposta do prompt `fase-2-canone/02-canone.md` e aceita pelo proprietário em
29/11/2026.

**O formato é o site da empresa em 2035**, em inglês, como pede `CASE.md` ›
Nossa leitura. Cada prancha é uma página do site, e a navegação entre elas é
da Fase 5. Todo fato visível sai de `EMPRESA.md`.

| Prancha      | Página                  | O que mostra                                                                           | Núcleo            |
| ------------ | ----------------------- | -------------------------------------------------------------------------------------- | ----------------- |
| `index.html` | Home                    | a promessa, os números de 2035 e como funciona, do lado de quem vende e de quem compra | página principal  |
| `map.html`   | Capacity Map            | os 16 sítios em Bridge Lease, por região, com MW e data de entrega                     | tela de produto   |
| `site.html`  | Site File: Maracanaú 01 | o sítio completo, da fábrica ao data center, com a recusa e a validação                | tela de produto   |
| `sell.html`  | For plant owners        | o Contract Check e a oferta de Bridge Lease                                            | tela de produto   |
| `model.html` | Investors               | quem paga, quanto, a margem por kW, o mercado, os números de 2035 e por que só em 2035 | modelo de negócio |
| `story.html` | Founding story          | de 2026 a 2035, contada em 2035                                                        | não; mantida      |

A prancha-piloto da Fase 3 é a `index.html`, porque carrega a identidade
inteira e o resto do site deriva dela. O `map.html` vai pedir ao
cânone a lista dos 16 sítios, com MW e data; ela entra pelo prompt da
prancha, antes de a prancha usá-la.

## Fase 5 — Publicação

- Entrega: navegação entre as pranchas; revisão cruzada contra o cânone, com
  os artigos da REN 1.000 conferidos no texto oficial; conferência em
  390×844; hospedagem ligada ao repositório.
- Saída: o link abre numa aba anônima e no celular, sem aviso na captura.

## Fase 6 — Vídeo e envio

- Entrega: roteiro de até 3 minutos a partir de `docs/PROCESSO.md`; gravação;
  upload com acesso por link; formulário preenchido. Opcional: um `README.md`
  que apresente o repositório, caso ele seja aberto como evidência do processo.
- Saída: formulário enviado até as 18h de sexta.

## Corte de escopo

Se o prazo apertar, nesta ordem se corta:

1. pranchas extras além do núcleo;
2. notícia ou história de fundação datada de 2035;
3. versão mobile refinada — ela continua sem quebrar, mas sem polimento.

O núcleo não se corta: a página principal do site, três telas de produto e o
modelo de negócio.

## Decisões

Decisões do proprietário que valem para o case inteiro. As razões estão no
diário, na data indicada.

| Data       | Decisão                                                                                                                                   | Estado   |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 2026-11-27 | Ordem: base do workspace antes da ideia, limitada à Fase 0                                                                                | decidida |
| 2026-11-27 | Site em inglês; documentos internos e prompts em português                                                                                | decidida |
| 2026-11-27 | Claude Code e Codex, com `AGENTS.md` mestre e `CLAUDE.md` só importando                                                                   | decidida |
| 2026-11-27 | Hospedagem: Cloudflare Pages ligado a um repositório no GitHub, em `<empresa>.pages.dev`                                                  | decidida |
| 2026-11-29 | Ideia: L09 Religa; o nome é provisório, e o definitivo, em inglês, sai na Fase 3                                                          | decidida |
| 2026-11-29 | Modelo de negócio: venda do sítio validado, a preço por kW; o preço e o tamanho do portfólio estão em `EMPRESA.md`                        | decidida |
| 2026-11-29 | Formato: o site da empresa em 2035; a lista de pranchas e a piloto `index.html` estão na Fase 4 › Formato e lista de pranchas             | decidida |
| 2026-11-30 | Nome: o definitivo não pode ser Religa, que já nomeia um serviço ligado a energia elétrica (`EMPRESA.md` › Nome e marca)                  | decidida |
| 2026-12-01 | Nome Sameline e slogan "Your power has a date.", no cânone; endereço `sameline.pages.dev` (`EMPRESA.md` › Nome e marca)                   | decidida |
| 2026-12-01 | Identidade: a versão B da rodada 4 da Fase 3, composição de B com a paleta de C e topo escuro (`pranchas/GUIA.md`)                        | decidida |
| 2026-12-01 | Fundadores: Melon Dusk e Peter The'ill, paródia deliberada, no lugar de Lívia Ximenes e Tomás Rebouças (`EMPRESA.md` › Pessoas fictícias) | decidida |
| 2026-12-01 | Fase 4: o "por que 2035" vai para o Investors, `model.html` (Fase 4 › Formato e lista de pranchas)                                        | decidida |
| 2026-12-01 | Fase 4: a Story fica no plano e roda antes da banca; continua a primeira a cair se o prazo apertar                                        | decidida |
| 2026-12-01 | Nome: Sameline fica, apesar de duas homônimas fora do Brasil e de energia, uma francesa e uma britânica (`EMPRESA.md` › Nome e marca)     | decidida |
| 2026-12-01 | Voz: o site nunca diz "Why 2035"; a Home traz o porquê sem rótulo, e o Investors usa "Why now" (`pranchas/GUIA.md` › Voz)                 | decidida |
