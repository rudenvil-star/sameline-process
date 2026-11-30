# Crítica da banca ao cânone — Codex

**Resposta bruta, sem edição, ao prompt `fase-2-canone/03-banca.md`, parte A,
29/11/2026.** Uma instância independente do papel `banca` no Codex
(modelo `gpt-6.1-sol`, esforço `high`), sem herdar a conversa do agente
principal. Pasta preparada para a leitura: `tmp/banca-03/`, com apenas
`CASE.md`, `EMPRESA.md` e `02-fontes.md`; os três arquivos foram conferidos
por SHA-256 contra suas fontes no repositório.

Cânone lido — SHA-256:
`5BE1A1D5B295D5973C261AED8E370963B44467FAF3FB465D1E92264AB79170CE`.

---

**1. Li**

Arquivos: `AGENTS.md`, `docs/CASE.md`, `tmp/banca-03/CASE.md`, `tmp/banca-03/EMPRESA.md` inteiro e `tmp/banca-03/02-fontes.md`.

Web: REN 1.000 na LegisWeb; EC 132 no Planalto; iNFRA de 18/08/2026; eixos de 08/10 e 07/10/2026; DSpace Development; divulgação da Host Digital na SEC; Religa.me, sem texto extraível. Tentei também a REN no portal da ANEEL: acesso recusado, HTTP 403. Links abaixo. Nenhum arquivo foi alterado.

**2. Notas**

- **Originalidade: 3/5.** Comprar terreno com potência comprovada já é negócio existente. O arrendamento da fábrica durante a transição tributária brasileira dá especificidade e interesse.
- **Pensamento e cuidado: 3/5.** Produto, personagens e contas mostram trabalho consistente. A garantia vendida, o financiamento e a comparação dos prazos ainda deixam perguntas centrais.
- **Uso de IA: sem nota nesta rodada**, pois exige avaliar o processo.
  
Não cai em “X com IA”: a empresa comercializa infraestrutura e assume risco de transição.

**3. Contas refeitas**

Valores monetários em R$ milhões, salvo indicação.

