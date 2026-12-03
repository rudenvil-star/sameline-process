# A carta anual da Sameline

Execução de `Prompts/fase-5-publicacao/15-relatorio.md`. As Etapas 1 e 2
foram aceitas pelo proprietário em 02/12/2026, com a estrutura, a data, o
texto, a D1 e a D2 na versão recomendada abaixo; a Etapa 3 está no fim.

## Cabeçalho

| Campo  | Valor                                                                    |
| ------ | ------------------------------------------------------------------------ |
| IA     | Claude Code (Claude Opus 5.5)                                            |
| Data   | 2026-12-02                                                               |
| Aceite | proposta, "Aceito", e carta, "Pode prosseguir", em 02/12/2026          |
| Página | `pranchas/letter.html`; link em `pranchas/model.html`                    |

## Etapa 1 — Os modelos reais

Os dois documentos foram baixados e lidos inteiros em 02/12/2026, sem resumo
de busca: a página da Brookfield em HTML, com o texto extraído por script, e o
relatório da Ørsted em PDF, com o `pdftotext`. As cópias ficam em
`tmp/relatorio/`, fora do Git.

### Brookfield Infrastructure — 2025 Annual Letter to Unitholders

[Página da carta](https://bip.brookfield.com/bip/reports-filings/letters-unitholders/bip-q4-2025-letter-unitholders),
acessada em 02/12/2026; resposta 200. Carta assinada pelo CEO, datada de
29/01/2026, um mês depois do fim do ano que relata.

| Seção                                     | O que faz                                                                                                                                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Overview                                  | o ano numa frase e no número principal por cota, comparado com a meta; uma lista de cinco realizações, cada uma com um número; a decisão de distribuição do conselho                                                     |
| Stock Market Performance                  | o preço das cotas no ano, o contexto de juros e uma tabela de retorno contra índices em 1, 3 anos e desde o início                                                                                                       |
| Operating Results                         | o resultado total e, depois, um parágrafo por segmento (utilities, transporte, midstream, dados): o número do segmento, a causa da variação e um ou dois casos operacionais concretos, com MW, km ou unidades no texto |
| Strategic Initiatives                     | o que foi comprado e o que foi vendido no ano, com valor e retorno de cada venda; a reciclagem de capital como método                                                                                                    |
| Capital Markets and Balance Sheet         | os financiamentos do ano, a estrutura da dívida (taxa fixa, prazo médio) e o vencimento                                                                                                                                  |
| Turning Tailwinds into Durable Value      | o ensaio do ano: a onda de investimento em infraestrutura para IA, o risco de excesso e as "guardrails" da empresa (contrato antes da obra, contraparte, localização, estratégia, estrutura de capital), com exemplos |
| Outlook                                   | o cenário do ano seguinte, a posição da empresa e a meta de crescimento                                                                                                                                                  |
| Fecho                                     | o agradecimento, a assinatura com nome e cargo, a data                                                                                                                                                                   |
| Cautionary Statement                      | o aviso sobre declarações de futuro: o que pode mudar e por quê                                                                                                                                                          |

**O tom.** Primeira pessoa do plural, sóbrio, sem adjetivo que não venha com
número. Os números do ano entram dentro da frase, com a causa ao lado; a carta
não tem gráfico, e a única tabela é a do preço das cotas. O risco aparece
dentro do ensaio, como a razão das "guardrails", e não numa lista à parte.

### Ørsted — Annual Report 2025, seção Enterprise risk management

[Página do relatório anual](https://orsted.com/en/investors/financial-reports/annual-reporting-2025),
acessada em 02/12/2026; a página só lista os arquivos. A seção está no
[PDF do relatório](https://cdn.orsted.com/-/media/annual-2025/annual-report-2025.pdf?rev=34ff0f324dc1429bac1bc84382c30a9d),
páginas 23 a 26, dentro de Management's review › Strategy and business.

| Parte                                   | O que faz                                                                                                                                                         |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Abertura                                | duas frases: o risco é parte do negócio, e a meta é reduzi-lo a um nível aceitável                                                                                |
| How we manage risk                      | quem responde: o conselho, os comitês de auditoria e de projetos; o arcabouço de risco; o que foi reforçado no ano                                                |
| How we assess risk                      | avaliação contínua e uma anual; probabilidade e impacto financeiro depois da mitigação; cada risco tem um dono na diretoria                                       |
| Development in enterprise risks in 2025 | o que mudou na ordem dos riscos desde o ano anterior: o novo, o que subiu, o que desceu, com a razão                                                              |
| Matriz dos seis maiores                 | um gráfico de probabilidade por impacto, com a posição de cada risco no ano anterior                                                                              |
| Sustainability-related risks            | a ligação com a avaliação de dupla materialidade                                                                                                                  |
| Um bloco por risco, de 1 a 6            | três partes fixas: **Description**, o que é o risco; **Potential impact**, o que ele faria; **Mitigating actions**, o que a empresa faz; às vezes, a nota a ler |

**O tom.** Descritivo e franco: o relatório diz que decisões políticas
recentes nos EUA já afetaram projetos em obra, ou seja, um risco que se
materializou. Cada resposta é uma prática concreta, não uma intenção.

### Os relatórios das distribuidoras brasileiras

Não foram abertos nesta rodada. O prompt os põe como vocabulário, se
servirem, e não como modelo; o vocabulário de que a carta precisa já está no
cânone.

### O que se aproveita, e o que não

Aproveita-se: a forma de carta, assinada e datada; a ordem ano, operação,
capital, tese, perspectiva, fecho e aviso; os números dentro da frase; e, da
Ørsted, o bloco de risco em três partes com um dono. Não se aproveita nenhum
texto, frase traduzida, nome, número, marca ou identidade. Nenhuma das duas
empresas aparece no site.

## Etapa 2 — A proposta

### A estrutura

Uma página, `pranchas/letter.html`, título "2035 letter — Sameline". O
cabeçalho e o rodapé são os da Home; a carta não entra no menu, que fica com
cinco itens, e por isso nenhum link leva `aria-current`.

| #   | Seção da carta                           | Fundo            | Vem de                                                                          | Preenchida por, no cânone                                                                                                      |
| --- | ---------------------------------------- | ---------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Abertura: olho, `h1`, lede, `.resumo`    | Pine, `.abre`    | o título e a assinatura da Brookfield                                           | Números de 2035; Pessoas fictícias; Convenções (reais de 2026)                                                                 |
| 2   | The year: o ano em quatro parágrafos     | Bone             | Overview, Operating Results, Strategic Initiatives e Capital Markets da Brookfield | Lugares e datas › Por ano (2035) e › Sítios em Bridge Lease; Números de 2035 (receita, resultado, dívida, capital, pico)        |
| 3   | Risks: abertura e um bloco por risco     | Bone, `.painel`  | Enterprise risk management da Ørsted; o ensaio das "guardrails" da Brookfield   | Por que ela dominou › Riscos aceitos; Produto (cláusulas do Bridge Lease, Reservation, arts. 63 e 139); Números de 2035        |
| 4   | 2036: as quatro datas do ano seguinte    | Forest, `.escuro`| Outlook da Brookfield                                                           | Sítios em Bridge Lease no fim de 2035 e as suas contas                                                                         |
| 5   | O fecho: agradecimento, assinatura, data | Bone             | o fecho da Brookfield                                                           | Pessoas fictícias; a data nova                                                                                                 |
| 6   | About this letter                        | Bone, texto miúdo| Cautionary Statement da Brookfield                                              | Convenções; data confirmada e planejada, de Sítios em Bridge Lease; a regra de fechamento nova                                 |

A única faixa escura é a 4: as quatro datas de 2036, cada uma com a `.dia`,
porque a lima é a data. Tabela e texto longo ficam no claro.

**Ficou de fora, de propósito:**

- Stock Market Performance: a Sameline não tem cota negociada, e a seção
  pediria preço e índice inventados.
- Os segmentos da Brookfield: a Sameline tem um negócio só; os dois lados,
  fábrica e comprador, entram nos parágrafos de The year.
- Os comitês, a matriz de probabilidade e impacto e a mudança de posição
  desde 2034, da Ørsted: pediriam conselho, notas e um ranking de 2034 que o
  cânone não tem. Da avaliação, fica só o dono de cada risco.
- Sustentabilidade e dupla materialidade: nada no cânone.
- O risco de demanda: o caso baixo, 44% do SAM, já está no Investors.

### A data

**Sexta-feira, 21 de dezembro de 2035.** A carta real vem um mês depois do
fim do ano; a da Sameline vem dez dias antes, porque o site vive em dezembro
de 2035, e uma carta de janeiro de 2036 ficaria à frente do resto.

Conferido que nada na carta só se saberia depois dela:

- O portal está em 03/12/2035, e o Capacity Map, "as of December 2035":
  ambos antes da carta.
- A data confirmada de 02/2036 e de 04/2036 vem do aviso da fábrica, já dado
  em dezembro; as outras catorze são planejadas, e a carta diz isso.
- As seis trocas de 2035 não têm data no cânone, e a carta não as data nem
  as nomeia: diz só que foram seis, com 160 MW.
- Os números do ano, receita, resultado, dívida, são os do fim de 2035. Para
  que a carta possa dá-los em 21/12, o cânone ganha uma regra: nenhuma troca e
  nenhum Bridge Lease entre a carta e 31/12/2035. A carta o diz em About this
  letter.

### O que não repetir

| No site                           | Onde      | Na carta                                                          |
| --------------------------------- | --------- | ----------------------------------------------------------------- |
| modelo de negócio, quem paga e quando | Investors | não entra                                                     |
| receita, resultado, dívida        | Investors | uma frase cada, com o link "Investors page"                       |
| margem, EBITDA, um kW, TIR        | Investors | não entra                                                         |
| mercado, TAM, SAM, SOM            | Investors | não entra                                                         |
| Why now, Why we lead              | Investors | não entra; o risco de cópia responde a "The channel" sem repeti-lo |
| a história, os valores            | Story     | não entra; o risco da ANEEL segue a prática de "No side doors" sem citá-la |
| os 16 sítios                      | Capacity Map | as quatro datas de 2036 e as contagens por ano, com o link     |

### O texto para o cânone

Em inglês, como vai aparecer. Todo número aqui já está no cânone; a origem
está na tabela de conferência, abaixo. Os números entre colchetes só valem se
a D2 ficar na recomendação desta proposta; na outra versão, vêm os da D2.

**1. Abertura**

- Olho: Letter to our investors · 2035
- `h1`: Six handovers. Sixteen dates ahead.
- Lede: What we did in 2035, what we carry into 2036, and the risks that come
  with it, each with our answer.
- Resumo: **Written** 21 December 2035 · **Signed by** Melon Dusk and Peter
  The’ill · **Values** Constant 2026 reais

**2. The year** — olho "2035", `h2` "Six exits, six new holders."

> In 2035, six plants left their sites. On each exit day, the local utility
> switched the contract to a data center operator: 160 MW this year, and
> 560 MW in 22 sites since our first handover, in July 2031.
>
> We signed four Bridge Leases, with 100 MW, in Dias d’Ávila, Aparecida de
> Goiânia, Cariacica and Sorocaba. We end the year with 16 sites and 390 MW in
> Bridge Lease. Each has a date, from February 2036 to October 2038.
>
> Revenue was R$ 536 million. The result after interest was R$ 135 million,
> before taxes. The Investors page shows how each number adds up.
>
> Debt stays at 60% of the capital in our sites: R$ 374 million on
> R$ 624 million at year end, down from R$ 483 million on R$ 805 million at
> the 2032 peak.

**3. Risks** — olho "Risks", `h2` "[Six] risks we carry."

> The grid queue that makes our sites worth more also draws others in, and
> our business rests on rules we don’t write. These are the risks we carry
> into 2036. Each has an owner and an answer.

Cada bloco: título, **The risk**, **What it would do**, **What we do**,
**Owner**.

1. **A large fund copies us.**
   - The risk: A fund with its own engineers buys plants and contracts the way
     we do.
   - What it would do: Plants would cost more, and fewer would come to us.
   - What we do: We hold what a newcomer would need years to build: 16 sites
     already signed, 26 validations approved by eight utilities, and when
     owners plan to leave, from 1,300 Contract Checks since 2028.
   - Owner: Peter The’ill, CFO.
2. **A plant stops paying, or files for judicial recovery.**
   - The risk: Until it leaves, the plant holds the contract and pays its
     contracted demand. If it stops paying, or files for judicial recovery,
     the contract can fall.
   - What it would do: The site would lose the connection we bought, and a
     buyer would lose its date.
   - What we do: Every Bridge Lease gives us the right to pay the demand to
     the utility in the plant’s place. The contract stays alive.
   - Owner: Peter The’ill, CFO.
3. **A utility refuses an agreement signed by proxy.**
   - The risk: The rule asks both consumers to agree when the transfer is
     requested (ANEEL Normative Resolution 1,000, art. 139, II). The plant
     gives us a proxy to sign for it, and a utility may refuse that signature.
   - What it would do: The transfer would wait for the plant, and the buyer’s
     date would move.
   - What we do: We ask the plant to sign on the day. The proxy is our second
     path, not our first.
   - Owner: Melon Dusk, CEO.
4. **ANEEL restricts the transfer of paid-for contracts.**
   - The risk: The regulator could limit the change of holder when the
     contract was paid for.
   - What it would do: The transfer at the core of every sale would need new
     terms.
   - What we do: We don’t sell the contract. We sell the property, the
     preparation and the validation. The contract follows the public transfer
     rule, on the same terms (art. 139, I).
   - Owner: Melon Dusk, CEO.
5. **A utility stops answering in writing.** *(só na versão de seis)*
   - The risk: Before we buy, and before each sale, the utility tells us in
     writing that the load fits the contract without works. The rule lets it
     refuse a transfer that is technically impossible (art. 63), and we have
     found nothing in it that obliges an answer before the transfer.
   - What it would do: We would buy with less certainty, and a buyer would
     learn of a refusal late.
   - What we do: We buy only where the utility has answered first. Eight have
     answered us so far. A buyer’s 10% reservation comes back if the load is
     refused.
   - Owner: Melon Dusk, CEO.
6. **No transfer rule on the transmission grid.** *(só na versão de seis)*
   - The risk: Our sites sit on distribution grids. On the transmission grid,
     we have found no rule for a contract to change holder.
   - What it would do: A plant bought there could see its contract lapse when
     it leaves.
   - What we do: We don’t buy there. If we ever do, we would buy the company
     that signs the contract, a path we have not tested.
   - Owner: Peter The’ill, CFO.

**4. 2036** — faixa escura; olho "2036", `h2` "Four dates next year."

| Data, com a `.dia` | Sítio                      | MW  | Estado    |
| ------------------ | -------------------------- | --- | --------- |
| February 2036      | Maracanaú 02               | 26  | Confirmed |
| April 2036         | Cabo de Santo Agostinho 02 | 24  | Confirmed |
| July 2036          | São José dos Pinhais 01    | 18  | Planned   |
| October 2036       | Camaçari 03                | 30  | Planned   |

> All four are validated for a buyer: 98 MW. The first two are confirmed,
> because their plants have given notice. Then come seven sites in 2037, with
> 171 MW, and five in 2038, with 121 MW. Twelve are open for reservation, the
> first from February 2037, on the Capacity Map.

**5. O fecho**

> Thank you for another year with us.
>
> Melon Dusk, Co-founder and CEO · Peter The’ill, Co-founder and CFO
>
> São Paulo, 21 December 2035

**6. About this letter**, em texto miúdo

> This letter speaks of dates to come. A confirmed date has the plant’s notice
> behind it; a planned date can move. The figures are for the full year 2035:
> no handover or Bridge Lease is planned between this letter and 31 December.
> Values are in constant 2026 reais.

### Os fatos novos para o cânone

Entram numa seção nova de `EMPRESA.md`, "Carta anual de 2035", antes de
Fontes, com o texto acima.

| Fato novo                                                              | Marca                     |
| ---------------------------------------------------------------------- | ------------------------- |
| a carta, datada de São Paulo, sexta-feira, 21/12/2035                  | `[ficção]`                |
| assinam Melon Dusk e Peter The'ill (D1)                                | `[ficção]`                |
| nenhuma troca e nenhum Bridge Lease entre 21/12 e 31/12/2035           | `[ficção]`                |
| o dono de cada risco: Melon, os de distribuidora e regulador; Peter, os de mercado, fábrica e rede básica | `[ficção]` |

Nenhum número novo. As contas, todas refeitas por script nesta data:

| Na carta                         | Conta                                                  | Origem no cânone                          |
| -------------------------------- | ------------------------------------------------------ | ----------------------------------------- |
| 6 trocas, 160 MW em 2035         | —                                                      | Por ano                                   |
| 22 sítios, 560 MW desde 07/2031  | 2 + 3 + 5 + 6 + 6; 54 + 71 + 128 + 147 + 160           | Por ano; Lugares e datas                  |
| 4 Bridge Leases, 100 MW          | Dias d'Ávila 24 + Aparecida 25 + Cariacica 30 + Sorocaba 02 21 | Sítios em Bridge Lease, desde 2035 |
| 16 sítios, 390 MW, de 02/2036 a 10/2038 | 18 + 4 − 6; 450 + 100 − 160                     | Por ano; Sítios em Bridge Lease           |
| receita 536, resultado 135       | —                                                      | Números de 2035                           |
| dívida 374 de 624; 483 de 805    | 60% de cada                                            | Números de 2035                           |
| 26 aprovadas, 8 distribuidoras, 1.300 Contract Checks | —                                 | Números de 2035                           |
| 2036: 4 · 98, duas confirmadas   | 26 + 24 + 18 + 30                                      | Sítios em Bridge Lease, contas            |
| 2037: 7 · 171; 2038: 5 · 121     | 34+24+18+16+28+30+21; 21+24+25+30+21                   | Sítios em Bridge Lease, contas            |
| 12 abertos, o primeiro em 02/2037 | 292 MW                                                | Sítios em Bridge Lease, contas            |
| 10% devolvidos se a carga for recusada | —                                                | Produto › A jornada do comprador          |

### A entrada no site

- **No Investors**, um link na frase que abre Why we lead, "At the end of
  2035, anyone who needs tens of MW…": as palavras "At the end of 2035"
  passam a levar à carta. O texto não muda, e a altura também não; a carta é
  a prestação de contas desse fim de ano, e os riscos dela testam o que a
  seção afirma.
- **No rodapé, não.** O rodapé é o mesmo nas oito páginas públicas; o link
  pediria texto novo, e o Investors tem 22 px de folga no celular.

**Tamanho estimado:** umas 800 palavras, de 8 a 10 telas no celular, abaixo
do limite de 15.

### As decisões do proprietário

| Decisão          | Opções                                                                                       | Recomendação                                                                                                                                                                                                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1 — quem assina | os dois fundadores; ou a empresa                                                             | **os dois fundadores**, CEO e CFO, com o tom sóbrio do texto acima, como recomendava o prompt. A paródia já está no cânone e na Story, e não se reabre                                                                                                                                                                              |
| D2 — os riscos   | os seis Riscos aceitos; ou os quatro mais fortes (cópia, fábrica, procuração, ANEEL)          | **os seis**, contra a recomendação do prompt. Os dois que o prompt deixaria de fora, a resposta escrita da distribuidora e a rede básica, são as duas premissas mais frágeis do cânone; uma banca que as achar sozinha leria a ausência como esconder. Na carta, viram risco com resposta e dizem "we have found nothing" e "a path we have not tested". Seis é também o número do modelo. Custo: umas 150 palavras, menos de uma tela |

## O que não funcionou

- A página da Ørsted citada no prompt não traz a seção de riscos: é só a
  lista dos arquivos. A seção está no PDF de 8,5 MB, nas páginas 23 a 26.
- A carta real vem depois do fim do ano; a da Sameline não pode. A saída é a
  regra de fechamento nova, um fato a mais no cânone.
- Os relatórios das distribuidoras brasileiras não foram abertos: não eram
  modelo, e o tempo do prompt é curto.

## Etapa 3 — Cânone e prancha

**O cânone.** A seção Carta anual de 2035 entrou em `EMPRESA.md`, antes de
Fontes e antes de qualquer HTML, com o texto aceito, os fatos novos e as
contas; o cabeçalho do cânone registra a entrada.

**A prancha.** `pranchas/letter.html`, só com HTML e CSS: topo escuro com o
`h1`, a leitura em Bone, uma faixa escura só, a de 2036, e o cabeçalho e o
rodapé da Home, sem `aria-current`, porque a carta não está no menu. Sem
token novo e sem mudança no `base.css`. Uma redefinição local, declarada no
`<style>`: o `h1` vai até 7 rem, porque no tamanho de `--t-titulo` a palavra
"handovers." ficaria sozinha numa linha no desktop.

**O link.** No Investors, "At the end of 2035", na frase que abre Why we
lead, leva à carta. O texto não mudou. Rodapé sem link.

**A captura**, com movimento reduzido, como o script faz:

| Página        | Desktop                 | Celular                       | Avisos |
| ------------- | ----------------------- | ----------------------------- | ------ |
| `letter.html` | 4452 px, 5 telas        | 8054 px, 10 telas             | nenhum |
| `model.html`  | 8099 px, 9 telas, igual | 12.638 px, 15 telas, igual    | nenhum |

No Investors, 22 das 24 telas ficaram idênticas às de antes por SHA-256. As
duas que mudaram, `desktop-08` e `mobile-13`, são as do link; a imagem da
diferença mostra o sublinhado de "At the end of 2035" e, no desktop, um glifo
redesenhado na mesma linha, sem mudar quebra nem altura. As outras páginas não
foram tocadas: só `model.html` mudou em `pranchas/`, além da carta nova, e o
`base.css` ficou igual, por isso a tabela de hashes do portal, em
`07-portal-no-site.md`, continua válida.

**A revisão de prancha:**

1. Captura: sem aviso nos dois tamanhos; as 15 telas vistas. A primeira
   captura acusou rolagem horizontal em 390 px, 395 px de conteúdo: a `.dia`
   não quebra, e "February 2036" não cabia em duas colunas. No celular, as
   datas passaram a uma coluna.
2. Cânone: um script tirou o texto visível da carta e procurou cada frase no
   cânone. De 111 pedaços, seis não bateram letra a letra, todos por forma: a
   maiúscula de "Constant 2026 reais", o separador "·" no lugar da vírgula nas
   quatro datas e uma quebra de linha do cânone que o script cortou. As contas
   são as da tabela da Etapa 2.
3. Ficção honesta: nenhuma empresa real; a ANEEL e a REN 1.000 aparecem como
   regra, e os municípios como lugar. Brookfield e Ørsted não aparecem em
   `pranchas/`.
4. Acabamento: sem placeholder; os nove links da carta e os 21 do Investors
   conferidos pela captura; "Investors page" e "Capacity Map" não quebram.
5. Sistema visual: só componentes do GUIA, `.abre`, `.resumo`, `.cabeca`,
   `.painel`, `.escuro` e `.dia`; a lima só no quadrado do título, na marca e
   nas quatro datas de 2036.

