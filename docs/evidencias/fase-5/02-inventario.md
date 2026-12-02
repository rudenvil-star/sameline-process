# Inventário da revisão cruzada — Fase 5

Gerado por `tmp/fatos.mjs`, a partir do texto visível que `tmp/inventario.mjs`
extrai das seis páginas: nós de texto, texto de SVG, `<title>`, `alt`,
`aria-label`, `title`, `data-rotulo` e o `content` do CSS, com as
entidades decodificadas. Um trecho é um bloco de texto entre tags que não são
de linha; cada um tem um código: H, Home; M, Capacity Map; S, Site File; P,
For plant owners; I, Investors; T, Story. Os trechos em si estão em
`tmp/inventario/<pagina>.txt`.

Estados: **igual**, no cânone com o mesmo valor; **conta**, sai de números do
cânone, refeita; **diverge**; **fora**; **rótulo**, trecho com número que não é
fato da ficção.

## Trechos com número, por página

| Página | Trechos visíveis | Com número | Com algarismo | Só por extenso | Ligados a um fato | Sem fato |
| --- | --- | --- | --- | --- | --- | --- |
| Home (`index.html`) | 76 | 42 | 38 | 4 | 42 | 0 |
| Capacity Map (`map.html`) | 213 | 113 | 109 | 4 | 113 | 0 |
| Site File (`site.html`) | 167 | 94 | 92 | 2 | 94 | 0 |
| For plant owners (`sell.html`) | 89 | 43 | 37 | 6 | 43 | 0 |
| Investors (`model.html`) | 198 | 134 | 125 | 9 | 134 | 0 |
| Story (`story.html`) | 72 | 38 | 31 | 7 | 38 | 0 |
| **Total** | **815** | **464** | | | **464** | **0** |

## Fatos por estado, em cada página

Um fato conta uma vez em cada página onde aparece. Os fatos sem número, na seção própria, não entram nesta conta.

| Página | igual | conta | diverge | fora | rótulo | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 23 | 2 | 0 | 0 | 2 | 27 |
| Capacity Map | 29 | 10 | 0 | 0 | 2 | 41 |
| Site File | 27 | 5 | 0 | 0 | 2 | 34 |
| For plant owners | 24 | 7 | 0 | 0 | 2 | 33 |
| Investors | 44 | 28 | 0 | 0 | 1 | 73 |
| Story | 21 | 0 | 0 | 0 | 0 | 21 |

## Os fatos

Uma linha por fato. A coluna Trechos tem todos os trechos ligados ao fato,
com e sem número.