| Número | Seção | Conta refeita | Fecha? |
|---|---|---|---|
| Aluguel unitário | Modelo de negócio | 1.600 × 9% = R$ 144/kW/ano; três anos = R$ 432 | Sim |
| Custo unitário | Modelo de negócio | 1.600 + 300 + 24 + 120 = R$ 2.044/kW | Sim |
| Margem unitária | Modelo de negócio | 3.000 + 432 − 2.044 = R$ 1.388; ÷ 3.000 = 46,27% | Sim; sobre receita total de venda e aluguel seriam 40,44% |
| Estudos recusados | Modelo de negócio | 57 × 0,4 mi ÷ 950.000 kW = R$ 24/kW | Sim |
| Despesas | Modelo de negócio | 80 × 0,6 = 48 | Sim; cobre pessoal, sem outras despesas discriminadas |
| Receita de vendas | Números de 2035 | 160.000 × 3.000 = 480 | Sim |
| Aluguel e receita total | Números de 2035 | 390.000 × 144 = 56,16; + 480 = 536,16 | Aritmeticamente; estoque final não comprova aluguel anual |
| Margem bruta | Números de 2035 | 160.000 × 956 = 152,96; ÷ 480 = 31,87% | Sim |
| EBITDA | Números de 2035 | 152,96 + 56,16 − 48 = 161,12; ÷ 536,16 = 30,05% | Sim, condicionado ao aluguel e às despesas |
| Capital final | Números de 2035 | 390.000 × 1.600 = 624 | Sim; custo de aquisição, não necessidade total de financiamento |
| Capital em 2032 | Lugares e datas | Compras acumuladas 628 MW − entregas 125 MW = 503 MW; × R$ 1.600/kW = 804,8 | Maior estoque anual observado; financiamento não explicado |
| Portfólio regional entregue | Lugares e datas › Portfólio | Sítios: 5+4+3+4+2+1+3 = 22; MW: 128+98+81+104+46+22+81 = 560 | Sim |
| Portfólio regional em arrendamento | Mesma seção | Sítios: 2+2+3+2+3+2+2 = 16; MW: 44+52+75+48+70+46+55 = 390 | Sim |
| Totais regionais | Mesma seção | 22+16 = 38; 560+390 = 950; todas as linhas regionais fecham | Sim |
| Compras anuais | Lugares e datas › Por ano | Sítios: 3+5+6+6+5+5+4+4 = 38; MW: 78+121+152+149+128+122+100+100 = 950 | Sim |
| Entregas anuais | Mesma seção | Sítios: 2+3+5+6+6 = 22; MW: 54+71+128+147+160 = 560 | Sim |
| Estoque e tamanho médio | Números de 2035 | 38−22 = 16; 950−560 = 390; 950÷38 = 25 MW | Sim |
| Origem das plantas | Mercado › A oferta | 38−5 de SP = 33 de estados com incentivo | Sim |
| Funil | Números de 2035 | 38+57 = 95; 57÷95 = 60%; 22+4 = 26; 26+5 = 31 | Sim |
| Maracanaú: entradas | Um sítio completo | 32×0,384 + 9,6+38,4+48 = 108,288 | Sim: 108,3 |
| Maracanaú: saídas | Mesma seção | 0,4+51,2+0,8 + 32×0,107 + 0,6+9 = 65,424 | Sim: 65,4 |
| Maracanaú: lucro | Mesma seção | 108,288−65,424 = 42,864 | Sim: 42,9; antes de despesas corporativas, financiamento e tributos não explicitados |
| Maracanaú: TIR | Mesma seção | Fluxos mensais nas datas declaradas: 2,053% ao mês; capitalização anual = 27,62% | Sim: 28%, com convenção mensal |
| TAM | Mercado | 6÷0,85 − (3.000÷8.760÷0,85) = 6,6559 GW; × R$ 3 bi/GW = 19,9678 bi | Sim |
| SAM | Mercado | 6,6559×35% = 2,3296 GW; ×3 = 6,9887 bi | Sim |
| SOM e participação | Mercado | 0,56×3 = 1,68 bi; 0,56÷2,3296 = 24,04% | Sim |
| Sensibilidade | Mercado | (3,4÷0,85−0,4029)×35% = **1,2590 GW**; 0,56÷1,2590 = 44,48% | **SAM deveria ser 1,26 GW, não 1,27** |
| Preço contra obra | Mercado | Mínimo: 3.000÷(10.750×6) = 4,65%; máximo: 3.000×1,5÷(10.750×4,5) = 9,30% | Sim |
| Preço comparável | Modelo de negócio | 3.000÷800 = 3,75; US$ 200 mi÷480.000 kW = US$ 416,67/kW | Sim; comparáveis diferentes |
| Cronologia geral | Por que só em 2035; Lugares e datas | Norma 2021 → reforma 2023 → contexto 2025–26 → fundação 03/2027 → compras 2028 → redução tributária 2029–32 → entregas 2031 → extinção ICMS 2033 → balanço 2035 | Em ordem |
| Cronologia Maracanaú | Um sítio completo | Check 03/2028 → estudo 06 → compra 11 → aluguel 12/2028–07/2031 → reserva 09/2030 → recusa 02/2031 → nova reserva 04 → validação 05–06 → entrega 07 → preparo 08–10 → operação 01/2033 | Em ordem; aluguel tem 32 meses; entrega–operação, 18 |
| “41 meses” | Mesma seção | Junho/2028–outubro/2031 tem 41 posições mensais inclusivas, mas 40 meses decorridos | Ajustar convenção |
| Prazo ao comprador | Produto; Números de 2035 | Reserva–entrega média de 14 meses + obra de 18–24 = **32–38 meses** | Não sustenta diretamente a economia universal de 18–42 meses |
| Espera apresentada | O problema; Números de 2035 | 42−24 = 18; 60−18 = 42 | Subtração correta; falta comparar jornadas com o mesmo início |

**4. Fontes — cinco links conferidos**

