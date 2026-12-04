# Fase 6 — Leitura do site por IAs externas

## Estado do registro

Preparação em 03/12/2026 por Codex. Registro e comparação em 04/12/2026 por
Claude Code (Claude Opus 5.5): uma IA de fora respondeu, o ChatGPT. A resposta
está em As respostas, sem edição, e a conferência, em A comparação. Nada
mudou no site, no cânone nem no GUIA.

O agente principal já recebeu instruções e contexto do repositório. Uma
avaliação feita nesta conversa não atenderia à condição de conversa nova,
sem conhecimento do case, de `Prompts/fase-6-envio/00-banca-ia.md`.

## Coleta

O proprietário executa **O pedido**, sem alterações, em duas ou três IAs
com acesso à web, em conversas novas, temporárias ou anônimas, sem memória,
projeto ou instruções personalizadas sobre o case. O segundo texto é usado
somente se a IA ler parte do site; se não abrir o link, registra-se a falha
e encerra-se a tentativa, sem fornecer o texto das páginas.

Para cada resposta recebida, registrar ferramenta, modelo se exibido, data,
uso do segundo texto e a resposta inteira sem edição. Preservar também a
primeira resposta quando houver uma segunda tentativa.

## Gabarito para a comparação

Leitura restrita a `docs/EMPRESA.md` › **Em uma frase** e › **Por que só em
2035**; estes pontos servem ao agente principal, não às IAs externas:

- A Sameline compra antecipadamente o contrato de conexão em alta tensão
  que uma fábrica deixaria caducar e o entrega validado, em data marcada,
  a operadores de data centers de inferência que precisam de dezenas de
  megawatts nas metrópoles.
- O argumento temporal combina transferência de titularidade, fila da rede,
  retirada dos incentivos que sustentavam a localização industrial e
  demanda metropolitana de inferência. Regra e fila já existem em 2026;
  o gatilho da oferta é a transição do ICMS de 2029 a 2033. O primeiro
  Bridge Lease é assinado em 2028, antecipando a saída. As saídas de fábricas
  e a demanda de inferência são premissas da ficção, não fatos observados.

## Método de conferência

Após receber as respostas, comparar os itens 2 e 3 com o gabarito e conferir
cada achado dos itens 5 a 8 no texto da página pública que ele citar.
Classificar cada achado como:

- **A IA leu errado ou inventou:** somente com evidência explícita no texto
  da página; registrar URL e trecho que contradiz a alegação.
- **O site não diz ou diz mal:** registrar URL, trecho ou ausência, impacto
  na compreensão e uma correção possível para validação.
- **Crítica de fundo:** registrar a decisão que cabe ao proprietário e uma
  recomendação, sem mudar a ficção.

Contar separadamente as páginas que cada IA declara ter aberto e a leitura
comprovável por registros fornecidos. Sem registro de navegação, a lista da
IA é uma declaração, não uma verificação independente. Comparar convergências
e divergências sem transformar recomendações em decisões.

Nenhuma IA externa foi usada nesta preparação. Site, cânone e GUIA não foram
alterados. Não houve commit nem publicação.

## As respostas

### ChatGPT

- **Ferramenta:** ChatGPT, segundo o proprietário, que disse em 03/12/2026:
  "O gpt já rodou o 00 banca".
- **Modelo:** não informado.
- **Data:** a rodada foi feita até 03/12/2026. A resposta chegou ao agente
  principal em 04/12/2026, colada pelo proprietário.
- **Segundo texto:** não informado. A resposta lista as nove páginas no
  item 1.
- **Pedido palavra por palavra, em conversa nova:** não informado; a
  confirmar com o proprietário.

