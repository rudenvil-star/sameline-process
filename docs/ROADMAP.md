# Roadmap

A única sequência oficial do case. De sexta, 27 de novembro, a domingo, 6 de
dezembro de 2026. O prazo oficial passou de sexta, 4, às 23:59, para domingo,
6, às 16h (Brasília). Meta interna de envio: domingo, 12h; as 16h são margem,
não meta.

Estados: `a fazer` · `em curso` · `aguardando aceite` · `concluída`.

| Fase | Nome          | Janela                | Estado    |
| ---- | ------------- | --------------------- | --------- |
| 0    | Base          | sex 27                | concluída |
| 1    | Ideia         | sex 27 noite – sáb 28 | concluída |
| 2    | Cânone        | dom 29                | concluída |
| 3    | Identidade    | seg 30                | concluída |
| 4    | Pranchas      | ter 1 – qua 2         | concluída |
| 5    | Publicação    | qui 3                 | concluída |
| 6    | Vídeo e envio | qui 3 noite – dom 6   | em curso  |

**Próxima ação:** em 04/12/2026, o processo ficou público em
`rudenvil-star/sameline-process`, e o `sameline` voltou a privado. O proprietário
aceitou o `00-banca-ia.md` e as correções 7A e 7B, `04-fix-contrato.md` e
`05-fix-atraso.md`, e autorizou o commit e o push aos dois remotos. Falta:

1. o proprietário aceita, ou corrige, a versão final do roteiro, em
   `docs/evidencias/fase-6/01-roteiro.md`; ele precisa responder à pergunta
   do ChatGPT sobre o uso de IA: a proposta inicial, uma resposta errada da
   IA e a decisão depois da conferência.

Depois do congelamento, a gravação e o envio, com meta no domingo, 12h.

A carta anual, `pranchas/letter.html`, foi aceita e publicada em 02/12/2026,
e fecha a rodada extra da Fase 5. A pessoa nova formada no ITA foi cortada em
02/12/2026; o `14-movimento-site.md` foi publicado e aceito no mesmo dia.
A Fase 5 foi aceita em 02/12/2026: o site está em
`https://sameline.pages.dev/`, ligado ao `main` do repositório privado
`rudenvil-star/sameline`, e o proprietário o abriu no celular; depois do
aceite, ele pediu esta rodada extra.
Uma tarefa por vez, sem escritores simultâneos nos mesmos arquivos.
Aceitos em 02/12/2026: o `08-portal-validacao.md`, a revisão do Codex; o
`09-celular.md`; o `10-valores-story.md`; o
`05-portal-comprador.md`, com a tela do comprador, o portal no cânone e a
moldura no GUIA; o `06-portal-vendedor.md`, com a tela da fábrica; e o
`07-portal-no-site.md`, com o bloco na Home. As D1 do 09 e do 07 ficaram na
versão recomendada: a fileira 80 · 14 · 8 e a imagem do celular como estão.
A proposta do portal, com D1–D3, foi aceita em 02/12/2026 e vale para os
prompts 05 a 08, sem nova consulta.
A navegação e a revisão cruzada, com D1 e D2, foram aceitas em 02/12/2026.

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
  os artigos da REN 1.000 conferidos no texto oficial; extensão do portal,
  com escopo validado pelo proprietário e interfaces revisadas; conferência
  em 390×844; os valores da empresa na Story; hospedagem ligada ao
  repositório.
- Saída: o link abre numa aba anônima e no celular, sem aviso na captura.

### Portal do cliente

Extensão planejada de até duas pranchas, uma por perfil, e um bloco de
demonstração na Home. Recursos, caso e moldura visual foram aceitos em
02/12/2026, na versão recomendada de
`docs/evidencias/fase-5/04-portal-proposta.md`; os fatos novos entram no
cânone pelo prompt 05, antes de qualquer prancha usá-los.

1. `04-portal-proposta.md`: proposta de produto e dados completos; o
   proprietário valida D1–D3 antes da construção.
2. `09-celular.md`: recomendada antes das interfaces, pois cobre as seis
   páginas atuais e corrige o CSS que elas vão reutilizar. Recebe também a
   quebra "138 / kV." no For plant owners, vinda da revisão cruzada.
3. `10-valores-story.md`: os valores aceitos, primeiro no cânone, depois na
   Story. Vem depois do 09, que fixa as alturas da Story e corrige no celular
   os títulos que o bloco herda; não depende do portal.
4. `05-portal-comprador.md`: primeiro os fatos aceitos no cânone, depois a
   interface do comprador e a moldura compartilhada no GUIA e no CSS.
