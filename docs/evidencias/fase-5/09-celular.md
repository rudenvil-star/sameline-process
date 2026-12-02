# Conferência em 390×844

Execução de `Prompts/fase-5-publicacao/09-celular.md`.

## Cabeçalho

| Campo   | Valor                                                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| IA      | Claude Code (Claude Opus 5.5), numa sessão, sem subagente                                                                              |
| Data    | 2026-12-02                                                                                                                             |
| Commit  | `208a2e6`, as seis páginas sem o portal                                                                                                |
| Scripts | `tmp/celular.mjs`, a conferência; `tmp/celular-nbsp.mjs`, a substituição; `tmp/celular-linhas.mjs`, as quebras de linha antes e depois |

## Telas e veredito

As 60 telas de celular foram vistas antes das correções. Depois, as quebras de linha de cada bloco foram comparadas por script em 390 e em 1440 px, e oito telas corrigidas foram vistas de novo: index 05, site 07 e 09, sell 02, model 07 e 14, story 01 e o desktop 04 do Site File.

| Página | Telas | Veredito antes                                                                              | Depois                                 |
| ------ | ----- | ------------------------------------------------------------------------------------------- | -------------------------------------- |
| index  | 8     | lê inteira; um título e uma citação com a palavra sozinha                                   | sem erro                               |
| map    | 9     | lê inteira; dois títulos                                                                    | sem erro; três detalhes                |
| site   | 12    | lê inteira; três números longe da unidade, dois títulos, duas citações, a legenda da planta | sem erro; um detalhe                   |
| sell   | 9     | lê inteira; "138 / kV" duas vezes, "art. / 139", um valor, dois títulos, uma citação        | sem erro; dois detalhes                |
| model  | 15    | lê inteira; sete números longe da unidade, dois títulos, a lista colada no fio              | sem erro; uma decisão, quatro detalhes |
| story  | 7     | lê inteira; uma data, dois títulos, uma citação                                             | sem erro                               |

## Defeitos

Telas no formato da tabela do prompt: "site 09" é `mobile-09.png` do Site File.

| Tela                                                                       | Defeito                                                                                                   | Severidade | Destino   | Correção                                                                                           |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------- | --------- | -------------------------------------------------------------------------------------------------- |
| site 02                                                                    | "July / 2031"                                                                                             | erro       | corrigido | `&nbsp;`                                                                                           |
| site 09                                                                    | "Aug to Oct / 2031"; o levantamento não viu, e o script só achou depois de estendido aos meses abreviados | erro       | corrigido | `&nbsp;`                                                                                           |
| site 10                                                                    | "69 / kV feeder"                                                                                          | erro       | corrigido | `&nbsp;`                                                                                           |
| sell 02 e 03                                                               | "138 / kV", duas vezes; "art. / 139"                                                                      | erro       | corrigido | `&nbsp;`                                                                                           |
| sell 06                                                                    | "R$ 12.3 / million"                                                                                       | erro       | corrigido | `&nbsp;`                                                                                           |
| model 04                                                                   | "In R$ / per kW."; novo                                                                                   | erro       | corrigido | `&nbsp;`                                                                                           |
| model 05, 06, 07, 08                                                       | "R$ 2,044 / per kW", "R$ 805 / million", "R$ 624 / million", "390 / MW", "6 / GW average"                 | erro       | corrigido | `&nbsp;`                                                                                           |
| model 14                                                                   | "June / 2028"; com ele junto, "October / 2031" passa a quebrar                                            | erro       | corrigido | `&nbsp;` em June; `.junto-celular`, só no celular, em October                                      |
| story 06                                                                   | "15 / March 2027"                                                                                         | erro       | corrigido | `&nbsp;`                                                                                           |
| só em 360 px                                                               | "February 2037", "34.8 MVA", "January 2033", "November 2028", "art. 140", "950 MW", "0.40 GW", "2.2 GW"   | erro       | corrigido | `&nbsp;`                                                                                           |
| index 04, map 03 e 07, site 05 e 10, sell 02 e 03, model 06 e 09, story 05 | os onze títulos do levantamento                                                                           | erro       | corrigido | `text-wrap: balance` nos `h1` e `h2`, no bloco de celular de `base.css`                            |
| sell 08, model 09                                                          | "Consolidating or / leaving", "Under a tenth of the / build": título de painel; novo                      | erro       | corrigido | a mesma regra, em `.painel > strong.largo`                                                         |
| index 07, site 11, sell 09, story 01                                       | as cinco citações do levantamento                                                                         | erro       | corrigido | `text-wrap: pretty` na `.citacao blockquote`, só no celular                                        |
| site 07                                                                    | item 5 da legenda volta para baixo do círculo; o desktop tinha o mesmo defeito                            | erro       | corrigido | recuo pendente na `.chave li`, em `base.css`                                                       |
| model 14                                                                   | o texto de cada item encosta no fio do seguinte                                                           | erro       | corrigido | `gap: var(--e-1)` na `.tentaram`, no celular: +16 px                                               |
| model 07 e 08                                                              | a fileira 80 · 14 · 8, com rótulos de três e quatro linhas                                                | decisão    | D1        | nenhuma                                                                                            |
| site 01, model 01                                                          | `h1` "Maracanaú / 01" e "Sell on / time"                                                                  | detalhe    | listado   | nenhuma                                                                                            |
| sell 08                                                                    | "Contract / Check" no parágrafo                                                                           | detalhe    | listado   | nenhuma                                                                                            |
| map 02 e 03                                                                | os quadrados de "Site size", de pouco contraste; a sigla do estado sozinha; "First open / date"           | detalhe    | listado   | nenhuma                                                                                            |
| model 11, 15                                                               | entradas do mesmo ano sem respiro; o texto do 37.3 em seis linhas                                         | detalhe    | listado   | nenhuma                                                                                            |
| sell, em 360 px                                                            | "R$ 384,000" entra 9 px no respiro do painel, sem cortar                                                  | detalhe    | listado   | nenhuma                                                                                            |
| model, desktop                                                             | "October / 2031" no parágrafo de Maracanaú 01; juntar acrescenta uma linha e uma tela                     | detalhe    | listado   | nenhuma                                                                                            |
| site 04, sell 06                                                           | "R$ 3,000 / per kW" e "R$ 51.2 / million", números de vitrine                                             | —          | rejeitado | juntos, passam da largura do painel; a unidade embaixo é a composição                              |
| index 05, site 06                                                          | `.recorte` com conteúdo maior que a caixa                                                                 | —          | rejeitado | é o corte deliberado da planta (`GUIA.md` › A planta de situação); os marcadores aparecem inteiros |
| model 08 e 09                                                              | "TAM", "SAM", "SOM" passam 11 a 17 px da coluna de 3,5rem                                                 | —          | rejeitado | ocupam o vão, sem encostar no valor                                                                |