| # | Fato | Páginas | Cânone | Estado | Trechos | Nota |
| --- | --- | --- | --- | --- | --- | --- |
| F01 | A data-base do site: o fim de 2035 | Home, Capacity Map, Site File, For plant owners, Investors, Story | Números de 2035 | igual | H017 H076 I172 I198 M016 M041 M091 M213 P089 S167 T028 T046 T072 |  |
| F02 | 560 MW entregues em 22 sítios desde 2031 | Home, Investors, Story | Números de 2035 | igual | H019 H020 I110 I131 I133 I168 T044 T045 |  |
| F03 | 390 MW em Bridge Lease, em 16 sítios | Home, Capacity Map, Investors | Números de 2035 | igual | H021 H022 I067 I070 I107 I111 I114 I119 M014 M015 M016 M085 M088 M091 M195 M197 |  |
| F04 | Sete regiões | Home, Capacity Map, Investors, Story | Lugares e datas › Mercados | igual | H023 I180 M016 M040 M196 T027 T050 |  |
| F05 | 8 distribuidoras com troca validada | Home, Investors, Story | Números de 2035 | igual | H024 I122 I176 T054 |  |
| F06 | 14 operadores de data center compradores | Home, Investors, Story | Números de 2035 | igual | H025 I121 T052 |  |
| F07 | 80 pessoas | Investors, Story | Números de 2035 | igual | I116 I120 T048 |  |
| F08 | Escritório de Fortaleza desde 2028 | Home, Capacity Map, Site File, For plant owners, Investors, Story | Lugares e datas | igual | H074 I196 M211 P087 S165 T033 T035 T070 |  |
| F09 | Escritório de Curitiba desde 2032 | Home, Capacity Map, Site File, For plant owners, Investors, Story | Lugares e datas | igual | H075 I197 M212 P088 S166 T040 T041 T071 |  |
| F10 | Fundação em São Paulo, em 15/03/2027, por Melon Dusk e Peter The'ill | Investors, Story | Lugares e datas; Por que só em 2035 | igual | I151 I153 T031 T032 T058 |  |
| F11 | Sede em São Paulo | Home, Capacity Map, Site File, For plant owners, Investors, Story | Lugares e datas | igual | H072 I194 M209 P085 S163 T068 |  |
| F12 | Oferta indicativa em dez dias úteis | Home, For plant owners | Produto › A jornada do vendedor | igual | H055 P015 P042 |  |
| F13 | Seis de cada dez sítios estudados param na pré-validação | Home, For plant owners | Produto › A jornada do vendedor; Números de 2035 (57 de 95) | conta | H056 P045 P064 | 57 ÷ 95 = 60% |
| F14 | Aluguel do Bridge Lease: 9% ao ano sobre o preço, pago por mês | Home, For plant owners, Investors | Produto; Modelo de negócio | igual | H057 I042 P017 P029 P049 P061 |  |
| F15 | Aviso de saída de 180 dias, o prazo da redução de demanda | Home, Capacity Map, For plant owners | Produto › A jornada do vendedor | igual | H058 M089 P019 P051 |  |
| F16 | 10% na reserva, devolvidos se a distribuidora recusar | Home, Capacity Map, Site File, Investors | Produto › A jornada do comprador | igual | H062 I035 M201 M203 S077 S138 S149 |  |
| F17 | 40% na validação | Home, Capacity Map, Investors, Site File | Produto › A jornada do comprador | igual | H063 I035 M204 S081 |  |
| F18 | 50% na troca de titular | Home, Capacity Map, Investors, Site File | Produto › A jornada do comprador | igual | H064 I035 M205 S085 |  |
| F19 | Desmonte e revisão da subestação em até 90 dias | Home | Produto › A jornada do comprador | igual | H064 |  |
| F20 | Obra de 18 a 24 meses | Home | Produto › A jornada do comprador | igual | H065 |  |
| F21 | Preço do sítio validado: R$ 3.000 por kW | Site File, Investors | Modelo de negócio | igual | I033 I047 I048 I055 I114 I115 I131 I134 S070 S088 |  |
| F22 | Compra a R$ 1.600 por kW, em média | For plant owners, Investors | Modelo de negócio › O custo | igual | I042 I047 I050 I055 I119 P047 |  |
| F23 | Aluguel de R$ 144 por kW ao ano | Investors | Modelo de negócio | conta | I040 I049 I114 | 9% × 1.600 = 144 |
| F24 | Contratos de 10 a 60 MW, em 69 ou 138 kV, só na distribuição | For plant owners, Investors | Público | igual | I129 I178 P025 P031 P075 P076 |  |
| F25 | Maracanaú 01, o primeiro sítio, na RM de Fortaleza | Site File, For plant owners, Investors, Story | Modelo de negócio › Um sítio completo | igual | I138 I155 I163 I185 I186 P053 S001 S011 S012 S071 S102 S110 S159 T034 T037 T039 |  |
| F26 | 32 MW de demanda contratada em 69 kV | Site File, For plant owners, Story | Um sítio completo | igual | P055 S018 S020 S034 S045 S088 S092 S150 T034 |  |
| F27 | Terreno de 14 ha | Site File | Um sítio completo | igual | S022 S053 S103 S121 |  |
| F28 | Fibra a 3 km | Site File | Um sítio completo | igual | S024 S059 |  |
| F29 | Subestação de 69/13,8 kV, 2 × 20 MVA = 40 MVA; 32 MW pedem 34,8 MVA com fator 0,92; 15% de folga | Site File | Um sítio completo › Ficha | conta | S042 S044 S045 S103 S120 | 32 ÷ 0,92 = 34,8; 40 ÷ 34,8 = 1,15 |
| F30 | Ramal de 1,2 km em 69 kV | Site File | Um sítio completo › Ficha | igual | S048 S103 S119 |  |
| F31 | Naves de 5,6 ha, 40% do terreno | Site File | Um sítio completo › Ficha | conta | S055 S103 S122 | 5,6 ÷ 14 = 40% |
| F32 | Contract Check em 03/2028 | Site File, For plant owners | Um sítio completo | igual | P055 S125 S132 |  |
| F33 | Pré-validação em 06/2028 | Site File, Investors | Um sítio completo | igual | I186 S064 S093 S133 |  |
| F34 | Bridge Lease e compromisso de troca assinados em 11/2028 | Site File, For plant owners, Investors, Story | Um sítio completo; Por que só em 2035 | igual | I138 I154 I155 P054 P055 P056 P060 P080 S094 S135 S156 S157 T033 T034 |  |
| F35 | A fábrica opera sob Bridge Lease por 32 meses; aluguel de 12/2028 a 07/2031 | Site File, For plant owners | Um sítio completo | conta | P061 S012 S126 S136 S137 | de 11/2028 a 07/2031, 32 meses; aluguel de 12/2028 a 07/2031, 32 meses |
| F36 | Um cluster de treinamento reserva em 09/2030 | Site File | Um sítio completo | igual | S138 S149 |  |
| F37 | A distribuidora recusa a carga de treinamento em 02/2031 | Site File | Um sítio completo | igual | S095 S139 S150 |  |
| F38 | A Carnaúba Compute reserva em 04/2031 | Site File | Um sítio completo | igual | S078 S140 S151 |  |
| F39 | Validação formal em 05/2031 | Site File | Um sítio completo | igual | S066 S141 |  |
| F40 | A distribuidora aprova a carga em 06/2031 | Site File | Um sítio completo | igual | S068 S082 S096 S142 |  |
| F41 | Troca de titular de Maracanaú 01 em 07/2031, a primeira | Site File, For plant owners, Investors, Story | Um sítio completo; Lugares e datas | igual | I162 I163 P054 P055 P056 P062 S016 S029 S035 S037 S086 S097 S101 S109 S127 S137 S144 S148 S152 S157 S159 T038 T039 |  |
| F42 | Desmonte das naves e revisão da subestação de 08 a 10/2031 | Site File, Investors | Um sítio completo | igual | I186 S056 S122 S145 |  |
| F43 | O data center liga em 01/2033, 18 meses depois do handover | Site File | Um sítio completo | conta | S109 S123 S125 S126 S146 | 07/2031 a 01/2033 = 18 meses |
| F44 | Parcelas de Maracanaú 01: 9,6 + 38,4 + 48,0 = 96,0 (R$ mi) | Site File | Um sítio completo › Ficha | conta | S071 S075 S079 S083 S087 S088 S089 S090 | 32.000 kW × R$ 3.000 = R$ 96,0 mi; 10%, 40% e 50% |
| F45 | R$ 51,2 mi pagos na assinatura | For plant owners | Um sítio completo | conta | P060 P061 | 32.000 kW × R$ 1.600 |
| F46 | Aluguel de R$ 384 mil por mês, R$ 12,3 mi em 32 meses | For plant owners | Um sítio completo | conta | P061 | 9% × 51,2 ÷ 12 = 0,384; × 32 = 12,29 |
| F47 | Resultado: 108,3 entram, 65,4 saem, 42,9 de lucro em 41 meses (06/2028 a 10/2031) | Investors | Um sítio completo | conta | I186 I187 | 12,3 + 9,6 + 38,4 + 48,0 = 108,3; 0,4 + 51,2 + 0,8 + 3,4 + 0,6 + 9,0 = 65,4 |
| F48 | TIR de 28% ao ano | Investors | Um sítio completo | conta | I188 | fluxo mensal: 27,6% ao ano |
| F49 | Com dívida: 60% da compra, 30,7 a 7% ao ano, juros de 5,6, lucro de 37,3, TIR do capital próprio de 50% | Investors | Um sítio completo | conta | I189 I190 | juros 5,56; TIR do capital próprio 50,3% |
| F50 | Citação de Sérgio Benevides, CFO da Fiação Jacaúna | Site File, For plant owners | Pessoas fictícias | igual | P080 P081 S156 S157 |  |
| F51 | Citação de Renata Okubo, diretora de infraestrutura da Carnaúba Compute | Home, Site File | Pessoas fictícias | igual | H067 H068 S158 S159 |  |
| F52 | Carnaúba Compute, operadora de inferência de Fortaleza; Fiação Jacaúna | Home, Site File, For plant owners, Investors, Story | Pessoas fictícias | igual | H068 I163 P055 P062 P081 S012 S036 S038 S097 S101 S109 S111 S132 S140 S151 S157 S159 T039 |  |
| F53 | Carga de treinamento oscila em segundos e costuma ser recusada em ramal de 69 kV | Site File | Produto › Por trás `[premissa]` | igual | S150 |  |
| F54 | As 16 entregas caem de 2036 a 2038 | Capacity Map, Investors | Sítios em Bridge Lease no fim de 2035 | igual | I070 M014 |  |
| F55 | Greater Fortaleza: 2 sítios, 1 aberto, 44 MW, primeira data aberta 05/2037 | Capacity Map | Sítios em Bridge Lease › As contas | conta | M020 M023 M048 M049 M050 M051 | 26 + 18 = 44 |
| F56 | Greater Recife: 2 sítios, 1 aberto, 52 MW, 08/2037 | Capacity Map | idem | conta | M020 M025 M053 M054 M055 M056 | 24 + 28 = 52 |
| F57 | Greater Salvador: 3 sítios, 2 abertos, 75 MW, 11/2037 | Capacity Map | idem | conta | M020 M027 M058 M059 M060 M061 | 30 + 21 + 24 = 75 |
| F58 | Goiânia–Anápolis: 3 sítios, 3 abertos, 70 MW, 03/2037 | Capacity Map | idem | conta | M020 M029 M063 M064 M065 M066 | 24 + 21 + 25 = 70 |
| F59 | Greater Vitória: 2 sítios, 2 abertos, 46 MW, 06/2037 | Capacity Map | idem | conta | M020 M031 M068 M069 M070 M071 | 16 + 30 = 46 |
| F60 | Inland São Paulo: 2 sítios, 2 abertos, 55 MW, 02/2037 | Capacity Map | idem | conta | M020 M033 M073 M074 M075 M076 | 34 + 21 = 55 |
| F61 | Greater Curitiba: 2 sítios, 1 aberto, 48 MW, 10/2037 | Capacity Map | idem | conta | M020 M035 M078 M079 M080 M081 | 18 + 30 = 48 |
| F62 | Total por região: 16 sítios, 12 abertos, 390 MW, primeira data aberta 02/2037 | Capacity Map | idem | conta | M083 M084 M086 | 2+2+3+3+2+2+2 = 16; 1+1+2+3+2+2+1 = 12; soma dos MW = 390 |
| F63 | Tamanho dos sítios: de 16 a 34 MW | Capacity Map | Sítios em Bridge Lease › As contas, Tamanho | igual | M037 M038 M039 |  |
| F64 | 4 validados e 12 abertos; 2 datas confirmadas e 14 planejadas | Capacity Map | Sítios em Bridge Lease › As contas | conta | M198 M199 | 4 + 12 = 16; 2 + 14 = 16 |
| F65 | Primeira data aberta em 02/2037, 14 meses depois de 12/2035, o prazo médio da reserva à troca | Capacity Map | Sítios em Bridge Lease › As contas; Números de 2035 | conta | M089 | 12/2035 a 02/2037 = 14 meses |
| F66 | Eixo do calendário: meses desde 01/2036, de 2036 a 2038 | Capacity Map | Sítios em Bridge Lease | igual | M098 |  |
| F67 | Maracanaú 02, Greater Fortaleza: 26 MW, entrega 02/2036, validado, confirmada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M099 M100 M102 |  |
| F68 | Cabo de Santo Agostinho 02, Greater Recife: 24 MW, entrega 04/2036, validado, confirmada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M105 M106 M108 |  |
| F69 | São José dos Pinhais 01, Greater Curitiba: 18 MW, entrega 07/2036, validado, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M111 M112 M114 |  |
| F70 | Camaçari 03, Greater Salvador: 30 MW, entrega 10/2036, validado, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M117 M118 M120 |  |
| F71 | Sumaré 01, Inland São Paulo: 34 MW, entrega 02/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M123 M124 M126 |  |
| F72 | Anápolis 02, Goiânia–Anápolis: 24 MW, entrega 03/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M129 M130 M132 |  |
| F73 | Horizonte 01, Greater Fortaleza: 18 MW, entrega 05/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M135 M136 M138 |  |
| F74 | Serra 02, Greater Vitória: 16 MW, entrega 06/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M141 M142 M144 |  |
| F75 | Igarassu 01, Greater Recife: 28 MW, entrega 08/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M147 M148 M150 |  |
| F76 | Campo Largo 01, Greater Curitiba: 30 MW, entrega 10/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M153 M154 M156 |  |
| F77 | Simões Filho 01, Greater Salvador: 21 MW, entrega 11/2037, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M159 M160 M162 |  |
| F78 | Senador Canedo 01, Goiânia–Anápolis: 21 MW, entrega 01/2038, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M165 M166 M168 |  |
| F79 | Dias d'Ávila 01, Greater Salvador: 24 MW, entrega 03/2038, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M171 M172 M174 |  |
| F80 | Aparecida de Goiânia 01, Goiânia–Anápolis: 25 MW, entrega 05/2038, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M177 M178 M180 |  |
| F81 | Cariacica 01, Greater Vitória: 30 MW, entrega 08/2038, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M183 M184 M186 |  |
| F82 | Sorocaba 02, Inland São Paulo: 21 MW, entrega 10/2038, aberto, planejada | Capacity Map | Sítios em Bridge Lease no fim de 2035 | igual | M189 M190 M192 |  |
| F83 | Receita de 2035: R$ 536 mi, 480 de vendas e 56 de aluguel | Investors | Números de 2035 | conta | I014 I015 I114 | 160.000 × 3.000 = 480; 390.000 × 144 = 56,2 |
| F84 | EBITDA de 2035: R$ 161 mi, 30% da receita; despesas de 48 = 80 × 0,6 | Investors | Números de 2035 | conta | I016 I017 I116 | 153 + 56 − 48 = 161; 161 ÷ 536 = 30,0% |
| F85 | Resultado depois dos juros: R$ 135 mi; juros de 26 = 7% × 374 | Investors | Números de 2035 | conta | I018 I019 I117 I118 | 7% × 374 = 26,2; 161 − 26 = 135 |
| F86 | Valores em reais constantes de 2026 | Investors | Convenções | igual | I020 I112 |  |
| F87 | Margem por kW: 3.000 + 432 − 1.600 − 300 − 24 − 120 = 1.388, 46% do preço | Investors | Modelo de negócio › O custo | conta | I044 I045 I046 I047 I048 I049 I050 I051 I052 I053 I054 I055 | custo 2.044; 1.388 ÷ 3.000 = 46,3% |
| F88 | Estudos recusados: 57 sítios a R$ 0,4 mi sobre 950 MW = R$ 24 por kW | For plant owners, Investors | Modelo de negócio › O custo | conta | I052 P069 | 22,8 mi ÷ 950.000 kW = 24 |
| F89 | Margem bruta das vendas de 2035: R$ 153 mi, 32% | Investors | Números de 2035 | conta | I055 I115 | 160.000 × 956 = 153,0; 153 ÷ 480 = 31,9% |
| F90 | Oito anos de Bridge Leases, de 2028 a 2035 | Investors | Lugares e datas › Por ano | conta | I057 | 2028 a 2035 |
| F91 | 2028: 3 · 78 assinados, — entregues, 3 · 78 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I060 I068 I076 I077 I078 I079 | assinados menos trocas, acumulado |
| F92 | 2029: 5 · 121 assinados, — entregues, 8 · 199 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I061 I068 I080 I081 I082 I083 | assinados menos trocas, acumulado |
| F93 | 2030: 6 · 152 assinados, — entregues, 14 · 351 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I062 I068 I084 I085 I086 I087 | assinados menos trocas, acumulado |
| F94 | 2031: 6 · 149 assinados, 2 · 54 entregues, 18 · 446 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I063 I068 I088 I089 I090 I091 | assinados menos trocas, acumulado |
| F95 | 2032: 5 · 128 assinados, 3 · 71 entregues, 20 · 503 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I064 I068 I092 I093 I094 I095 | assinados menos trocas, acumulado |
| F96 | 2033: 5 · 122 assinados, 5 · 128 entregues, 20 · 497 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I065 I068 I096 I097 I098 I099 | assinados menos trocas, acumulado |
| F97 | 2034: 4 · 100 assinados, 6 · 147 entregues, 18 · 450 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I066 I068 I100 I101 I102 I103 | assinados menos trocas, acumulado |
| F98 | 2035: 4 · 100 assinados, 6 · 160 entregues, 16 · 390 em Bridge Lease no fim do ano | Investors | Lugares e datas › Por ano | conta | I059 I067 I068 I104 I105 I106 I107 | assinados menos trocas, acumulado |
| F99 | Total de 2028 a 2035: 38 · 950 assinados, 22 · 560 entregues, 16 · 390 em Bridge Lease | Investors | Lugares e datas › Por ano | conta | I109 I110 I111 | somas das colunas |
| F100 | Pico em 2032: 503 MW em 20 sítios, R$ 805 mi, 483 de dívida e 322 de capital próprio | Investors | Modelo de negócio › O financiamento | conta | I069 | 503.000 × 1.600 = 804,8; 60% = 482,9 |
| F101 | Fim de 2035: R$ 624 mi de capital nos 16 sítios; dívida de 374, 60% | Investors | Números de 2035 | conta | I070 I119 | 390.000 × 1.600 = 624; 60% = 374,4 |
| F102 | Fator de carga de 0,85, premissa | Investors | Mercado › TAM, SAM e SOM | igual | I125 I127 |  |
| F103 | TAM: 6,66 GW, R$ 20,0 bi (6 GW ÷ 0,85 = 7,06, menos 0,40 de 2026) | Investors | Mercado › TAM, SAM e SOM | conta | I126 I127 | 7,059 − 0,403 = 6,656; × 3.000 = 19,97 bi |
| F104 | SAM: 2,33 GW, R$ 7,0 bi, 35% do TAM | Investors | Mercado › TAM, SAM e SOM | conta | I128 I129 | 0,35 × 6,66 = 2,331 |
| F105 | SOM: 0,56 GW, R$ 1,68 bi, o entregue de 2031 a 2035 | Investors | Mercado › TAM, SAM e SOM | conta | I130 I131 | 560.000 × 3.000 = 1,68 bi |
| F106 | 24% do SAM, um de cada quatro MW | Investors | Mercado › TAM, SAM e SOM | conta | I124 I125 I132 | 0,56 ÷ 2,33 = 24,0% |
| F107 | Cenário baixo: PDE 2036, 3,42 GW médios, SAM de 1,27 GW, 44% | Investors | Mercado › TAM, SAM e SOM | conta | I133 | 30 TWh ÷ 8.760 h = 3,42; SAM 1,27; 0,56 ÷ 1,27 = 44,1% |
| F108 | A tomada é de 4,7% a 9,3% da obra: US$ 10,75 por watt em SP, 2026 (Bloomberg Línea); câmbio de 4,50 a 6,00; PUE de 1,0 a 1,5 | Investors | Mercado › TAM, SAM e SOM; O problema em 2035; Fontes | conta | I134 | 3.000 ÷ 64.500 = 4,65%; 3.000 ÷ 32.250 = 9,30% |
| F109 | Quatro coisas só coincidem nos anos 2030; gatilho de 2029 a 2033; primeiro Bridge Lease em 2028, antes do primeiro corte | Investors | Por que só em 2035 | igual | I136 I137 I138 |  |
| F110 | REN ANEEL 1.000, de 2021, art. 139: no grupo A, o contrato muda de titular nas mesmas condições, com acordo dos dois consumidores | Home, For plant owners, Investors, Story | Por que só em 2035; Produto | igual | H026 H028 H029 H030 I140 I141 P031 T019 | conferido no texto oficial |
| F111 | EC 132, de 2023: o ICMS cai a 9/10, 8/10, 7/10 e 6/10 de 2029 a 2032 e acaba em 2033; ADCT, arts. 128 e 129 | Home, For plant owners, Investors, Story | Por que só em 2035 | igual | H031 H032 H033 I142 I143 I156 I157 I164 I165 P070 T020 T036 T037 T042 T043 |  |
| F112 | Pedidos de conexão de data centers à transmissão: 26,2 GW em 11/2025 (Cenário Energia, opinião) | Investors | Por que só em 2035; Fontes | igual | I144 I145 |  |
| F113 | Decreto 12.772/2025: acesso à transmissão por temporadas | Investors | Por que só em 2035; Fontes | igual | I146 |  |
| F114 | A projeção de 2030 sobe 2,2 GW em quatro meses, a 5,6 GW (Agência iNFRA) | Investors | Por que só em 2035; Mercado | igual | I147 I148 |  |
| F115 | Primeira disputa, em 06/10/2026: 451 MW por 228 MW em SP, lances de cerca de R$ 800 por kW (eixos) | Investors | Por que só em 2035; O problema em 2035; Fontes | igual | I043 I149 | a nota de Who pays não tinha fonte; corrigida |
| F116 | PDE 2036: de 3 TWh em 2026 a 30 TWh em 2036 (eixos) | Investors | Por que só em 2035; Mercado | igual | I150 |  |
| F117 | 2027: duas temporadas de acesso por ano, agendado (eixos) | Investors | Por que só em 2035 | igual | I152 |  |
| F118 | 2029–34: parte das plantas do incentivo fecha ou se consolida, premissa | Investors | Por que só em 2035; Mercado › A oferta | igual | I158 I159 |  |
| F119 | 2030–35: a inferência roda perto de quem a usa, premissa | Investors | Por que só em 2035 | igual | I160 I161 |  |
| F120 | 2035: a carga de data centers do país chega a 6 GW médios, premissa | Investors | Mercado › A demanda | igual | I127 I166 I167 |  |
| F121 | Quem precisa de dezenas de MW antes de 2039 compra da Sameline ou espera a obra | Investors | Por que ela dominou | igual | I172 |  |
| F122 | 31 validações pedidas a oito distribuidoras desde 2030, 26 aprovadas | Investors | Por que ela dominou; Números de 2035 | igual | I176 |  |
| F123 | 1.300 Contract Checks desde 2028 | For plant owners, Investors | Números de 2035 | igual | I178 P063 P065 P066 |  |
| F124 | Três anos de imobilização: aluguel e carregamento por três anos; o operador não quer ser senhorio por três anos | Investors | Modelo de negócio › O custo; Por que ela dominou | igual | I046 I047 I049 I053 I055 I174 |  |
| F125 | Dois pagadores por sítio; a distribuidora não paga nem recebe | Investors | Público | igual | I023 |  |
| F126 | REN 1.000, art. 155: reduzir a demanda pede 180 dias de aviso | For plant owners | O problema em 2035 | igual | P024 | conferido no texto oficial |
| F127 | REN 1.000, arts. 140, § 7º, e 142, I: encerrar antes custa 6 meses de demanda em 69 ou 138 kV | For plant owners | O problema em 2035 | igual | P025 | conferido no texto oficial; o mínimo da alínea b saiu da página e do cânone (D2, aceita) |
| F128 | REN 1.000, art. 140, § 9º: contrato encerrado deixa a instalação desativada | For plant owners | O problema em 2035 | igual | P026 | conferido no texto oficial |
| F129 | 38 sítios comprados de 95 estudados; 57 recusados | For plant owners | Números de 2035 | conta | P067 P069 | 95 − 38 = 57 |
| F130 | 33 de 38 plantas de estados com incentivo de ICMS; 5 do interior de São Paulo | For plant owners | Mercado › A oferta | conta | P070 P071 | 33 + 5 = 38 |
| F131 | A jornada do vendedor tem quatro passos; quatro critérios para vender | For plant owners | Produto › A jornada do vendedor; Público | igual | P033 P074 |  |
| F132 | Duas saídas: sozinho ou com a Sameline | For plant owners | O problema em 2035 | igual | P021 |  |
| F133 | A origem: em 2026, uma fábrica de 30 MW encerra o contrato; meses depois, um data center a três quilômetros recebe quatro anos de obra | Story | Pessoas fictícias › A origem | igual | T015 T016 T017 T018 T022 T023 T024 T025 T029 T030 |  |
| F134 | Melon Dusk: engenheira eletricista de Fortaleza, 11 anos em estudos de conexão numa distribuidora do Nordeste | Story | Pessoas fictícias | igual | T061 |  |
| F135 | Peter The'ill: 9 anos num fundo de infraestrutura; desenhou o Bridge Lease | Story | Pessoas fictícias | igual | T064 |  |
| F136 | A Story vai de 2026 a 2035, de um sítio a sete regiões | Story | Por que só em 2035; Lugares e datas | igual | T026 T028 |  |
| F137 | Da decisão à energia: 42 a 60 meses pela rede; 32 a 38 num sítio validado | Home | O problema em 2035; Números de 2035 | conta | H034 H035 | 14 + 18 = 32; 14 + 24 = 38 |
| F138 | Faixa da Home de 2021 a 2035 | Home | Por que só em 2035 | igual | H026 |  |
| F139 | Dois lados, uma data: comprador e vendedor no mesmo sítio, no mesmo dia | Home | Público; Produto | igual | H039 H048 |  |
| R1 | Número de legenda dos desenhos e de passo das jornadas | Home, Capacity Map, For plant owners, Site File | — | rótulo | H043 H044 H045 H046 H047 H055 H056 H057 H058 H060 H061 H062 H063 H064 H065 M203 M204 P035 P043 P046 P050 S104 S105 S106 S107 S108 S112 S113 S114 S115 S116 |  |
| R2 | Rótulo do desenho, eixo de anos ou título de seção, sem valor | Home, Site File, Capacity Map, Investors, For plant owners | — | rótulo | H049 H050 H051 H052 H053 I184 M046 P057 P058 S118 S128 S129 |  |