5. `06-portal-vendedor.md`: a interface da fábrica, reutilizando a moldura.
6. `07-portal-no-site.md`: capturas reais das interfaces, bloco na Home e
   caminhos de entrada e retorno.
7. `08-portal-validacao.md`: revisão do produto, dos fatos, das interações e
   das imagens, com regressão das oito páginas; aceito em 02/12/2026,
   com o 05, 06, 07, 09 e 10 (`evidencias/fase-5/08-portal-validacao.md`).
8. Hospedagem: `11-hospedagem.md`, entregue em 02/12/2026; o site está em
   `https://sameline.pages.dev/`.
9. `12-movimento.md`: exploração de movimento ligado a energia, pedida pelo
   proprietário depois do aceite da fase. Propõe e não muda o site; a
   implementação, se aceita, vem num prompt próprio. É extra: cai primeiro
   se o prazo apertar. Aceito em 02/12/2026, na versão 3
   (`evidencias/fase-5/12-movimento.md`).
10. `14-movimento-site.md`: leva ao site o R1, o R3 e o R2 da versão 3, só
    com CSS. Entregue e publicado em 02/12/2026
    (`evidencias/fase-5/14-movimento-site.md`).
11. `15-relatorio.md`: a carta anual da Sameline, com a estrutura modelada
    numa carta anual real do setor de energia e os riscos do cânone. É
    extra: cai primeiro se o prazo apertar. Proposta aceita em 02/12/2026;
    a carta entrou no cânone e no site, foi aceita e publicada no mesmo dia
    (`evidencias/fase-5/15-relatorio.md`).

Depois do aceite da fase, o proprietário aceitou em 02/12/2026 três
acréscimos, nesta ordem, cada um com seu prompt: as fontes reais com link
no Investors, o `12-movimento.md` e uma pessoa nova da Sameline formada no
ITA em Fortaleza. O relatório anual da Sameline só entra se sobrar tempo.

Os prompts estão em `Prompts/fase-5-publicacao/`. Os valores do
`03-valores.md` foram aceitos em 02/12/2026 e estão no cânone, em
`EMPRESA.md` › Valores, e na Story, pelo `10-valores-story.md`, que não é
pré-condição do portal. Se o proprietário
cortar uma das interfaces no aceite, a sequência e os prompts dependentes
são ajustados antes da construção.

## Fase 6 — Vídeo e envio

- Entrega: roteiro de até 3 minutos a partir de `docs/PROCESSO.md`; gravação;
  upload com acesso por link; formulário preenchido. Opcional: um `README.md`
  que apresente o repositório, caso ele seja aberto como evidência do processo.
- Saída: formulário enviado até as 12h de domingo.

Os prompts estão em `Prompts/fase-6-envio/`:

0. `00-banca-ia.md`: o avaliador que cola o link numa IA. O proprietário
   roda o pedido em duas ou três IAs de fora, e o agente principal registra
   as respostas e as compara com o cânone. Correção aceita vira prompt
   próprio.
   - `00b-link-carta.md`: um link para a carta na Home, em "Where we
     stand". A edição pode ser feita a qualquer hora; o push vem depois das
     respostas do `00`.
1. `01-roteiro.md`: o banco de momentos, o roteiro, os três campos do
   formulário e o plano de gravação, com as decisões de formato, língua e
   repositório.
2. `02-repositorio.md`: a varredura de dados pessoais, no estado atual e no
   histórico, e o `README.md` que guia a banca pelo processo. A visibilidade
   é mudada pelo proprietário.

3. `03-unifilar.md`: o diagrama unifilar de Maracanaú 01, como o sítio é
   entregue, com o limite de fornecimento, numa seção nova do Site File.

Com o prazo estendido, a ordem é: o `00`, o `02` e o `03`, as correções aceitas, o
site congelado no sábado, 18h, a gravação e o envio no domingo, 12h. O vídeo
mostra o site; nada muda no site depois da gravação.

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