```text
1. Páginas lidas

Abri e li todas estas páginas, incluindo os conteúdos expansíveis dos portais:
- Home — também acessei /index.html, que leva à mesma página.
- Capacity Map
- Site Files — Maracanaú 01
- For plant owners
- Investors
- Story
- Carta aos investidores de 2035
- Portal do comprador
- Portal do proprietário
Percorri os links internos e as âncoras de navegação. Nenhuma dessas páginas ficou inacessível. Examinei também a apresentação em desktop e celular.

2. A empresa em uma frase

A Sameline compra antecipadamente instalações industriais e compromissos de transferência de suas conexões elétricas, mantém as fábricas funcionando por aluguel e entrega os locais a operadores de data centers quando elas saem.

3. Resumo — até 150 palavras

Operadores de data centers de inferência precisam de dezenas de megawatts perto dos usuários, mas enfrentam anos de espera por conexão. A Sameline compra instalações industriais antes de sua desativação, preserva o contrato elétrico enquanto a fábrica continua operando e valida com a distribuidora a futura carga do comprador. Paga, em média, R$ 1.600/kW ao proprietário, que passa a pagar aluguel anual de 9% desse valor. O operador compra o local por R$ 3.000/kW, em parcelas de 10%, 40% e 50%. Depois da transferência, constrói seu data center. A oportunidade dos anos 2030 combina congestionamento da rede, demanda por inferência regional e consolidação industrial atribuída ao fim dos incentivos de ICMS. É uma tese de convergência econômica e regulatória; o site não demonstra uma impossibilidade de operar antes de 2035. Investors, For plant owners.

4. Notas
Critério	Nota	Justificativa
Originalidade	4/5	A combinação de conexão elétrica existente, saída industrial programada e operação financeira é específica e memorável. Seus componentes são conhecidos; a combinação e o recorte brasileiro dão personalidade.
Pensamento e cuidado	4/5	Há engenharia, cronologia, pagamentos, recusas, financiamento e duas perspectivas operacionais coerentes. Perde pontos na sustentação da certeza comercial e na apresentação financeira anual.
Uso de IA	Não aferível pelo site	O resultado permite julgar acabamento e consistência. Não revela quais ferramentas fizeram o quê, quais alternativas foram descartadas, como houve verificação nem onde o autor contrariou a IA.


No terceiro critério, atribuir uma nota de 1 a 5 seria inventar evidência. O vídeo precisa mostrar decisões, tentativas e correções; uma sequência de nomes de ferramentas não bastará.

5. O que é original — e o que é clichê

O melhor insight é preservar uma conexão antes que a saída da fábrica destrua sua continuidade contratual. A Sameline também assume uma espera que o comprador não quer administrar: ser proprietário de uma indústria ainda em funcionamento durante anos. Isso cria uma empresa com atividade e risco próprios. For plant owners.

Não é “X com IA”. A IA aparece como origem da demanda por infraestrutura, sem funcionar como explicação mágica do produto.

Os clichês estão na defesa competitiva: exclusividade dos dados, atração recíproca entre compradores e vendedores e concorrentes descritos como menos competentes. São argumentos familiares, ainda pouco demonstrados. A própria carta admite que um fundo com engenheiros poderia copiar a operação. Investors, Carta.

6. O que convence
- A recusa tem consequências. Um comprador de treinamento é rejeitado, recebe o depósito de volta e dá lugar a uma carga de inferência. O processo não é uma sequência de aprovações automáticas. Site File.
- A engenharia admite limites. O diagrama identifica responsabilidades, alimentação radial sem segunda entrada e capacidade reduzida com um transformador indisponível. Isso é mais convincente que simplesmente declarar infraestrutura robusta. Site File.
- As contas centrais fecham. Os 950 MW adquiridos se dividem em 560 MW entregues e 390 MW restantes. Os 16 locais do mapa somam esses 390 MW. Maracanaú 01 custa R$ 96 milhões: 32 mil kW × R$ 3 mil. Investors, Mapa, Site File.
- Os portais representam interesses distintos. O comprador acompanha parcelas e construção; o proprietário acompanha aluguel, conta de demanda e saída. Ambos convergem para a mesma entrega. Comprador, Proprietário.
- Existem estados intermediários claros. Carga validada e data confirmada são coisas diferentes. O aviso de saída tem data e antecedência verificáveis.
- O desenho visual serve à ideia. Linhas, meses e marcos de entrega formam uma linguagem consistente. Nas capturas examinadas, a adaptação ao celular preservou a leitura.
7. O que enfraquece

A. Enfraquece fortemente: o objeto da transação muda conforme a página.
Na abertura, a empresa diz comprar o contrato de conexão. Na carta, ao responder ao risco regulatório, afirma: “We don’t sell the contract”. Pode existir uma distinção jurídica defensável entre comprar direitos econômicos, adquirir o imóvel e transferir a titularidade. O site precisa explicá-la. Hoje, a ressalva parece recuar da própria proposta comercial quando ela é pressionada. Correção: descrever o mesmo objeto jurídico em todas as páginas. Home, Carta, risco regulatório.

B. Enfraquece fortemente: a certeza da data supera a proteção demonstrada.
A carta reconhece que a distribuidora pode rejeitar a procuração e que não foi encontrada obrigação de responder antecipadamente. Entretanto, o portal trata a transferência no dia marcado como procedimento resolvido. Não encontrei a consequência contratual para o comprador se uma operação já validada atrasar: ressarcimento, limite de responsabilidade ou alternativa. Correção: mostrar precisamente o que a confirmação garante e quem absorve cada prejuízo. Carta, riscos de assinatura e validação, Portal do comprador, entrega.

C. Enfraquece: o demonstrativo anual usa saldos finais como se fossem bases anuais.
A receita de aluguel é calculada sobre os 390 MW existentes no encerramento de 2035. Mas o ano começou com 450 MW, houve compras e entregas durante o período. Os juros também usam a dívida final. As multiplicações fecham; o reconhecimento temporal não está demonstrado. Sem datas ou saldos médios, não considero R$ 536 milhões de receita e R$ 135 milhões de resultado uma reconciliação anual comprovada. Correção: apresentar o cálculo por período ou identificá-lo como aproximação. Investors, demonstrativo de 2035.

D. Enfraquece: a reforma tributária vira fechamento industrial depressa demais.
A sequência apresentada passa da perda do incentivo à perda da razão de permanecer no local. Faltam os elos: custo de mudança, logística, mão de obra, outros ativos e economia efetiva da consolidação. A cronologia legal não demonstra a oferta de imóveis adequados. Correção: mostrar a decisão econômica de uma fábrica representativa. Investors, justificativa temporal, Story, origem da oportunidade.

E. Enfraquece: a posição competitiva é mais declarada que demonstrada.
A página sugere que quem precisa de capacidade antes de 2039 normalmente compra da Sameline ou espera. Entretanto, os 35% usados para delimitar o mercado atendível são uma estimativa, e não aparece uma comparação suficiente das alternativas. A participação calculada não comprova essa quase inevitabilidade comercial. Correção: comparar prazo, custo e disponibilidade de alternativas concretas. Investors, mercado e liderança.

F. Enfraquece para uma leitura de venture capital: a continuidade do crescimento fica aberta.
O estoque cai de 503 MW em 2032 para 390 MW em 2035. Nesse último ano entram quatro locais e saem seis. Isso pode representar boa realização de capital, mas também consumo de uma oportunidade transitória. Correção: explicar de onde vêm as próximas aquisições depois da onda associada à reforma. Investors, evolução do portfólio.

G. Detalhe que quebra a ficção: os fundadores parecem personagens de paródia.
“Melon Dusk” e “Peter The’ill” puxam a leitura para uma piada com figuras conhecidas. Não configuram endosso real, mas tiram seriedade de uma empresa cuja credibilidade depende de contratos e execução. Correção: usar personagens com identidade própria. Story, fundadores.

Não encontrei contradição nos principais totais de capacidade ou nas parcelas dos exemplos. Os problemas mais relevantes são de premissa, linguagem e exposição ao risco.

8. O que ficou confuso
- O que é comprado enquanto o vendedor continua titular do contrato. Precisei juntar a página comercial, o compromisso de transferência e a carta para reconstruir a operação.
- Qual data está sendo vendida. A entrega transfere titularidade e imóvel; a limpeza e manutenção continuam depois; o data center opera muito mais tarde. As páginas explicam isso, mas a promessa inicial comprime esses marcos. Home, Site File.
- Quanto o comprador economiza no conjunto. Ele paga demanda durante a construção, e o exemplo tem alimentação radial. O site informa essas limitações, mas não reconcilia seu custo com o valor econômico da antecipação. Portal do comprador, Site File.
- Como iniciar uma conversa comercial. A página orienta pedir uma análise do contrato, mas não encontrei formulário, e-mail ou outro canal. É uma pequena quebra na aparência de empresa em operação. For plant owners.
9. Três perguntas para a entrevista
1. Qual é a hipótese que, se estiver errada, derruba a empresa? Mostre o que sustenta a transferência de uma conexão industrial para a carga do comprador e o que permanece incerto.
2. Como ficam caixa e retorno quando a execução falha? Refaça um negócio com atraso de doze meses, interrupção do aluguel e despesas adicionais de adequação.
3. Qual mudança material surgiu do uso de IA? Mostre a proposta inicial, uma resposta errada ou insuficiente da ferramenta e a decisão que você tomou depois de verificá-la.
10. Veredito

Sim, levaria à próxima etapa. O site mostra uma empresa suficientemente específica para sustentar uma entrevista exigente: comprador, vendedor, ativo, pagamentos, responsabilidades e exceções. A aprovação do case não equivale à aprovação da tese de investimento; transferência contratual, risco de prazo e continuidade de crescimento ainda precisam resistir ao questionamento.

Eu lembraria deste case entre cem pela ideia de comprar antecipadamente a saída de uma fábrica para preservar a conexão elétrica do próximo ocupante.
Eu o descartaria se, na entrevista, a transferência e a data prometida se revelassem apenas uma leitura conveniente da regra, sem resposta para o prejuízo quando ela falha.
```