## Fatos sem número

O script não acha nomes nem citações. Estes foram lidos nas seis listas de
trechos, um a um.

| Fato | Páginas | Cânone | Estado |
| --- | --- | --- | --- |
| Sameline e o slogan "Your power has a date." | todas | Nome e marca | igual |
| Nomes de produto: Validated capacity, Capacity Map, Site File, Reservation, Validation, Handover, Contract Check e Bridge Lease; e os passos Pre-validation, Exit e The build | todas | Produto | igual; "Site Files", no menu, é o plural do produto |
| Melon Dusk, co-founder and CEO; Peter The'ill, co-founder and CFO | Story | Pessoas fictícias | igual; paródia deliberada, fora do escopo |
| Sérgio Benevides, CFO, Fiação Jacaúna; Renata Okubo, Director of Infrastructure, Carnaúba Compute | Home, Site File, For plant owners | Pessoas fictícias, buscados na web em 29/11/2026 | igual |
| Citação de Melon Dusk: "We don't sell land. We sell the date the power comes on." | Story | Pessoas fictícias › Citações | igual, letra por letra; o site usa o apóstrofo tipográfico |
| As sete regiões em inglês e os estados: Validated for a buyer, Open for reservation, Confirmed, Planned, e o "Date: " do CSS | Capacity Map | Sítios em Bridge Lease › No site, em inglês | igual |
| "The local utility", sem nome de distribuidora | Capacity Map, Site File, For plant owners, Investors, Story | Sítios em Bridge Lease › Fora da lista, de propósito | igual |
| A distribuidora valida a carga e troca o titular; não paga nem recebe | Home, Investors | Público | igual |
| As cláusulas do Bridge Lease: compromisso de troca, procuração e direito de pagar a demanda | For plant owners | Produto › A jornada do vendedor | igual |
| A pré-validação vale para inferência até a demanda contratada | Capacity Map, Site File, For plant owners | Produto › Por trás `[premissa]` | igual |
| Só distribuição; nada na rede básica | For plant owners | Lugares e datas › Mercados | igual |
| Quem tentou competir: operadores, fundos e as temporadas | Investors | Por que ela dominou | igual |
| Fontes nomeadas: ANEEL, Bloomberg Línea, eixos, Agência iNFRA, Cenário Energia | Home, For plant owners, Investors, Story | Fontes | igual; instituições reais só como fonte |
| Lugares reais: os municípios dos sítios, Fortaleza, Curitiba, São Paulo, Maracanaú, o Nordeste, a foz do Amazonas, o Rio Grande do Sul, o Atlântico | todas | Sítios em Bridge Lease › Fora da lista, de propósito | contexto |

