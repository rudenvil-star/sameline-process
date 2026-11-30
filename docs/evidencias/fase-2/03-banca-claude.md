# Crítica da banca ao cânone — Claude

**Resposta bruta, sem edição, ao prompt `fase-2-canone/03-banca.md`, parte B,
29/11/2026.** Uma instância do subagente `banca` no Claude Code (Claude Opus
5.5), sem herdar a conversa do agente principal, com o pedido do prompt
palavra por palavra. Pasta que a banca leu: `tmp/banca-03/`, com apenas
`CASE.md`, `EMPRESA.md` e `02-fontes.md`, copiados de novo antes da rodada e
conferidos byte a byte contra as fontes no repositório.

Cânone lido — SHA-256:
`5BE1A1D5B295D5973C261AED8E370963B44467FAF3FB465D1E92264AB79170CE`, o mesmo da
parte A.

---

**1. O que li**

- No repositório: AGENTS.md (já estava no contexto), `d:\Compass\tmp\banca-03\CASE.md`, `d:\Compass\tmp\banca-03\EMPRESA.md` inteiro e `d:\Compass\tmp\banca-03\02-fontes.md`.
- Páginas que abri: Agência iNFRA de 18/08/2026, eixos de 07/10/2026, eixos de 08/10/2026, Cenário Energia de 26/05/2026 e a REN 1.000 no LegisWeb. Nesta última li três trechos da mesma página: arts. 63, 139, 140, 142 e 155.
- Fiz três buscas e vi só os resultados: Data Center Knowledge, IREI, Lightwave (TECfusions), TechCrunch (Gridcare e Yottar), LandGate e DCD (Terranova).

**2. Notas**

- **Originalidade: 4.** Comprar a tomada antes de a fábrica sair, usando a troca de titular da REN 1.000 e o calendário da EC 132, é uma ideia que não aparece entre cem. Perde um ponto porque transformar fábrica com subestação em data center já é prática corrente nos EUA em 2026.
- **Pensamento e cuidado: 4.** Toda a aritmética fecha, inclusive a TIR (cerca de 27,6%), e o produto tem jornada, cláusula e artigo. O "por que 2035" se defende do lado da oferta (EC 132), não do lado da demanda: a escassez comprovada é da transmissão em SP, e a vendida é da distribuição no Nordeste.
- **Cai em "X com IA"?** Não. Não há IA no produto; a IA é só o cliente.

**3. Contas refeitas**