## A comparação

**Leitura.** Uma IA respondeu. Ela declara ter aberto as nove páginas, mais
o `/index.html`, os conteúdos expansíveis dos portais e a versão de celular.
Todo detalhe concreto que ela cita está no texto das páginas: o cluster de
treinamento que reservou em setembro de 2030 e foi recusado em fevereiro de
2031, no Site File; a linha radial e o corte de carga, no unifilar; o pico
de 503 MW e os quatro sítios assinados e seis entregues em 2035, no
Investors; os R$ 96 mi de Maracanaú 01; e os riscos 3, 4 e 5 da carta. Não
achei nada inventado. Que ela examinou o desktop, o celular e "as capturas"
não dá para conferir: sem registro de navegação, é uma declaração.

**O resumo contra o gabarito.**

- **A frase, item 2,** acerta o mecanismo: comprar antes, arrendar de volta
  e entregar ao operador de data center quando a fábrica sai. Deixa de fora
  duas partes da frase do cânone, "validado, na data marcada" e "dezenas de
  megawatts numa metrópole". E descreve o objeto como "instalações
  industriais e compromissos de transferência", não como "o contrato de
  conexão": é a mesma dúvida do achado 7A.
- **O resumo, item 3,** acerta o problema, o público, o mecanismo e os
  preços: R$ 1.600 por kW, 9% ao ano, R$ 3.000 por kW, em 10%, 40% e 50%.
  No porquê de 2035, nomeia três das quatro coisas, a fila, a inferência e o
  ICMS, e omite a regra que deixa o contrato mudar de dono. Lê o argumento
  como convergência, não como impossibilidade antes de 2035, o que bate com
  o cânone: em 2026, a regra e a fila já existem, e o gatilho é a transição
  do ICMS, de 2029 a 2033.