## Cada trecho com número e o seu fato

### Home — 42 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| H017 | At the end of 2035 | F01 |
| H019 | 560 MW | F02 |
| H020 | delivered across 22 sites since 2031 | F02 |
| H021 | 390 MW | F03 |
| H022 | in Bridge Lease across 16 sites | F03 |
| H023 | 7regions | F04 |
| H024 | 8distribution utilities with a validated transfer | F05 |
| H025 | 14data center operators as buyers | F06 |
| H026 | 2021 to 2035 | F110 F138 |
| H028 | 2021 | F110 |
| H030 | ANEEL Normative Resolution 1,000 | F110 |
| H031 | 2029 to 2033 | F111 |
| H032 | The state ICMS tax falls a tenth a year, then ends. Plants built for its incentives lose their reason to stay. | F111 |
| H033 | Constitutional Amendment 132 | F111 |
| H034 | 2035 | F137 |
| H035 | From decision to power, you wait 42 to 60 months for the grid. On a validated site, 32 to 38. | F137 |
| H039 | Two sides. One date. | F139 |
| H043 | 1 | R1 |
| H044 | 2 | R1 |
| H045 | 3 | R1 |
| H046 | 4 | R1 |
| H047 | 5 | R1 |
| H048 | Where the two sides meet: one site, before and after handover. The grid line, the feeder and the substation stay; the plant gives way to the hall. | F139 |
| H049 | 1Grid line | R2 |
| H050 | 2Feeder, the connection that changes holder | R2 |
| H051 | 3Substation | R2 |
| H052 | 4Plant, until handover | R2 |
| H053 | 5Hall, after handover | R2 |
| H055 | 01Contract CheckTell us your utility, voltage, demand, contract term and when you plan to leave. You get an indicative offer in ten business days. | F12 R1 |
| H056 | 02Pre-validationOur engineers study the substation, the feeder and the fiber, and consult the utility. Six in ten sites stop here. | F13 R1 |
| H057 | 03Bridge LeaseWe buy the property and your place in the contract, then lease them back. You keep running, keep the contract in your name, and pay 9% a year on the price until you leave. | F14 R1 |
| H058 | 04ExitGive us 180 days’ notice of your exit date, the same notice a demand reduction takes. | F15 R1 |
| H060 | 01Capacity MapSee validated megawatts by metropolis, with a delivery date on every site. | R1 |
| H061 | 02Site FileOpen the contract, substation, land, fiber, validation status, timeline and price. | R1 |
| H062 | 03ReservationPay 10% of the price. It comes back if the utility rejects your load. | F16 R1 |
| H063 | 04ValidationWe take your load profile to the utility. Once approved, the site is validated and you pay 40% more. | F17 R1 |
| H064 | 05HandoverOn the exit day, the utility switches the holder to you. You pay the last 50% and get the land; we clear the sheds and service the substation within 90 days. | F18 F19 R1 |
| H065 | 06The buildBuild in 18 to 24 months, with the connection already in your name. | F20 R1 |
| H067 | “We built the hall in eighteen months. When it was done, the power was already there, under our name.” | F51 |
| H074 | Fortaleza, since 2028 | F08 |
| H075 | Curitiba, since 2032 | F09 |
| H076 | © 2035 Sameline | F01 |