| Número | Seção | Conta refeita | Fecha? |
|---|---|---|---|
| Custo R$ 2.044/kW | Modelo › O custo | 1.600+300+24+120 | sim |
| Rateio R$ 24/kW | idem | 57 × 0,4 = 22,8 mi ÷ 950.000 kW | sim |
| Aluguel R$ 144/kW·ano | Modelo | 9% × 1.600 | sim |
| Margem R$ 1.388, 46% | Modelo; Números | 3.000 + 3×144 − 2.044; ÷ 3.000 = 46,3% | sim |
| Despesas R$ 48 mi | Modelo | 80 × 0,6 | sim |
| Receita R$ 536 mi | Números | 160.000×3.000 = 480; 390.000×144 = 56,2 | sim, pela convenção declarada (a média do ano, ~420 MW, daria ~R$ 60 mi) |
| Margem bruta R$ 153 mi, 32% | Números | 160.000×956 = 152,96; ÷ 480 = 31,9% | sim |
| EBITDA R$ 161 mi, 30% | Números | 153+56−48; ÷ 536 = 30,0% | sim |
| Capital R$ 624 mi | Modelo; Números | 390.000×1.600 | sim (só a compra) |
| 25 MW médios; 16 · 390 em Bridge Lease | Números | 950÷38; 38−22; 950−560 | sim |
| Região, entregues | Lugares | 5+4+3+4+2+1+3 = 22; 128+98+81+104+46+22+81 = 560 | sim |
| Região, em Bridge Lease | Lugares | 2+2+3+2+3+2+2 = 16; 44+52+75+48+70+46+55 = 390 | sim |
| Região, totais | Lugares | 172+150+156+152+116+68+136 = 950; 38 sítios | sim |
| Origem 33 + 5 | A oferta | 7+6+6+6+5+3 = 33 | sim |
| Bridge Leases por ano | Por ano | 3+5+6+6+5+5+4+4 = 38; 78+121+152+149+128+122+100+100 = 950 | sim |
| Trocas por ano | Por ano | 2+3+5+6+6 = 22; 54+71+128+147+160 = 560 | sim |
| "Três anos em média" imobilizado | Modelo | com sítios entregues por ordem de compra, compra média ≈2030,0 e entrega média ≈2033,5 | ≈3,5 anos |
| Maracanaú: venda | Sítio completo | 3.000×32.000 = 96,0 = 9,6+38,4+48,0 | sim |
| Maracanaú: compra e rateio | idem | 1.600×32.000 = 51,2; 24×32.000 = 0,77 | sim |
| Maracanaú: aluguel e carregamento | idem | 0,384×32 = 12,29; 0,107×32 = 3,41; dez/2028 a jul/2031 = 32 meses | sim |
| Entradas 108,3; saídas 65,4; lucro 42,9 | idem | 12,3+9,6+38,4+48,0; 0,4+51,2+0,8+3,4+0,6+9,0; 41 meses contando jun/2028 e out/2031 | sim |
| TIR 28% | idem | fluxo mensal: VPL a 27% = +0,56; a 28% = −0,34; TIR ≈ 27,6% | sim |
| TAM 6,66 GW, R$ 20 bi | Mercado | 6÷0,85 = 7,06; 3 TWh÷8.760÷0,85 = 0,40; 6,66×3.000 = 19,98 | aritmética sim; a base está errada (achado 1) |
| SAM 2,33 GW, R$ 7 bi; SOM R$ 1,68 bi | Mercado | 6,66×0,35; 560.000×3.000 | sim |
| Participação 24% | Mercado | 0,56÷2,33 | sim |
| Sensibilidade 1,27 GW, 44% | Mercado | 3,42÷0,85 − 0,40 = 3,63 × 0,35 = 1,27 | só com 3,42; com o "3,4" escrito, dá 1,26 |
| Tomada vs. obra, 4,7–9,3% | Mercado | 3.000 ÷ (10.750×6,00) = 4,7%; 3.000 ÷ (10.750×4,50÷1,5) = 9,3% | sim |
| 3,75× o lance; US$ 420/kW | Modelo | 3.000÷800; 200 mi ÷ 480 MW = 417 | sim; o lance como pagamento único é inferência |
| Espera evitada 18–42 meses | Problema; Números | 42−24; 60−18 | aritmética sim; ignora os 14 meses da reserva à troca (achado 3) |
| Funil; validações; distribuidoras | Números | 57÷95 = 60%; 22+4+5 = 31; 6 regiões + 2 em SP = 8 | sim |
| "Quase três anos"; data center liga em 01/2033 | Público; Sítio | 32 meses; jul/2031 + 18 meses | sim |
| "3,5 → 5,6 GW em quatro meses" | Por que só em 2035 | a fonte diz +2,2 GW em quatro meses (logo, a partir de 3,4); o PEN e a revisão são de julho e agosto | detalhe |
| Datas | toda a ficção | 2021 < 2023 < nov/2025 < dez/2025 < jul–ago/2026 < 06/10/2026 < 15/03/2027 < 03/2028 < 11/2028 < 09/2030 < 02/2031 < 07/2031 < 01/2033 | em ordem |

**4. Fontes abertas**

1. **Agência iNFRA, 18/08/2026.** Confirma os 5,6 GW (EPE, ONS e CCEE) e os 20 GW do diretor da EPE, descritos como "demanda de energia". Não diz "médios" nem "do país". Sustenta só em parte.
2. **eixos, 07/10/2026.** Confirma 06/10, 451 MW por 228 MW, quatro pontos em SP, R$ 800/kW segundo a Abrate e duas temporadas por ano a partir de 2027. Fala de "margem de escoamento" e de capacidade ofertada, não de lugar na fila. Não diz se o lance é pago uma vez.
3. **eixos, 08/10/2026.** Confirma 3 TWh "atualmente", 30 TWh em 2036 e consulta pública até 6/11. Não traz GW, 2035 nem abrangência. Confirma.
4. **Cenário Energia, 26/05/2026.** Os números conferem, mas são todos de transmissão: "linha de transmissão ou subestação de grande porte … entre licitação e energização". Não fala de distribuição, logo não sustenta o uso que o cânone faz deles.
5. **REN 1.000 (LegisWeb).** Confirma os arts. 63, 139 e 140 (§ 7º e § 9º). O art. 155 confirma os 180 dias para 69 e 138 kV. O art. 142 dá 6 meses a esse nível de tensão (os 3 meses valem só para AS e A4), **mais** o montante mínimo dos meses restantes. O art. 139 diz "observadas as condições do art. 346", e o cânone omite isso.