**Cada achado, com a classe.** Os pontos positivos dos itens 5 e 6 foram
conferidos no texto e batem. Os críticos:

| Achado                                                               | Classe                                                              | Conferência no texto                                                                                                                                                                                                                                                                                                                    |
| -------------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5 — clichês na defesa competitiva                                    | crítica de fundo                                                    | Investors › Why we lead: o canal, o dado e a validação; a carta, risco 1, admite que um fundo com engenheiros pode copiar                                                                                                                                                                                                                 |
| 7A — o objeto da transação muda conforme a página                    | o site diz mal: contradição real entre páginas                      | Home: "we buy the high-voltage connection contract it would let lapse"; Investors, o que o comprador paga: "The validated site: land, substation and contract"; carta, risco 4: "We don’t sell the contract. We sell the property, the preparation and the validation."                                                                    |
| 7B — a data parece garantida; o atraso não tem consequência escrita  | o site não diz                                                      | carta, risco 3: a distribuidora pode recusar a assinatura por procuração, e "the buyer’s date would move"; risco 5: só a reserva de 10% volta, e só se a carga for recusada; Portal do comprador: "If the plant cannot sign, we sign for it with the power of attorney", sem a ressalva da carta                                          |
| 7C — receita e juros sobre saldos de fim de ano                      | a IA leu certo; o site declara a base, mas não diz que é aproximação | Investors: "56 of rent at R$ 144 on the 390 MW in Bridge Lease at year end" e "7% a year above inflation on 374 of debt"; o cânone, Números de 2035, diz "sobre a base de fim de ano". Com a média de 2035, (450 + 390) ÷ 2 = 420 MW, o aluguel seria R$ 60 mi, não R$ 56 mi                                                               |
| 7D — da reforma ao fechamento depressa demais                        | crítica de fundo; o site marca a premissa                           | Investors: "Part of the plants built for the incentive close or consolidate. Our estimate". O cânone, A oferta, tem um estudo de Goiás, condicional, que o site não mostra, e diz que a tese precisa de algumas dezenas de saídas, não de uma onda                                                                                         |
| 7E — liderança declarada, não demonstrada                            | crítica de fundo                                                    | Investors: "anyone who needs tens of MW in one of our regions before 2039, in most cases, buys from us or waits for the grid works"; o SAM, 35% do TAM, "our estimate"; o cânone, Por que ela dominou, sustenta a frase                                                                                                                    |
| 7F — o crescimento depois da onda da reforma                         | crítica de fundo                                                    | Investors e carta: quatro Bridge Leases assinados e seis entregas em 2035; o estoque cai de 503 MW, em 2032, para 390 MW                                                                                                                                                                                                                 |
| 7G — fundadores com nome de paródia                                  | crítica de fundo, já decidida                                       | Story; o cânone, Pessoas fictícias: "Os fundadores são paródia deliberada", decisão do proprietário                                                                                                                                                                                                                                      |
| 8 — o que se compra                                                  | o site diz mal; o mesmo que 7A                                      | For plant owners: "your place in the grid contract"; Home e Investors: "the contract"                                                                                                                                                                                                                                                   |
| 8 — qual data se vende                                               | o site diz mal, pouco                                               | Home: "we deliver it to you, validated, on the date we set"; o Site File e o portal separam a troca de titular, a obra e a operação                                                                                                                                                                                                     |
| 8 — quanto o comprador economiza                                     | o site diz pouco: dá o tempo, não o dinheiro                        | Home: "you wait 42 to 60 months for the grid. On a validated site, 32 to 38"; Portal do comprador: "the utility bills the contracted demand to you, during the build too"                                                                                                                                                                 |
| 8 — sem canal de contato                                             | o site não diz                                                      | For plant owners: "ask for a Contract Check", sem formulário nem endereço; o botão da Home leva a essa página                                                                                                                                                                                                                          |