### Capacity Map — 113 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| M014 | Sixteen running plants will hand over their grid connections between 2036 and 2038. Pick the month you need. Then pick the site. | F03 F54 |
| M015 | 390 MW | F03 |
| M016 | in 16 sites across 7 regions, as of December 2035 | F01 F03 F04 |
| M020 | The coastline and state borders of eastern Brazil, from the mouth of the Amazon to Rio Grande do Sul. Each site is a square sized by its megawatts, grouped by region. From north to south: Greater Fortaleza, 44 MW in 2 sites; Greater Recife, 52 MW in 2 sites; Greater Salvador, 75 MW in 3 sites; Goiânia–Anápolis, 70 MW in 3 sites; Greater Vitória, 46 MW in 2 sites; Inland São Paulo, 55 MW in 2 sites; Greater Curitiba, 48 MW in 2 sites. Hollow squares are validated for a buyer; filled squares are open for reservation. | F55 F56 F57 F58 F59 F60 F61 |
| M023 | 44 MW | F55 |
| M025 | 52 MW | F56 |
| M027 | 75 MW | F57 |
| M029 | 70 MW | F58 |
| M031 | 46 MW | F59 |
| M033 | 55 MW | F60 |
| M035 | 48 MW | F61 |
| M037 | 16 MW | F63 |
| M038 | 34 MW | F63 |
| M039 | Open for reservation Validated for a buyer One square per site, sized by MW | F63 |
| M040 | Every site is a running plant, connected to the local utility’s distribution grid in one of seven regions. The connection is live. Only the holder will change. | F04 |
| M041 | Sites and megawatts in Bridge Lease by region, as of December 2035 | F01 |
| M046 | First open date | R2 |
| M048 | 2 | F55 |
| M049 | 1 | F55 |
| M050 | 44 | F55 |
| M051 | May 2037 | F55 |
| M053 | 2 | F56 |
| M054 | 1 | F56 |
| M055 | 52 | F56 |
| M056 | Aug 2037 | F56 |
| M058 | 3 | F57 |
| M059 | 2 | F57 |
| M060 | 75 | F57 |
| M061 | Nov 2037 | F57 |
| M063 | 3 | F58 |
| M064 | 3 | F58 |
| M065 | 70 | F58 |
| M066 | Mar 2037 | F58 |
| M068 | 2 | F59 |
| M069 | 2 | F59 |
| M070 | 46 | F59 |
| M071 | Jun 2037 | F59 |
| M073 | 2 | F60 |
| M074 | 2 | F60 |
| M075 | 55 | F60 |
| M076 | Feb 2037 | F60 |
| M078 | 2 | F61 |
| M079 | 1 | F61 |
| M080 | 48 | F61 |
| M081 | Oct 2037 | F61 |
| M083 | 16 | F62 |
| M084 | 12 | F62 |
| M085 | 390 | F03 |
| M086 | Feb 2037 | F62 |
| M088 | Sixteen dates, in order. | F03 |
| M089 | The delivery date is the day the plant leaves and the local utility switches the holder to you. It turns confirmed when the plant gives its 180-day exit notice; until then, it is planned. Everything delivering in 2036 is already validated for a buyer. The first open date is February 2037, 14 months out: the average time from reservation to handover. | F15 F65 |
| M091 | 16 sites in Bridge Lease, by delivery date, as of December 2035. | F01 F03 |
| M098 | Months from January 2036203620372038 | F66 |
| M099 | Feb 2036 | F67 |
| M100 | Maracanaú 02 | F67 |
| M102 | 26 MW | F67 |
| M105 | Apr 2036 | F68 |
| M106 | Cabo de Santo Agostinho 02 | F68 |
| M108 | 24 MW | F68 |
| M111 | Jul 2036 | F69 |
| M112 | São José dos Pinhais 01 | F69 |
| M114 | 18 MW | F69 |
| M117 | Oct 2036 | F70 |
| M118 | Camaçari 03 | F70 |
| M120 | 30 MW | F70 |
| M123 | Feb 2037 | F71 |
| M124 | Sumaré 01 | F71 |
| M126 | 34 MW | F71 |
| M129 | Mar 2037 | F72 |
| M130 | Anápolis 02 | F72 |
| M132 | 24 MW | F72 |
| M135 | May 2037 | F73 |
| M136 | Horizonte 01 | F73 |
| M138 | 18 MW | F73 |
| M141 | Jun 2037 | F74 |
| M142 | Serra 02 | F74 |
| M144 | 16 MW | F74 |
| M147 | Aug 2037 | F75 |
| M148 | Igarassu 01 | F75 |
| M150 | 28 MW | F75 |
| M153 | Oct 2037 | F76 |
| M154 | Campo Largo 01 | F76 |
| M156 | 30 MW | F76 |
| M159 | Nov 2037 | F77 |
| M160 | Simões Filho 01 | F77 |
| M162 | 21 MW | F77 |
| M165 | Jan 2038 | F78 |
| M166 | Senador Canedo 01 | F78 |
| M168 | 21 MW | F78 |
| M171 | Mar 2038 | F79 |
| M172 | Dias d’Ávila 01 | F79 |
| M174 | 24 MW | F79 |
| M177 | May 2038 | F80 |
| M178 | Aparecida de Goiânia 01 | F80 |
| M180 | 25 MW | F80 |
| M183 | Aug 2038 | F81 |
| M184 | Cariacica 01 | F81 |
| M186 | 30 MW | F81 |
| M189 | Oct 2038 | F82 |
| M190 | Sorocaba 02 | F82 |
| M192 | 21 MW | F82 |
| M195 | 16 sites | F03 |
| M196 | 7 regions | F04 |
| M197 | 390 MW | F03 |
| M198 | 4 validated, 12 open | F64 |
| M199 | 2 confirmed, 14 planned | F64 |
| M201 | Hold a date with 10%. | F16 |
| M203 | 03Reservation10%Pay 10% of the price. It comes back if the utility rejects your load. | F16 R1 |
| M204 | 04Validation40%We take your load profile to the utility. Once approved, the site is validated and you pay 40% more. | F17 R1 |
| M205 | The last 50% is due at handover, on the delivery date. Each Site File carries the price. | F18 |
| M211 | Fortaleza, since 2028 | F08 |
| M212 | Curitiba, since 2032 | F09 |
| M213 | © 2035 Sameline | F01 |