| Data       | Decisão                                                                                                                                                                         | Estado   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 2026-11-27 | Ordem: base do workspace antes da ideia, limitada à Fase 0                                                                                                                      | decidida |
| 2026-11-27 | Site em inglês; documentos internos e prompts em português                                                                                                                      | decidida |
| 2026-11-27 | Claude Code e Codex, com `AGENTS.md` mestre e `CLAUDE.md` só importando                                                                                                         | decidida |
| 2026-11-27 | Hospedagem: Cloudflare Pages ligado a um repositório no GitHub, em `<empresa>.pages.dev`                                                                                        | decidida |
| 2026-11-29 | Ideia: L09 Religa; o nome é provisório, e o definitivo, em inglês, sai na Fase 3                                                                                                | decidida |
| 2026-11-29 | Modelo de negócio: venda do sítio validado, a preço por kW; o preço e o tamanho do portfólio estão em `EMPRESA.md`                                                              | decidida |
| 2026-11-29 | Formato: o site da empresa em 2035; a lista de pranchas e a piloto `index.html` estão na Fase 4 › Formato e lista de pranchas                                                   | decidida |
| 2026-11-30 | Nome: o definitivo não pode ser Religa, que já nomeia um serviço ligado a energia elétrica (`EMPRESA.md` › Nome e marca)                                                        | decidida |
| 2026-12-01 | Nome Sameline e slogan "Your power has a date.", no cânone; endereço `sameline.pages.dev` (`EMPRESA.md` › Nome e marca)                                                         | decidida |
| 2026-12-01 | Identidade: a versão B da rodada 4 da Fase 3, composição de B com a paleta de C e topo escuro (`pranchas/GUIA.md`)                                                              | decidida |
| 2026-12-01 | Fundadores: Melon Dusk e Peter The'ill, paródia deliberada, no lugar de Lívia Ximenes e Tomás Rebouças (`EMPRESA.md` › Pessoas fictícias)                                       | decidida |
| 2026-12-01 | Fase 4: o "por que 2035" vai para o Investors, `model.html` (Fase 4 › Formato e lista de pranchas)                                                                              | decidida |
| 2026-12-01 | Fase 4: a Story fica no plano e roda antes da banca; continua a primeira a cair se o prazo apertar                                                                              | decidida |
| 2026-12-01 | Nome: Sameline fica, apesar de duas homônimas fora do Brasil e de energia, uma francesa e uma britânica (`EMPRESA.md` › Nome e marca)                                           | decidida |
| 2026-12-01 | Voz: o site nunca diz "Why 2035"; a Home traz o porquê sem rótulo, e o Investors usa "Why now" (`pranchas/GUIA.md` › Voz)                                                       | decidida |
| 2026-12-02 | Portal do cliente: Maracanaú 02 em 03/12/2035, Carnaúba compradora, fábrica sem nome; duas telas na moldura compacta; bloco na Home (`evidencias/fase-5/04-portal-proposta.md`) | decidida |
| 2026-12-02 | Fundadores e fontes: o ITA em Fortaleza entra numa pessoa nova, não na Melon; sem MBA em Harvard; sem parceria ou artigo fictício; fontes reais com link no Investors           | decidida |
| 2026-12-02 | Corte: a pessoa nova formada no ITA em Fortaleza não entra                                                                                                                       | decidida |
| 2026-12-02 | Relatório anual: entra como carta da Sameline, com a estrutura modelada em relatórios reais do setor de energia, sem texto, marca ou nome deles no site (`Prompts/fase-5-publicacao/15-relatorio.md`) | decidida |
| 2026-12-02 | Movimento: o pulso em laço nas plantas da Home e do Site File; o brilho lima dos 16 sítios no Capacity Map, com exceção no GUIA; o tempo comprimido do R1 aceito (`evidencias/fase-5/12-movimento.md`) | decidida |
| 2026-12-03 | Vídeo em português (D2); o formato fica na recomendação, a tela com a voz, porque a D1 não foi respondida; o roteiro está em `evidencias/fase-6/01-roteiro.md` | decidida |
| 2026-12-03 | Prazo oficial estendido para domingo, 6/12, 16h; meta interna de envio, domingo, 12h | decidida |
| 2026-12-03 | Incrementos com o prazo novo: a banca por IA (`00-banca-ia.md`) e o repositório público com `README.md` (`02-repositorio.md`), depois da varredura | decidida |
| 2026-12-03 | Incremento do proprietário: o diagrama unifilar de Maracanaú 01 no Site File, na opção 1, o sítio entregue com o limite de fornecimento, sem mudar número do cânone (`03-unifilar.md`); cai primeiro se o prazo apertar | decidida |
| 2026-12-04 | Repositório: o `sameline` volta a privado e segue publicando o site; o processo fica público em `rudenvil-star/sameline-process`, que nunca recebeu os commits antigos; cada push vai aos dois remotos, `origin` e `processo` (`evidencias/fase-6/02-repositorio.md` › Etapa 3) | decidida |
| 2026-12-04 | Banca por IA: corrigir 7A, o risco 4 da carta assume o risco do contrato, e 7B, o que o comprador recebe se a troca validada atrasar; 7D, opcional, e o resto ficam sem mudança (`evidencias/fase-6/00-banca-ia.md` › As correções e as decisões) | decidida |