O `&nbsp;` entrou em 199 pares do texto visível, não só nos 23 que quebravam: a quebra depende da largura, e 375, 393 e 412 px quebrariam outros. Ficaram de fora os dois números de vitrine e o "October 2031" do Investors. Trocando `&nbsp;` por espaço, o texto das seis páginas é idêntico ao do commit. `base.css` ganhou também o `text-size-adjust` na raiz, a única mudança sem defeito na captura.

No desktop, nove quebras mudaram, todas do mesmo defeito, sem mudar altura: "December / 2035" no Map; "34.8 / MVA", "October / 2031" e "Oct / 2031" no Site File; "R$ 0.6 / million", "1.27 / GW", "R$ 800 / per kW" e "15 / March" no Investors. A legenda da planta também ficou alinhada no desktop.

## Saída do script

Antes, no commit; depois, nas páginas corrigidas. "Separado" é número longe da unidade.

| Página | Antes, 390               | Antes, 360                 | Depois, 390                                     | Depois, 360                    |
| ------ | ------------------------ | -------------------------- | ----------------------------------------------- | ------------------------------ |
| index  | 0 separado; `.recorte`   | 0; `.recorte`              | `.recorte`                                      | `.recorte`                     |
| map    | 0                        | 1                          | nada                                            | nada                           |
| site   | 4; `.recorte` × 2        | 4; `.recorte` × 2          | "3,000 per kW"; `.recorte` × 2                  | "3,000 per kW"; `.recorte` × 2 |
| sell   | 5                        | 3; "R$ 384,000" transborda | "51.2 million"                                  | "51.2 million"; "R$ 384,000"   |
| model  | 7; TAM, SAM, SOM         | 4; TAM, SAM, SOM           | TAM, SAM, SOM                                   | TAM, SAM, SOM                  |
| story  | 1                        | 0                          | nada                                            | nada                           |
| total  | 42 achados, 29 separados |                            | 17 achados, 4 separados, todos rejeitados acima |                                |

Rolagem horizontal em 360×800: nenhuma, antes e depois. Texto cortado: só o `.recorte`.

## Alturas

| Página | Desktop antes | Desktop depois | Celular antes | Celular depois | Explicação                                      |
| ------ | ------------- | -------------- | ------------- | -------------- | ----------------------------------------------- |
| index  | 4064          | 4064           | 6258          | 6258           | —                                               |
| map    | 4103          | 4103           | 7055          | 7055           | —                                               |
| site   | 5393          | 5393           | 9466          | 9466           | —                                               |
| sell   | 4630          | 4630           | 7518          | 7518           | —                                               |
| model  | 8099          | 8099           | 12622         | 12638          | o respiro da lista; cabe em 15 telas, até 12660 |
| story  | 3921          | 3921           | 5299          | 5299           | —                                               |

A captura das seis páginas, depois: sem aviso; 60 telas de celular.

## O que não funcionou

- O `&nbsp;` em "October 2031" acrescentou uma linha e uma tela ao Investors no desktop. Sem ele, a quebra passou para o celular. Ficou o `span`, que só junta no celular.
- A primeira correção da legenda, em flex, mudou 3 px a altura do Site File. A segunda, com recuo, herdou o recuo negativo no círculo e jogou o número para fora dele; só a captura mostrou. O círculo zera o recuo.

## Decisões para o proprietário

**D1 — A fileira 80 · 14 · 8 do Investors.** No celular, os três números ficam lado a lado, com rótulos de até quatro linhas. Lê-se, nada corta.

| Opção                      | Efeito                                                                  |
| -------------------------- | ----------------------------------------------------------------------- |
| A. Manter (recomendada)    | nada muda; a Story já mostra os mesmos números em duas colunas          |
| B. Duas colunas no celular | rótulos de duas linhas; o Investors passa de 15 telas e a captura corta |
| C. Rótulo em `--t-pequeno` | rótulos de duas a três linhas; muda a tipografia do bloco só no celular |

Recomendo A: o defeito é de polimento, e o tempo vale mais no portal.

**Aceite:** em 02/12/2026, o proprietário escolheu A, a versão recomendada.