### Site File — 94 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| S001 | Site File: Maracanaú 01 — Sameline | F25 |
| S011 | Maracanaú 01 | F25 |
| S012 | Our first site. The Fiação Jacaúna mill kept running here for 32 months under Bridge Lease. On the day it left, its grid connection passed to Carnaúba Compute, an inference operator from Fortaleza. | F25 F35 F52 |
| S016 | July 2031 | F41 |
| S018 | 32 MW | F26 |
| S020 | 69 kV | F26 |
| S022 | 14 ha | F27 |
| S024 | 3 km away | F28 |
| S029 | Contract, substation, land, fiber, validation and price: what a buyer opens before reserving. This site was delivered in July 2031. | F41 |
| S034 | 32 MW at 69 kV | F26 |
| S035 | Holder until July 2031 | F41 |
| S037 | Holder since July 2031 | F41 |
| S042 | 69/13.8 kV, on site | F29 |
| S044 | 2 × 20 MVA, 40 MVA in all | F29 |
| S045 | 32 MW at a 0.92 power factor needs 34.8 MVA: 15% to spare. | F26 F29 |
| S048 | 1.2 km at 69 kV | F30 |
| S053 | 14 ha | F27 |
| S055 | 5.6 ha, 40% of the land | F31 |
| S056 | We cleared the sheds and serviced the substation from August to October 2031. | F42 |
| S059 | 3 km away | F28 |
| S064 | June 2028 | F33 |
| S066 | May 2031 | F39 |
| S068 | June 2031 | F40 |
| S070 | R$ 3,000 per kW | F21 |
| S071 | Payments for Maracanaú 01, in millions of reais | F25 F44 |
| S075 | R$ million | F44 |
| S077 | 10% | F16 |
| S078 | Apr 2031 | F38 |
| S079 | 9.6 | F44 |
| S081 | 40% | F17 |
| S082 | Jun 2031 | F40 |
| S083 | 38.4 | F44 |
| S085 | 50% | F18 |
| S086 | Jul 2031 | F41 |
| S087 | 48.0 | F44 |
| S088 | 32,000 kW × R$ 3,000 | F21 F26 F44 |
| S089 | 100% | F44 |
| S090 | 96.0 | F44 |
| S092 | Distribution use contract, 32 MW at 69 kV | F26 |
| S093 | Pre-validation: the utility’s prior answer for an inference loadJun 2028 | F33 |
| S094 | Holder-transfer commitment, signed with the Bridge LeaseNov 2028 | F34 |
| S095 | Utility response: training load refusedFeb 2031 | F37 |
| S096 | Utility response: inference load approvedJun 2031 | F40 |
| S097 | Holder transfer to Carnaúba ComputeJul 2031 | F41 F52 |
| S101 | BeforeFiação Jacaúna, holder until July 2031 | F41 F52 |
| S102 | Maracanaú 01 before handover | F25 |
| S103 | The local utility’s grid line runs along the top. A 1.2 km feeder at 69 kV drops to the 69/13.8 kV substation on the site. The mill’s sheds cover 5.6 of the 14 hectares. | F27 F29 F30 F31 |
| S104 | 1 | R1 |
| S105 | 2 | R1 |
| S106 | 3 | R1 |
| S107 | 4 | R1 |
| S108 | 5 | R1 |
| S109 | AfterCarnaúba Compute, holder since July 2031. The hall powered on in January 2033. | F41 F43 F52 |
| S110 | Maracanaú 01 after handover | F25 |
| S112 | 1 | R1 |
| S113 | 2 | R1 |
| S114 | 3 | R1 |
| S115 | 4 | R1 |
| S116 | 6 | R1 |
| S118 | 1Grid line of the local utility | R2 |
| S119 | 2Feeder, 1.2 km at 69 kV | F30 |
| S120 | 3Substation, 69/13.8 kV | F29 |
| S121 | 4Land, 14 ha | F27 |
| S122 | 5Mill sheds, 5.6 ha, cleared from August to October 2031 | F31 F42 |
| S123 | 6Data center hall, powered on in January 2033 | F43 |
| S125 | March 2028 to January 2033. | F32 F43 |
| S126 | From the Bridge Lease to power at the data center: 32 months of the mill running, the handover, then 18 months of build. | F35 F43 |
| S127 | Handover, July 2031 | F41 |
| S128 | 2028 2029 2030 2031 2032 2033 | R2 |
| S129 | 202820292030203120322033 | R2 |
| S132 | Mar 2028Fiação Jacaúna asks for a Contract Check. | F32 F52 |
| S133 | Jun 2028Pre-validation: we study the substation and the feeder, and consult the local utility. | F33 |
| S135 | Nov 2028Bridge Lease and holder-transfer commitment signed. | F34 |
| S136 | Dec 2028 | F35 |
| S137 | to Jul 2031The mill keeps running and pays rent: 32 months. | F35 F41 |
| S138 | Sep 2030A training cluster reserves the site. Its 10% is held in deposit. | F16 F36 |
| S139 | Feb 2031The utility refuses the swinging load. The deposit goes back. | F37 |
| S140 | Apr 2031Carnaúba Compute reserves the site, for inference. | F38 F52 |
| S141 | May 2031Formal validation. | F39 |
| S142 | Jun 2031The utility approves the load. | F40 |
| S144 | Jul 2031The mill leaves, and the utility switches the holder: handover. | F41 |
| S145 | Aug to Oct 2031We clear the sheds and service the substation. | F42 |
| S146 | Jan 2033The Carnaúba data center powers on, 18 months after handover. | F43 |
| S149 | Sep 2030A training cluster reserves.Its 10% is held in deposit. | F16 F36 |
| S150 | Feb 2031The utility says no.A training load swings in seconds, and on a 69 kV feeder it tends to be refused. The deposit goes back. | F26 F37 F53 |
| S151 | Apr 2031Carnaúba Compute reserves.An inference load: steady, up to the contracted demand. | F38 F52 |
| S152 | Jul 2031Handover, on the date.The refusal came before the mill left, so the date never moved. | F41 |
| S156 | “In 2028, our grid contract was a penalty waiting to happen. Sameline paid for it, and we kept the mill running until the day we left.” | F34 F50 |
| S157 | Sérgio Benevides, CFO, Fiação Jacaúna. Sold the plant in 2028 and moved production to another plant in 2031. | F34 F41 F50 F52 |
| S158 | “We built the hall in eighteen months. When it was done, the power was already there, under our name.” | F51 |
| S159 | Renata Okubo, Director of Infrastructure, Carnaúba Compute. Bought Maracanaú 01 in 2031. | F25 F41 F51 F52 |
| S165 | Fortaleza, since 2028 | F08 |
| S166 | Curitiba, since 2032 | F09 |
| S167 | © 2035 Sameline | F01 |

### For plant owners — 43 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| P015 | 10 business days | F12 |
| P017 | 9% a year on the price | F14 |
| P019 | 180 days | F15 |
| P021 | Two ways to leave. | F132 |
| P024 | To reduce demandGive the utility 180 days’ notice.ANEEL REN 1,000, art. 155 | F126 |
| P025 | To end the contract earlyPay 6 months of demand, at 69 or 138 kV.ANEEL REN 1,000, art. 140, § 7, and art. 142, I | F24 F127 |
| P026 | When the contract endsThe connection is deactivated until someone asks for a new one.ANEEL REN 1,000, art. 140, § 9 | F128 |
| P029 | Until you leaveYou keep running, as the holder, and pay 9% a year on the price. | F14 |
| P031 | Rules: ANEEL Normative Resolution 1,000/2021. Its art. 139 lets a group A contract, such as yours at 69 or 138 kV, change holder on the same terms when both consumers agree. | F24 F110 |
| P033 | Four steps. One date. | F131 |
| P035 | 01Contract Check | R1 |
| P042 | You get an indicative offer in ten business days. | F12 |
| P043 | 02Pre-validation | R1 |
| P045 | Six in ten sites stop here. | F13 |
| P046 | 03Bridge Lease | R1 |
| P047 | We buy the property and your place in the contract, then lease them back. On average, we pay R$ 1,600 per kW of contracted demand. | F22 |
| P049 | You keep running and keep the contract in your name. You pay 9% a year on the price, every month, until you leave. | F14 |
| P050 | 04Exit | R1 |
| P051 | Give us 180 days’ notice of your exit date, the same notice a demand reduction takes. | F15 |
| P053 | A case: Maracanaú 01, Greater Fortaleza, CE | F25 |
| P054 | Paid in 2028. Out in 2031. | F34 F41 |
| P055 | Fiação Jacaúna ran a 32 MW mill in Maracanaú. It asked for a Contract Check in March 2028 and signed the Bridge Lease in November. In 2031, it moved production to another plant. | F26 F32 F34 F41 F52 |
| P056 | Nov 2028: Bridge Lease, paid on signingJul 2031: exit | F34 F41 |
| P057 | 2028 2029 2030 2031 | R2 |
| P058 | 2028202920302031 | R2 |
| P060 | R$ 51.2 million paid on signing, in November 2028, for the property and the contract | F34 F45 |
| P061 | R$ 384,000 rent a month for 32 months: R$ 12.3 million in all 9% a year on R$ 51.2 million, paid monthly | F14 F35 F45 F46 |
| P062 | July 2031 exit, on the date The utility switched the holder to Carnaúba Compute, an inference operator. | F41 F52 |
| P063 | Since 2028 | F123 |
| P064 | Six in ten stop before we buy. | F13 |
| P065 | 1,300 | F123 |
| P066 | Contract Checks since 2028 | F123 |
| P067 | 38 of 95 | F129 |
| P069 | 57sites refused at pre-validation | F88 F129 |
| P070 | 33 of 38plants in states that offered ICMS tax incentives, phased out from 2029 and ended in 2033 | F111 F130 |
| P071 | 5 of 38plants in inland São Paulo, consolidating | F130 |
| P074 | If your plant fits all four, ask for a Contract Check. | F131 |
| P075 | 10 to 60 MWof contracted demand | F24 |
| P076 | 69 or 138 kVconnection voltage | F24 |
| P080 | “In 2028, our grid contract was a penalty waiting to happen. Sameline paid for it, and we kept the mill running until the day we left.” | F34 F50 |
| P087 | Fortaleza, since 2028 | F08 |
| P088 | Curitiba, since 2032 | F09 |
| P089 | © 2035 Sameline | F01 |

