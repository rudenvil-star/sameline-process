# Revisão cruzada: o site contra o cânone

## Cabeçalho

| Item                 | Valor                                                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IA                   | Claude Code (Claude Opus 5.5), numa sessão nova; um subagente de leitura da web abriu a cópia do LegisWeb                                                                                                              |
| Data                 | 02/12/2026                                                                                                                                                                                                             |
| Commit lido          | `4edc473`; as páginas estavam limpas no `git status`                                                                                                                                                                   |
| Texto oficial da REN | [ANEEL, ren20211000.html](https://www2.aneel.gov.br/cedoc/ren20211000.html), texto compilado com notas até a REN 1.150, de 27/01/2026; salvo pelo proprietário em 02/12/2026, 07:46 GMT, em `tmp/ren20211000.mhtml` |
| Cópia, para depois   | [LegisWeb](https://www.legisweb.com.br/legislacao/?id=490988), com alterações até a RN 1.174, de 27/10/2026                                                                                                            |

O prompt recomendava o Codex, que não escreveu as páginas. O proprietário
rodou no Claude Code. Para não depender de quem lê, o inventário saiu de
script: `tmp/inventario.mjs` extrai o texto visível, `tmp/fatos.mjs` liga cada
trecho a um fato e falha se sobrar trecho sem fato, e `tmp/contas.mjs` refaz
as contas. A REN foi decodificada por `tmp/ren-decodifica.mjs`.

## Fatos por página

O inventário inteiro, uma linha por fato, está em `02-inventario.md`. O
script achou 464 trechos com número; todos estão ligados a um fato.

| Página           | Trechos com número | igual | conta | diverge | fora | rótulo |
| ---------------- | ------------------ | ----- | ----- | ------- | ---- | ------ |
| Home             | 42                 | 23    | 2     | 0       | 0    | 2      |
| Capacity Map     | 113                | 29    | 10    | 0       | 0    | 2      |
| Site File        | 94                 | 27    | 5     | 0       | 0    | 2      |
| For plant owners | 43                 | 24    | 7     | 0       | 0    | 2      |
| Investors        | 134                | 44    | 28    | 0       | 0    | 1      |
| Story            | 38                 | 21    | 0     | 0       | 0    | 0      |

Rótulo é trecho com número que não é fato: o "3" de uma legenda, o "01" de um
passo, o eixo de anos. Fora dos números, 14 fatos sem número — nomes,
citações, produtos, fontes e lugares — foram lidos um a um: todos iguais ao
cânone.

## A REN 1.000 no texto oficial

Os seis grupos de artigos estão no texto oficial, na redação vigente: nenhum
trecho citado está riscado, e o HTML bruto confirma. Alteração posterior à
REN 1.150, pela cópia: a RN 1.174 não toca os arts. 63, 139 e 155; nos arts.
140 e 142, só acrescenta incisos fora dos trechos citados; e revoga o art.
148, a que o art. 142, I, b, remete.

| Artigo                             | Trecho oficial                                                                                                                                                                                                                                                                                                                                     | Diz o que o cânone diz?                                                                                                     | Depois da REN 1.150                                                       | Destino                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------- |
| art. 139, I e II                   | "A distribuidora deve alterar a titularidade para o contrato de unidade consumidora do grupo A, não se aplicando o encerramento da relação contratual, observadas as condições do art. 346, desde que: I – sejam mantidas as condições do contrato; e II – haja acordo entre os consumidores mediante celebração de instrumento específico a ser apresentado à distribuidora no ato da solicitação." | Sim                                                                                                                         | Nada                                                                      | Cânone cita o oficial; páginas iguais |
| arts. 139, 140, II, e 142          | Art. 140: "O encerramento do vínculo contratual [...] ocorre nas seguintes situações: [...] II – pedido de conexão ou de alteração de titularidade formulado por novo consumidor ou demais usuários para as mesmas instalações;". Art. 142: "O encerramento contratual antecipado implica cobrança dos seguintes valores:". E o caput do art. 139, acima | Sim, e mais: no grupo A, o art. 139 afasta "o encerramento da relação contratual". Sem encerramento, não há a cobrança do art. 142. A lacuna fecha a favor da tese | Art. 140, V, e art. 142, IV, novos, fora do trecho                        | **Decisão D1**                      |
| arts. 140, § 7º, e 142, I          | "§ 7º O encerramento do CUSD ou do CCER antes do término de sua vigência implica cobrança pelo encerramento contratual antecipado disposta no art. 142." Art. 142, I, a: "[...] limitado a 3 meses para os subgrupos AS ou A4 e 6 meses para os demais; e". b: "o correspondente ao faturamento do montante mínimo disposto no art. 148 pelos meses que faltam para o término da vigência do contrato [...]" | Sim. 69 kV é o subgrupo A3, e 138 kV, o A2 (art. 2º, XXIII): "demais"                                                     | A RN 1.174 revoga o art. 148, o mínimo da alínea b; não conferido no oficial | 6 meses: igual. Mínimo: **Decisão D2** |
| art. 140, § 9º                     | "A condição de instalação desativada deve constar do cadastro da distribuidora até que haja a reativação em decorrência de um novo pedido de conexão."                                                                                                                                                                                             | Sim                                                                                                                         | Nada                                                                      | Cânone cita o oficial; página igual |
| art. 155                           | "A distribuidora deve atender à solicitação de redução da demanda contratada, desde que formalizada com antecedência de pelo menos: [...] II - 180 dias: para os demais usuários."                                                                                                                                                                | Sim; os 90 dias do inciso I são só de AS e A4                                                                               | Nada                                                                      | Cânone cita o oficial; página igual |
| art. 63, II, e parágrafo único, II | "II - aumento da potência demandada ou elevação da potência injetada no sistema de distribuição;". Parágrafo único: "A distribuidora deve tratar o pedido de conexão nova de instalações com contrato vigente como alteração de titularidade, conforme art. 138 e seguintes, exceto se: [...] II - as características da carga ou geração e das atividades desenvolvidas impossibilitem tecnicamente o tratamento como alteração de titularidade." | Sim                                                                                                                         | Nada                                                                      | Cânone cita o oficial               |

**A cópia omitia a frase decisiva.** O caput do art. 139 no LegisWeb não tem
"não se aplicando o encerramento da relação contratual"; o texto oficial tem,
sem nota de alteração. É o que explica a lacuna da Fase 2, que leu a cópia.

## Achados

| #   | Achado                                                                                                                                       | Onde                         | Destino                                                                                                                                                                                                                                                     |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A nota do R$ 800 é fato público sem fonte, numa página que promete "Public facts carry their source". Mesmo caso do US$ 10,75 da Fase 4      | Investors, Who pays          | **Erro, corrigido:** "In 2026, auction bids averaged about R$ 800 per kW (eixos), for grid margin only." Saiu "access" para a nota caber nas mesmas duas linhas do celular                                                                                  |
| 2   | Os fatos da REN citavam a cópia de terceiro                                                                                                  | Cânone › Fontes; O problema  | **Fonte trocada**, como o prompt manda: Fontes ganha o texto oficial, com endereço, versão e data; o LegisWeb fica só para as alterações posteriores; o fato do art. 155, 140 e 142 perde "cópia de terceiro"; o Estado ganha a frase de 02/12/2026          |
| 3   | O art. 139 fecha a lacuna da cobrança por encerramento antecipado                                                                            | Cânone › Por trás; Riscos    | **Decisão D1**                                                                                                                                                                                                                                              |
| 4   | O "mínimo pelos meses que faltam" depende do art. 148, que a RN 1.174 teria revogado                                                         | For plant owners; cânone     | **Decisão D2**                                                                                                                                                                                                                                              |
| 5   | O calendário do For plant owners tem 33 quadrados e o texto diz 32 meses                                                                     | For plant owners, A case     | **Rejeitado:** são 32 meses da fábrica e o mês da saída, marcado à parte (`--antes: 32`)                                                                                                                                                                    |
| 6   | "High-voltage contract" na Home e na Story, onde a REN diz grupo A                                                                           | Home, Story                  | **Rejeitado:** o grupo A é a alta tensão da regra, de 2,3 kV para cima; o For plant owners e o Investors dizem "group A"                                                                                                                                    |
| 7   | Apóstrofo tipográfico nas citações e em "The'ill"                                                                                            | Story, Capacity Map          | **Rejeitado:** mesmas letras                                                                                                                                                                                                                                |
| 8   | "Site Files", no menu; o produto é "Site File"                                                                                               | todas                        | **Rejeitado:** plural do produto, da navegação aceita                                                                                                                                                                                                       |

Nenhum fato diverge do cânone, nenhum está fora dele, e nenhum fato aparece
com dois valores. A geometria também confere: os quadrados do mapa têm lado
proporcional à raiz dos MW, as barras do Capacity Map caem nos meses da
tabela, a cascata e as colunas do Investors batem com os valores, e os
calendários têm 32 + 1 e 47 + 1 meses.

## Fatos em mais de uma página e contas

São 37 fatos em mais de uma página, listados no inventário com os trechos de
cada uma. Cada um tem um valor só, com o mesmo arredondamento. Os que mais se
repetem: 560 MW e 22 sítios; 390 MW e 16 sítios; 7 regiões, 8 distribuidoras,
14 compradores; 10%, 40% e 50%; 9% ao ano; 180 dias; R$ 3.000 e R$ 1.600;
11/2028 e 07/2031; as citações de Renata e Sérgio.

| Conta                               | Página                   | Refeita                                                                     | Fecha |
| ----------------------------------- | ------------------------ | --------------------------------------------------------------------------- | ----- |
| Somas por região e total            | Capacity Map             | 44 + 52 + 75 + 70 + 46 + 55 + 48 = 390; 16 sítios; 12 abertos; 4 + 12; 2 + 14 | sim   |
| Primeira data aberta                | Capacity Map             | 12/2035 a 02/2037 = 14 meses                                                | sim   |
| Parcelas e preço                    | Site File                | 32.000 × 3.000 = 96,0; 9,6 + 38,4 + 48,0                                    | sim   |
| Subestação                          | Site File                | 32 ÷ 0,92 = 34,8 MVA; 40 ÷ 34,8 = 1,15                                      | sim   |
| Naves                               | Site File                | 5,6 ÷ 14 = 40%                                                              | sim   |
| Meses de Maracanaú                  | Site File, plant owners  | 11/2028 a 07/2031 = 32; 07/2031 a 01/2033 = 18; 06/2028 a 10/2031 = 41      | sim   |
| Compra e aluguel                    | For plant owners         | 32.000 × 1.600 = 51,2; 9% × 51,2 ÷ 12 = 0,384; × 32 = 12,3                  | sim   |
| 38 de 95; 33 + 5                    | For plant owners         | 95 − 38 = 57; 57 ÷ 95 = 60%; 33 + 5 = 38                                    | sim   |
| Margem por kW                       | Investors                | 3.000 + 432 − 2.044 = 1.388, 46%; 57 × 0,4 ÷ 950 MW = 24                    | sim   |
| Receita, EBITDA, juros, resultado   | Investors                | 480 + 56 = 536; 153 + 56 − 48 = 161, 30%; 7% × 374 = 26; 161 − 26 = 135     | sim   |
| Bridge Lease por ano                | Investors                | assinados menos trocas, ano a ano; 38 · 950, 22 · 560, 16 · 390             | sim   |
| Pico e capital                      | Investors                | 503 × 1.600 = 804,8: 483 + 322; 390 × 1.600 = 624; 60% = 374                | sim   |
| TAM, SAM, SOM, 24%, cenário baixo   | Investors                | 6,656 GW; 2,33; 0,56 ÷ 2,33 = 24%; 3,42 GW → SAM 1,27, 44%                  | sim   |
| Tomada contra a obra                | Investors                | 3.000 ÷ 64.500 = 4,65%; 3.000 ÷ 32.250 = 9,30%                              | sim   |
| TIR de Maracanaú                    | Investors                | fluxo mensal do cânone: 27,6% ao ano; com dívida, juros de 5,56 e 50,3%     | sim   |
| Faixa da Home                       | Home                     | 14 + 18 = 32; 14 + 24 = 38                                                  | sim   |
| Datas da Story                      | Story                    | 2026, 2027, 2028, 2029, 2031, 2032, 2033, 2035, em ordem e iguais às outras | sim   |

## Decisões para o proprietário

| #   | Decisão                         | Alternativas                                                                                                                                                                                                                                                                         | Recomendação                                                                                                                                       |
| --- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | A lacuna do encerramento        | (a) no cânone, a premissa vira fato, citando o caput do art. 139, e sai o risco "pode gerar a cobrança do art. 142"; o site não muda; (b) manter a premissa, com uma nota                                                                                                            | (a). A tese fica mais forte, e o risco que sai era só o da leitura                                                                                |
| D2  | O mínimo do art. 142, I, b      | (a) tirar "A minimum for the months left can be added." do For plant owners e "e pode somar um mínimo" do cânone; os 6 meses ficam; (b) o proprietário abre a RN 1.174 na ANEEL, como fez com a REN, e decidimos depois; (c) manter, porque o texto oficial compilado ainda o traz | (a). O custo de sair fica provado pelos 6 meses, que nenhuma alteração tocou. A página encurta, sem risco de altura. (b) custa tempo a dois dias do envio |

Suposição pequena e reversível: a palavra "access" saiu da nota do R$ 800
para a correção não alongar o Investors, que está a 38 px do limite de 15
telas. Com "access", a nota ganha uma linha no celular: 12.649 px, ainda em 15
telas.

Nada ficou de fora do escopo do prompt dentro das 2h.

**Aceite:** em 02/12/2026, o proprietário aceitou D1 e D2 na versão
recomendada: "aceito D1 e D2 na versão recomendada". As duas foram aplicadas
no cânone, e D2 também no For plant owners, que ficou 27 px mais curto no
celular e no desktop.
Depois, aceitou o resto da entrega, inclusive a retirada de "access": "aceito
tudo, pode fazer o commit".