- [REN 1.000, LegisWeb](https://www.legisweb.com.br/legislacao/?id=490988): confirma troca condicionada e exceção técnica. Entretanto, os arts. 138 e 140 falam em encerramento do vínculo anterior; “o contrato nunca é encerrado” simplifica uma questão reconhecida como lacuna. O art. 142 também contém parcelas além dos três/seis meses.
- [EC 132](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm): confirma calendário, redução dos benefícios e compensação condicionada até 2032. Não demonstra que plantas fecharão.
- [iNFRA, 18/08/2026](https://agenciainfra.com/blog/epe-projeta-demanda-de-20-gw-para-data-centers-em-dez-anos/): confirma 5,6 GW, aumento de 2,2 GW em quatro meses e 20 GW em dez anos. **Não identifica os 5,6 GW como médios.**
- [eixos, PDE 2036](https://eixos.com.br/politica/data-centers-devem-demandar-dez-vezes-mais-eletricidade-em-2036-estima-pde/): confirma 3 e 30 TWh; 3,4 GW médios é conversão correta.
- [eixos, primeira disputa](https://eixos.com.br/energia-eletrica/data-centers-levam-228-mw-na-primeira-disputa-por-acesso-a-rede-de-transmissao/): confirma data, 451/228 MW, quatro pontos, aproximadamente R$ 800/kW e duas temporadas anuais desde 2027. Não comprova que cada vencedor ainda precise esperar obra.

**5. Quem já faz isso em 2026**

Três buscas realizadas nesta rodada, em 29/11/2026, sobre reaproveitamento industrial, aquisição de potência existente e o nome Religa.

- [DSpace](https://dspacedevelopment.com/), página sem data editorial: compra terrenos, verifica capacidade com documentação da concessionária e encontra compradores.
- [Host Digital, divulgação referente a setembro/2026](https://www.sec.gov/Archives/edgar/data/1948864/000121390026120876/R8.htm): busca sítios de 20–100 MW e relata aquisição, em fevereiro, de sociedade detentora de contrato elétrico.

A categoria é existente. Não encontrei nesses exemplos a combinação específica de arrendamento industrial antecipado, transição do ICMS e distribuição brasileira; isso diferencia a execução, sem provar exclusividade.

**6. Argumento mais forte contra**

A Religa pode ser uma incorporadora de terrenos energizados cujo prêmio depende de uma garantia que ela não controla. Compra antes de conhecer a carga definitiva, depende da anuência futura da distribuidora e presume revenda após toda recusa. Enquanto isso, imobiliza centenas de milhões. Um fundo com engenharia consegue reproduzir a combinação; a defesa apresentada é ter comprado primeiro, cuja viabilidade financeira ainda não está contada.

**7. Achados, por gravidade**

- **Bloqueia — EMPRESA › Produto / Por que ela dominou.** “Só compra o que passa” antecede a validação da carga específica. A resposta prévia é premissa, mas a promessa parece definitiva. Definir alcance, validade e condições da aprovação, instrumento com comprador identificado e responsabilidade por recusa posterior.
- **Bloqueia — Produto / Modelo de negócio.** As cinco recusas terminam em revenda bem-sucedida. Falta o caso em que a fábrica sai sem comprador aprovado: quem mantém a titularidade, paga demanda e suporta prejuízo? Acrescentar uma regra operacional e uma conta de contingência.
- **Enfraquece — Modelo de negócio / Lugares e datas.** R$ 624 mi finais escondem estoque anual que chegou a R$ 804,8 mi somente em aquisições. Declarar fonte de capital, condições e retorno antes/depois do financiamento.
- **Enfraquece — Números de 2035.** Aluguel usa estoque final como se tivesse permanecido todo o ano. Calcular meses de arrendamento ou identificar explicitamente a aproximação; recalcular receita e EBITDA.
- **Enfraquece — O problema / Números de 2035.** A economia de prazo ignora os 14 meses anteriores ao handover. Comparar os dois caminhos desde a mesma decisão do comprador.
- **Enfraquece — Por que só em 2035 / Mercado.** Há gatilho tributário datado, mas proximidade da inferência, estabilidade elétrica e fatia de 35% permanecem suposições decisivas. Apresentar condições mensuráveis e reduzir “só em 2035” a uma janela de expansão.
- **Enfraquece — Mercado › A demanda.** “GW médios” extrapola a fonte reaberta; pedidos de conexão versus consumo também não demonstram, sozinhos, duração da fila. Corrigir unidade e qualificar a inferência.
- **Detalhe — Mercado / Nome e marca.** Corrigir SAM baixo para 1,26 GW. A busca encontrou [Religa](https://religa.me/), serviço ligado a problemas de fornecimento elétrico; o nome provisório deve ser substituído antes da publicação. Não encontrei endosso real indevido no texto.

**8. Veredito**

**Pronto depois das correções marcadas “bloqueia”.** A empresa já é concreta; falta fechar a responsabilidade pelo ativo quando a validação falha.

**9. Duas frases finais**

Eu lembraria da empresa que compra a data de saída de uma fábrica para vender a data de chegada da potência. Eu descartaria o case se essa data fosse garantida apenas porque todas as recusas da ficção acabam bem.