### Investors — 134 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| I014 | Revenue, 2035 | F83 |
| I015 | 536R$ million | F83 |
| I016 | EBITDA, 2035 | F84 |
| I017 | 161R$ million, 30% of revenue | F84 |
| I018 | Result after interest, 2035 | F85 |
| I019 | 135R$ million, before taxes | F85 |
| I020 | All values on this page are in constant 2026 reais. | F86 |
| I023 | Two payers for every site. The local utility neither pays us nor gets paid: it validates the load and switches the holder. | F125 |
| I033 | R$ 3,000 | F21 |
| I035 | 10% at reservation, 40% at validation, 50% at handover | F16 F17 F18 |
| I040 | R$ 144 a year | F23 |
| I042 | Monthly: 9% a year on the purchase price, R$ 1,600 per kW on average | F14 F22 |
| I043 | In 2026, auction bids averaged about R$ 800 per kW (eixos), for grid margin only. | F115 |
| I044 | One kW | F87 |
| I046 | What one kW earns over a site’s life: the sale, three years of rent, and the site’s costs, from the first study to the handover. In R$ per kW. | F87 F124 |
| I047 | Waterfall chart, in reais per kW: sale to the buyer, plus 3,000; rent from the plant over three years, plus 432; purchase, minus 1,600; validation and preparation, minus 300; studies of refused sites, minus 24; carrying for three years, minus 120; margin, 1,388, or 46% of the price. | F21 F22 F87 F124 |
| I048 | Sale to the buyer +3,000 | F21 F87 |
| I049 | Rent from the plantthree years at R$ 144 +432 | F23 F87 F124 |
| I050 | Purchase of the property and the contract −1,600 | F22 F87 |
| I051 | Validation and preparationstudies, clearing the sheds, servicing the substation −300 | F87 |
| I052 | Studies of the sites we refused57 sites at R$ 0.4 million each, over 950 MW bought −24 | F87 F88 |
| I053 | Carrying for three yearstax, insurance, upkeep −120 | F87 F124 |
| I054 | Margin per kW46% of the price 1,388 | F87 |
| I055 | Costs: 1,600 + 300 + 24 + 120 = R$ 2,044 per kW. Margin: 3,000 + 432 − 2,044 = R$ 1,388, 46% of R$ 3,000. This margin counts a site’s whole life, with three years of rent, before interest and company expenses. The 32% margin of 2035, below, counts that year’s sales only. | F21 F22 F87 F89 F124 |
| I057 | Eight years of Bridge Leases. | F90 |
| I059 | Column chart of the megawatts in Bridge Lease at the end of each year: 2028, 78; 2029, 199; 2030, 351; 2031, 446; 2032, 503, the peak; 2033, 497; 2034, 450; 2035, 390. | F91 F92 F93 F94 F95 F96 F97 F98 |
| I060 | 78 | F91 |
| I061 | 199 | F92 |
| I062 | 351 | F93 |
| I063 | 446 | F94 |
| I064 | Peak503 | F95 |
| I065 | 497 | F96 |
| I066 | 450 | F97 |
| I067 | 390 | F03 F98 |
| I068 | 20282029203020312032203320342035 | F91 F92 F93 F94 F95 F96 F97 F98 |
| I069 | Peak, 2032: 503 MW in 20 sites, R$ 805 million of capital: R$ 483 million of debt and R$ 322 million of equity. | F100 |
| I070 | End of 2035: 390 MW in 16 sites, R$ 624 million of capital, with handovers from 2036 to 2038. | F03 F54 F101 |
| I076 | 2028 | F91 |
| I077 | 3 · 78 | F91 |
| I079 | 3 · 78 | F91 |
| I080 | 2029 | F92 |
| I081 | 5 · 121 | F92 |
| I083 | 8 · 199 | F92 |
| I084 | 2030 | F93 |
| I085 | 6 · 152 | F93 |
| I087 | 14 · 351 | F93 |
| I088 | 2031 | F94 |
| I089 | 6 · 149 | F94 |
| I090 | 2 · 54 | F94 |
| I091 | 18 · 446 | F94 |
| I092 | 2032 | F95 |
| I093 | 5 · 128 | F95 |
| I094 | 3 · 71 | F95 |
| I095 | 20 · 503 | F95 |
| I096 | 2033 | F96 |
| I097 | 5 · 122 | F96 |
| I098 | 5 · 128 | F96 |
| I099 | 20 · 497 | F96 |
| I100 | 2034 | F97 |
| I101 | 4 · 100 | F97 |
| I102 | 6 · 147 | F97 |
| I103 | 18 · 450 | F97 |
| I104 | 2035 | F98 |
| I105 | 4 · 100 | F98 |
| I106 | 6 · 160 | F98 |
| I107 | 16 · 390 | F03 F98 |
| I109 | 38 · 950 | F99 |
| I110 | 22 · 560 | F02 F99 |
| I111 | 16 · 390 | F03 F99 |
| I112 | 2035, in R$ million | F86 |
| I114 | 536Revenue480 from 160 MW sold at R$ 3,000 per kW, plus 56 of rent at R$ 144 on the 390 MW in Bridge Lease at year end | F03 F21 F23 F83 |
| I115 | 153Gross margin on sales, 32%160,000 kW × (R$ 3,000 − R$ 2,044). Sales only, without rent. | F21 F89 |
| I116 | 161EBITDA, 30% of revenue153 + 56 of rent − 48 of company expenses: 80 people at R$ 0.6 million a year each, with charges | F07 F84 |
| I117 | 26Interest7% a year above inflation on 374 of debt | F85 |
| I118 | 135Result after interest161 − 26, before taxes | F85 |
| I119 | 624Capital in the 16 sites390,000 kW × R$ 1,600. Debt: 374, or 60%. | F03 F22 F101 |
| I120 | 80people | F07 |
| I121 | 14data center operators as buyers | F06 |
| I122 | 8distribution utilities with a validated transfer | F05 |
| I124 | One in four megawatts. | F106 |
| I125 | Of every four MW of data center load connected to distribution grids in the metropolises since 2027, one came through us. In contracted demand, with a load factor of 0.85, our estimate. | F102 F106 |
| I126 | TAM 6.66 GW · R$ 20.0 billion | F103 |
| I127 | New data center demand in Brazil from 2027 to 2035: 6 GW average ÷ 0.85 = 7.06 GW, less 0.40 GW already running in 2026. The 6 GW is our estimate. | F102 F103 F120 |
| I128 | SAM 2.33 GW · R$ 7.0 billion | F104 |
| I129 | The part in sites of 10 to 60 MW on distribution grids in the metropolises: 35% of the TAM, our estimate. | F24 F104 |
| I130 | SOM 0.56 GW · R$ 1.68 billion | F105 |
| I131 | What we delivered from 2031 to 2035: 560 MW in 22 sites. In reais, at R$ 3,000 per kW. | F02 F21 F105 |
| I132 | 24% of the SAM0.56 GW ÷ 2.33 GW. | F106 |
| I133 | 44% in the low caseIf the 2035 load had stayed at the level of the 2026 ten-year plan, PDE 2036, 3.42 GW average, the SAM would be 1.27 GW, and our 560 MW, 44% of it. | F02 F107 |
| I134 | Under a tenth of the buildR$ 3,000 per kW is 4.7% to 9.3% of building the data center at US$ 10.75 per watt, the São Paulo cost of 2026 (Bloomberg Línea), with the dollar at R$ 4.50 to R$ 6.00 and a PUE of 1.0 to 1.5. | F21 F108 |
| I136 | Four things, one decade. | F109 |
| I137 | Four things only line up in the 2030s: the rule that lets a contract change holder, the grid that turned into a queue, the tax reform that took away many plants’ reason to be where they are, and inference that needs power in the metropolises. | F109 |
| I138 | The trigger has a date: 2029 to 2033. The state ICMS tax falls from 2029 to 2032 and ends in 2033, and a plant built for the incentive loses its reason to stay. In 2026, the rule and the queue already existed; the plant that wanted to leave did not. We signed our first Bridge Lease in 2028, before the first cut, because we buy years before the exit. | F25 F34 F109 |
| I140 | 2021 | F110 |
| I141 | The ruleANEEL Normative Resolution 1,000: a group A contract, such as the high-voltage ones we buy, changes holder on the same terms when both consumers agree.Public · REN 1,000, art. 139 | F110 |
| I142 | 2023 | F111 |
| I143 | The reformConstitutional Amendment 132: ICMS falls to 9/10, 8/10, 7/10 and 6/10 from 2029 to 2032, its tax benefits fall in the same proportion, and it ends in 2033.Public · EC 132, ADCT arts. 128 and 129 | F111 |
| I144 | 2025 | F112 |
| I145 | The queue and the loadData center requests to connect to transmission reach 26.2 GW in November.Public · Cenário Energia, opinion piece | F112 |
| I146 | The queue and the loadDecree 12,772: access to transmission goes by seasons, with an auction where margin is short.Public · Decree 12,772/2025 | F113 |
| I147 | 2026 | F114 |
| I148 | The queue and the loadThe projected data center load for 2030 rises 2.2 GW in four months, to 5.6 GW.Public · Agência iNFRA | F114 |
| I149 | The queue and the loadFirst auction, on 6 October: 451 MW bid for 228 MW in São Paulo, at about R$ 800 per kW on average.Public · eixos | F115 |
| I150 | The queue and the loadThe PDE 2036 plan takes data centers from 3 TWh in 2026 to 30 TWh in 2036.Public · eixos | F116 |
| I151 | 2027 | F10 |
| I153 | SamelineSameline is founded in São Paulo, on 15 March. | F10 |
| I154 | 2028 | F34 |
| I155 | SamelineFirst Bridge Lease: Maracanaú 01, in November. | F25 F34 |
| I156 | 2029 | F111 |
| I157 | The reformICMS falls to 9/10, and the tax benefits with it.Set in law · EC 132, ADCT art. 128 | F111 |
| I158 | 2029–34 | F118 |
| I160 | 2030–35 | F119 |
| I162 | 2031 | F41 |
| I163 | SamelineFirst handover: Maracanaú 01 passes to Carnaúba Compute, in July. | F25 F41 F52 |
| I164 | 2033 | F111 |
| I165 | The reformICMS ends.Set in law · EC 132, ADCT art. 129 | F111 |
| I166 | 2035 | F120 |
| I167 | The queue and the loadData center load in Brazil reaches 6 GW average.Our estimate | F120 |
| I168 | Sameline22 sites and 560 MW delivered. | F02 |
| I172 | At the end of 2035, anyone who needs tens of MW in one of our regions before 2039, in most cases, buys from us or waits for the grid works. | F01 F121 |
| I174 | We buy years before the plant leaves. A data center operator doesn’t want to be a mill’s landlord for three years. A property fund buys the land, but doesn’t study the load or keep the contract. | F124 |
| I176 | 31 validations asked of eight utilities since 2030, 26 approved. We consult the utility before we buy, and buy only where an inference load passes. | F05 F122 |
| I178 | 1,300 Contract Checks since 2028. Others can map where the 10 to 60 MW contracts are. When the owner plans to leave, and for how much, only we know. | F24 F123 |
| I180 | Buyers come because there are sites in seven regions; sellers, because there are buyers. Every access season without margin in the metropolises adds value to our map. | F04 |
| I184 | One site | R2 |
| I185 | Maracanaú 01, start to finish. | F25 |
| I186 | Our first site, from pre-validation in June 2028 to the last works in October 2031: 41 months. In R$ million: 108.3 in, from the rent and the three payments of the buyer; 65.4 out, from the pre-validation to the clearing of the sheds. | F25 F33 F42 F47 |
| I187 | 42.9profit in 41 months: 108.3 − 65.4 | F47 |
| I188 | 28%IRR a year | F48 |
| I189 | 37.3profit with debt: 60% of the purchase, 30.7 at 7% a year above inflation, repaid at handover; 5.6 of interest | F49 |
| I190 | 50%IRR a year on equity | F49 |
| I196 | Fortaleza, since 2028 | F08 |
| I197 | Curitiba, since 2032 | F09 |
| I198 | © 2035 Sameline | F01 |