**O terceiro critério.** A IA se recusou a dar nota ao uso de IA pelo site
sozinho, como o prompt previa. A pergunta 3 do item 9 diz o que o vídeo tem
de mostrar: a proposta inicial, uma resposta errada da IA e a decisão tomada
depois da conferência.

**Em comum e divergente.** Uma IA só: não há comparação entre IAs.

## As correções e as decisões

Para decidir antes do congelamento, sábado, 18h. Cada correção aceita vira um
prompt próprio, do `TEMPLATE-FIX.md`.

1. **7A, o objeto da transação — recomendo corrigir.** É a única
   contradição real entre páginas. Duas saídas:
   - **(a)** manter a resposta da carta e acertar o resto: o comprador paga
     "o terreno, a subestação e a validação", e o contrato segue a regra
     pública. Muda o Investors, a Home e o cânone, Modelo de negócio;
   - **(b) recomendo:** reescrever só a resposta do risco 4 da carta,
     assumindo o risco em vez de negá-lo. O preço inclui o lugar no
     contrato, e a resposta passa a dizer o que a Sameline faria se a ANEEL
     limitasse a troca paga. Muda a carta e o cânone, Carta anual, e pede um
     fato novo: essa resposta.
2. **7B, a data — recomendo corrigir.** Pede um fato novo no cânone: o que
   acontece com o comprador se uma troca já validada atrasar. Exemplo: a
   Sameline segue pagando a demanda até a troca, e o comprador pode desistir
   com as parcelas devolvidas. O portal ganha essa linha na etapa da troca, e
   a frase da procuração ganha a ressalva da carta. Os termos são decisão do
   proprietário.
3. **7D — opcional.** Levar ao Investors, no porquê de 2035, o estudo de
   Goiás, que já está no cânone com fonte e com a ressalva de ser
   condicional. É uma linha.
4. **Sem mudança, com resposta para a entrevista:** 5, 7C, 7E, 7F e os três
   primeiros itens de 8. A 7G já foi decidida. O canal de contato, 8, fica
   como está: um endereço que funcione seria real, e um formulário que não
   envia nada seria mockup.

**A decisão**, em 04/12/2026: "aceito as recomendações". A 7A, na saída
(b), foi feita pelo `04-fix-contrato.md`, e a 7B, pelo `05-fix-atraso.md`. A
7D e o resto ficaram sem mudança.