**5. Quem já faz isso em 2026**

- **Terreno já energizado nos EUA.** A TeraWulf comprou Hawesville em fev/2026, a TECfusions converte uma antiga planta da Alcoa, e a compra de terreno para data center chegou a cerca de US$ 6 bi no primeiro semestre de 2026 ([Data Center Knowledge](https://datacenterknowledge.com/data-center-construction/ai-data-center-land-buying-hits-6b-as-power-premiums-rise); [Lightwave](https://www.lightwaveonline.com/home/article/55260840/tecfusions-to-repurpose-former-pennsylvania-alcoa-plant-as-a-data-center-site); [IREI](https://irei.com/publications/article/from-dirt-to-data-infrastructure-and-real-estate-investors-unearth-opportunities-in-powered-land-2/)).
- **Achar capacidade na rede.** A Gridcare cobra do desenvolvedor por MW destravado ([TechCrunch, 27/05/2025](https://techcrunch.com/2025/05/27/gridcare-thinks-more-than-100-gw-of-data-center-capacity-is-hiding-in-the-grid)). A Yottar mapeia a folga da rede ([TechCrunch, 25/08/2025](https://techcrunch.com/2025/08/25/yottar-wants-to-help-energy-users-find-capacity-on-the-electrical-grid); parceria com a NGED em mar/2026). A [LandGate](https://www.landgate.com/news/mapping-retired-coal-nuclear-sites-for-data-centers) mapeia usinas aposentadas.
- **Brasil.** Não achei ninguém reaproveitando o contrato de uma fábrica; o caminho que aparece é a subestação própria ([DCD, Terranova](https://www.datacenterdynamics.com/br/not%C3%ADcias/terranova-seleciona-siemens-energy-para-implantar-seus-campi-de-data-centers-no-brasil/)).
- **Leitura.** A categoria é derivada; o mecanismo, não. Nenhum deles compra antes da saída, com venda e arrendamento de volta, para o contrato não caducar, nem vende a validação da distribuidora como produto.

**6. O argumento mais forte contra**

O cânone prova a escassez no lugar errado. Todo fato de 2026 sobre a fila é da transmissão, quase todo em SP: os 26,2 GW, os 42 a 60 meses, a disputa de 451 MW por 228 MW e os R$ 800/kW. A Religa vende contratos de distribuição em Fortaleza, Recife e Salvador, onde a falta de folga e a demanda de inferência são premissas sem conta. Pior: a premissa da oferta, fábricas saindo dessas metrópoles, libera rede justamente onde a Religa precisa de escassez. Sem o mito da fila, sobra um fundo de venda com arrendamento de volta apoiado numa regra pública. O operador pode assinar direto com a fábrica uma opção de troca na data da saída, e um fundo contrata os mesmos engenheiros. Restam R$ 1,5 bi em terrenos sem financiamento declarado, e uma ANEEL que pode ver revenda de acesso a 3,75 vezes o leilão como especulação.

**7. Achados**

1. **Bloqueia.**
   - Onde: Mercado › TAM, SAM e SOM; e Por que só em 2035, na linha "carga de data centers do país chega a 6 GW médios".
   - Evidência: a tabela da Demanda marca o PEN como "só a rede básica", e a revisão é a mesma série (3.457 × 1,635 = 5.652; a URL da DCD diz "na rede básica"). Um SAM "ligado à distribuição" não pode ser 35% de um número só de transmissão.
   - Sugestão: chamar os 6 GW de rede básica, montar a distribuição como camada própria, com conta, e refazer os 24% e os 44%.
2. **Bloqueia.**
   - Onde: O problema em 2035; e Números › Espera evitada.
   - Evidência: os 42 a 60 meses são de transmissão (fonte 4), e a Religa declara "nenhuma [região] na rede básica".
   - Sugestão: reclassificar como `[premissa]` e escrever a ponte, por exemplo a subestação de fronteira que abastece a distribuição, ou achar um prazo de reforço na distribuição.
3. **Enfraquece.**
   - Onde: Números de 2035, Prazo médio e Espera evitada.
   - Evidência: com a Religa, 14 + 18–24 = 32–38 meses até a energia; pela rede, 42–60 meses com o projeto feito em paralelo. O ganho real é de 4 a 28 meses.
   - Sugestão: medir a partir da decisão do comprador, ou permitir a obra antes do handover.
4. **Enfraquece.**
   - Onde: as saídas anteriores; O preço.
   - Evidência: "quem ganha ainda espera a obra" não está na eixos, que fala de margem existente. O pagamento único do lance é inferência registrada só em 02-fontes.
   - Sugestão: escrever "comprou margem, sem terreno nem subestação" e marcar `[inferência]` no próprio cânone.
5. **Enfraquece.**
   - Onde: Por que só em 2035.
   - Evidência: das quatro coincidências, duas já existem em 2026. A inferência nas metrópoles regionais não tem fonte nem conta, e os 35% do SAM não têm âncora. O primeiro Bridge Lease (2028) vem antes do primeiro corte do ICMS (2029).
   - Sugestão: dar conta à demanda (metrópoles × MW por metrópole) e assumir 2029–2033 como o gatilho.
6. **Enfraquece.**
   - Onde: Por que ela dominou.
   - Evidência: o art. 139 é público. Hawesville, o precedente que o próprio cânone cita, foi compra direta do desenvolvedor, e fundos já compram terreno energizado. Os rivais "sem acordo de troca" são concorrentes ingênuos. Quanto a "esse dado não é público": pelo que sei, a BDGD da ANEEL publica as unidades de alta tensão com demanda e localização; vale conferir.
   - Sugestão: o fosso é o histórico com oito distribuidoras mais o capital-ponte; limitar o dado privado a "quando o dono pensa em sair".
7. **Enfraquece.**
   - Onde: Riscos aceitos; Produto, item 2.
   - Evidência: a fábrica segue titular por cerca de três anos. Se ela deixar de pagar a demanda ou entrar em recuperação judicial, o contrato pode cair. O art. 139, II exige acordo "entre os consumidores … no ato da solicitação", e um acordo "em favor de quem a Religa indicar", assinado anos antes, pode não servir. Falta também o risco de o regulador restringir a revenda.
   - Sugestão: três linhas de risco, com a mitigação de cada um.
8. **Enfraquece.**
   - Onde: Modelo de negócio.
   - Evidência: 950 MW × R$ 1.600 = R$ 1,52 bi comprados. Pela minha conta aproximada, o capital líquido chega a R$ 0,6–0,7 bi em 2031–2032. Isso decide, para uma banca de VC, se é venture ou fundo imobiliário.
   - Sugestão: uma linha de estrutura de capital e o resultado depois dos juros.
9. **Detalhe.** Em O problema, trocar "de 3 a 6 meses" por "6 meses mais o mínimo do resto do contrato".
10. **Detalhe.** O aluguel de 2035 usa a base de fim de ano, como declarado e por conservadorismo; a média do ano daria cerca de R$ 60 mi.
11. **Detalhe.** Na sensibilidade, escrever 3,42 GW, ou trocar 1,27 por 1,26.
12. **Detalhe.** A imobilização média é de cerca de 3,5 anos, não 3, e a margem por kW usa 3.
13. **Detalhe.** O custo da demanda que o comprador paga durante a obra não tem número.
14. **Detalhe.** "Religa" é o sobrenome de um cirurgião polonês famoso, não de uma empresa; conferir quando sair o nome definitivo.

Nenhuma marca real aparece em papel de endosso: a Abrate, a Tractebel e a fundição americana entram como contexto ou fonte.

**8. Veredito**

Fica pronto para virar site depois das duas correções marcadas "bloqueia". São de rótulo e de definição, e tocam os números que o site vai exibir: os 24% e os 18 a 42 meses. Recomendo corrigir junto os achados 3 e 8, que são as primeiras perguntas de uma banca de VC.

**9. As duas frases**

O que faria eu lembrar deste case entre cem: ele achou, num artigo da REN 1.000 e no calendário da EC 132, uma mercadoria que ninguém vende — a data em que a energia liga — e fez a conta de um sítio, mês a mês, até a TIR. O que faria eu descartá-lo: perceber que toda a escassez provada é da transmissão em São Paulo e todo o negócio está na distribuição do Nordeste, e aí a tese vira premissa sobre premissa.