### Story — 38 trechos

| Trecho | Texto | Fato |
| --- | --- | --- |
| T015 | 2026 | F133 |
| T016 | Three kilometers. Four years. | F133 |
| T017 | In 2026, Melon Dusk watched a 30 MW plant end its grid contract. | F133 |
| T018 | Months later, three kilometers away, a data center asked to connect. The answer was four years of works. | F133 |
| T019 | The capacity had disappeared between one owner and the next. The rule to keep it already existed. Since 2021, a high-voltage contract can change holder on the same terms, when both consumers agree (ANEEL Normative Resolution 1,000, art. 139). | F110 |
| T020 | What was missing were plants with a reason to leave. The tax reform of 2023 was about to supply them: the state ICMS tax would fall from 2029 and end in 2033, and with it the reason many plants were where they were (Constitutional Amendment 132). | F111 |
| T023 | Year 1 Year 2 Year 3 Year 4 | F133 |
| T024 | Year 1Year 2Year 3Year 4 | F133 |
| T025 | Four years of grid works, three kilometers from a connection that had lapsed months before. Each square is a month. | F133 |
| T026 | 2026 to 2035 | F136 |
| T027 | From one site to seven regions. | F04 |
| T028 | The years in order, from the first idea to the end of 2035. | F01 F136 |
| T029 | 2026 | F133 |
| T030 | A 30 MW plant ends its contract. Months later, a data center three kilometers away is told to wait four years. | F133 |
| T031 | 2027 | F10 |
| T032 | On 15 March, Melon Dusk and Peter The’ill found Sameline in São Paulo. | F10 |
| T033 | 2028 | F08 F34 |
| T034 | In November, we sign the first Bridge Lease: Maracanaú 01, a 32 MW mill in Greater Fortaleza. | F25 F26 F34 |
| T036 | 2029 | F111 |
| T037 | The first ICMS cut: the tax falls to nine tenths, and the incentives with it. Our first site was already signed. | F25 F111 |
| T038 | 2031 | F41 |
| T039 | In July, the first handover. The mill at Maracanaú 01 leaves, and the local utility switches the holder to Carnaúba Compute, an inference operator from Fortaleza. | F25 F41 F52 |
| T040 | 2032 | F09 |
| T042 | 2033 | F111 |
| T043 | ICMS ends, as the 2023 reform set, and plants built for the incentive lose their reason to stay. | F111 |
| T044 | 2035 | F02 |
| T045 | 22 sites and 560 MW delivered since 2031. | F02 |
| T046 | Today, at the end of 2035 | F01 |
| T048 | 80 | F07 |
| T050 | 7 | F04 |
| T052 | 14 | F06 |
| T054 | 8 | F05 |
| T058 | They founded Sameline in São Paulo, on 15 March 2027. | F10 |
| T061 | An electrical engineer from Fortaleza. Eleven years in connection studies at a distribution utility in Brazil’s Northeast. | F134 |
| T064 | Nine years at an infrastructure fund, structuring sale-and-leaseback deals. Designed the Bridge Lease. | F135 |
| T070 | Fortaleza, since 2028 | F08 |
| T071 | Curitiba, since 2032 | F09 |
| T072 | © 2035 Sameline | F01 |

