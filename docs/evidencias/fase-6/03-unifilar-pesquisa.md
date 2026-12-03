# Fase 6 — Unifilar: as três pesquisas, sem edição

Pedidas pelo proprietário em 03/12/2026: "Eu não entendo da engenharia de um
sítio desse; para avaliar a estrutura proposta é preciso que você pesquise a
fundo". Três subagentes do Claude Code (Claude Opus 5.5), de pesquisa na web e
somente leitura, rodaram em paralelo, cada um com uma frente. As respostas
abaixo são as que eles devolveram, sem edição; só a indentação do terminal foi
tirada. A síntese e a conferência na fonte estão em `03-unifilar.md`.

## 1. A conexão e a medição em 69 kV

Pesquisa feita sem editar nada no repositório. Usei três fontes. A REN 1.000 veio de cópia da Cemig, porque o site da ANEEL devolveu 403. O PRODIST Módulo 5 veio de uma apresentação da CCEE que o cita. A norma de distribuidora é a **ET 407 da Enel (CNC-OMBR-MAT-19-0407-EDBR, v01 de 17/12/2019)**, de 69/138 kV, que se aplica expressamente ao **Ceará**.

### 1. Propriedade do ramal e ponto de conexão — **errada**

- **Norma.** A REN 1.000, art. 25, V, diz que, para unidade do grupo A em tensão ≥ 69 kV, "o ponto de conexão se situará na **seção de entrada da subestação do consumidor**". Pelo art. 26, a distribuidora opera e mantém o sistema "até o ponto de conexão". Assim, a linha de 1,2 km fica do lado da distribuidora, mesmo atendendo só o sítio. Ela só seria do consumidor como rede particular com ato autorizativo da ANEEL (art. 25, VI; arts. 653 a 655). Mesmo nesse caso, a distribuidora deve incorporá-la se precisar dela para novas conexões, pagando o valor de mercado em uso (VMU) (arts. 648 e 649). Se a linha estiver toda dentro do imóvel, a incorporação pode ser gratuita, por acordo (art. 648, § 1º). Obra construída pelo consumidor segue o art. 111.
- **Norma da distribuidora.** Na conexão em derivação (TAP), "deve ser instalada na estrutura anterior ao ponto de conexão uma chave seccionadora tripolar" (ET 407, item 7.4.6 c). Os equipamentos de manobra "devem ser operados exclusivamente pela Distribuidora" (item 7.5.2.2 h). Logo, **a chave da derivação é dela**: aqui a sua proposta está certa.
- **Divergência.** A ET 407 é anterior à REN 1.000 e põe o ponto de entrega no limite com a via pública (item 7.5.2.1). Lá ela exige um módulo híbrido de manobra em terreno cedido à distribuidora, de 22,5 × 13,5 m (item 7.4.6 f). Recomendo seguir a REN 1.000.
- **Inferência minha.** O enredo mais plausível é uma linha construída pela fiação e depois incorporada. Isso foi comum com redes particulares antigas.
- **Redação proposta:** "O ramal de 69 kV, de 1,2 km, deriva em tap de uma linha da distribuidora, por uma chave seccionadora tripolar operada por ela. Construído pela antiga fiação e incorporado à distribuidora, que o opera e mantém, atende só o sítio. O ponto de conexão fica na entrada da subestação."

### 2. Medição para faturamento — **correta**, com detalhe a acrescentar

- **Norma.** "Os equipamentos de medição devem ser instalados no ponto de conexão" (REN 1.000, art. 235), que aqui é a entrada da subestação, em 69 kV. A distribuidora instala, opera e mantém medidores e demais equipamentos de medição (art. 228). Se a medição fosse no secundário do transformador, haveria compensação de perdas de 1% para conexão ≥ 69 kV (art. 305). O consumidor constrói os painéis e cubículos de medição (art. 30, II). O Módulo 5 diz o mesmo: "O sistema de medição deve ser instalado no ponto de conexão do usuário" (texto da versão 6, aprovada pela REN 863/2019, citado pela CCEE).
- **Norma da distribuidora (ET 407).**
  - A medição fica "imediatamente após o ponto de entrega", antes do seccionamento do disjuntor (item 7.7.1 p).
  - TCs e TPs são fornecidos pela distribuidora, de uso exclusivo dela (item 7.7.3 a): três de cada, classe 0,2 (item 7.7.3 b, e).
  - O medidor é da distribuidora (item 7.7.1 k): classe 0,2S para consumidor livre (item 7.7.2 a).
  - O quadro de medição é comprado pelo consumidor e fica a no máximo 30 m dos TIs (item 7.7.1 n, o).
  - O medidor de retaguarda é opcional e pago pelo cliente livre (item 7.7.1 s; REN 1.000, art. 232).
- **Redação proposta:** "Medição para faturamento em 69 kV, logo após o ponto de conexão e antes do disjuntor geral: três TPs e três TCs classe 0,2 e medidor 0,2S, todos da distribuidora. O painel de medição, na sala de comando, foi instalado pelo sítio."

### 3. Entrada da subestação em 69 kV — **ajustar**

Faltam estes itens, todos da ET 407:

- seccionadores tripolares visíveis antes do disjuntor (item 7.8.3 a) e com **lâmina de terra com intertravamento mecânico** (item 7.9.2 g);
- TCs de proteção antes do disjuntor e TP para os relés no lado de 69 kV (item 7.8.3 b, c);
- disjuntor de 72,5 kV com relé microprocessado (itens 7.8.1 e 7.8.3.1) e, no mínimo, as funções **50/51, 50/51N, 27, I2/I1, 46 e 50BF** (item 7.8.3.1.1). As funções 67/67N, 87L, 21 e a teleproteção só valem com duas linhas de entrada;
- para-raios, um por fase, na entrada da linha e a até 15 m do transformador (item 7.8.2 a, b), mais hastes para-raios com cobertura de 30° (item 7.8.2 f);
- transformador Dyn1 com comutador sob carga, faixa +4/−12 × 1,25% (item 7.8.4);
- proteção sugerida do transformador: 87, 50/51, 51G, 63, 63A, 80, 49, 26 e 71 (item 7.8.3.1.2);
- disjuntores em 13,8 kV no secundário e nas saídas (item 7.8.3 d).

**Prática e inferência minha:** com dois transformadores, o usual é ter um disjuntor de 69 kV por transformador, para que a proteção 87 de um não desligue o outro.

**Redação proposta:** "Entrada de 69 kV: para-raios → TPs e TCs de medição → seccionadora tripolar com lâmina de terra → TCs de proteção → disjuntor geral de 72,5 kV (50/51, 50/51N, 27, 46, 50BF) → barra de 69 kV → dois transformadores de 20 MVA, 69/13,8 kV, Dyn1, com comutador sob carga e proteção 87 → disjuntores de 13,8 kV."

### Fontes

- REN 1.000/2021, texto compilado (cópia Cemig): https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf — arts. 25, 26, 30, 111, 139, 228, 232, 235, 305, 648, 649 e 653 a 655.
- Enel, ET 407 (CNC-OMBR-MAT-19-0407-EDBR): https://www.eneldistribuicao.com.br/rj/documentos/CNC-OMBR-MAT-19-0407-EDBR-Fornecimento%20de%20Energia%20El%C3%A9trica%20em%20Alta%20Tens%C3%A3o%20-%20138-69%20kV.pdf
- CCEE, apresentação sobre a REN 863/2019 e o Módulo 5: https://www.ccee.org.br/ccee/documentos/CCEE_655673

Bônus: o art. 139 confere. Ele trata da troca de titularidade do contrato do grupo A, "mantidas as condições do contrato".

### Não confirmado

- Não li o texto oficial do Módulo 5 vigente (REN 956/2021, Anexo V), nem a numeração dos itens. A ANEEL devolveu 403.
- Não sei se a ET 407 tem versão posterior, já adequada à REN 1.000.
- Não li os desenhos da ET 407 (Desenho 05, conexão TAP, e Desenho 06, funções de proteção), que são imagens.
- A propriedade do módulo híbrido é inferência minha: área cedida, de acesso exclusivo da distribuidora.
- A Energisa NDU-055 foi bloqueada (403), e não achei as normas de 69 kV da CPFL, Copel, Cemig e Neoenergia para comparar.

## 2. O arranjo da subestação de 69/13,8 kV

Legenda: **[N]** norma ou especificação de concessionária; **[P]** prática documentada em catálogo ou guia; **[I]** inferência minha.

### 1. Disjuntor geral e disjuntor em cada vão — correto, conservador

- [N] A [Enel ET 407](https://www.eneldistribuicao.com.br/rj/documentos/CNC-OMBR-MAT-19-0407-EDBR-Fornecimento%20de%20Energia%20El%C3%A9trica%20em%20Alta%20Tens%C3%A3o%20-%20138-69%20kV.pdf) diz, no item 7.8.3.1, que a AT é protegida "através de disjuntor de 145 e 72,5 kV na entrada". O item 7.8.3 a pede seccionador visível antes de cada disjuntor. No Desenho 03 (conexão radial com um transformador), um único disjuntor depois da medição faz o papel de entrada e de transformador, com 87, 63, 26/49 e 71.
- [I] Com dois transformadores, o disjuntor no vão deixa o 87T isolar só a unidade com defeito. A opção mais barata, que eu acho plausível, é disjuntor geral com seccionadoras motorizadas nos vãos: um defeito num transformador derruba a planta por alguns minutos. Não achei fonte que diga qual dos dois arranjos é o mais comum no Brasil.
- Correção: manter o arranjo e acrescentar a medição antes do disjuntor geral (item 5).

### 2. Secundário seletivo com interligação normalmente aberta — correto, o mais usual e o mais defensável

- [I] Curto trifásico em 13,8 kV, com a fonte suposta infinita: um transformador dá 8,4 kA (Z = 10%) a 10,5 kA (Z = 8%); dois em paralelo dão de 16,7 a 20,9 kA. Supondo uma fonte de 69 kV de cerca de 1.000 MVA, ficam uns 12 a 14 kA, mais a contribuição dos motores.
- [N] Isso cabe em painel de 25 kA, que é o mínimo da Tabela 2 da Enel ET 407 para 13,8 kV. Então o argumento contra o paralelo não é a capacidade de interrupção. [I] São três outros: o paralelo exige proteção direcional (67) nas entradas, cria corrente circulante entre os comutadores sob carga (OLTC), e com a interligação aberta um defeito fica contido numa seção.
- [P] Main-tie-main com transferência automática é o padrão descrito no [boletim do NIH](https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/14TB/Secondary%20Selective%20Power%20Distribution%20Automatic%20Transfer%20-%20October%202014%20Technical%20Bulletin_508.pdf). Use o intertravamento "2 de 3": só dois dos três disjuntores (duas entradas e a interligação) fechados ao mesmo tempo.
- **Correção importante:** com um transformador fora, fechar a interligação põe 34,8 MVA numa unidade de 20 MVA, ou 174%. A transferência só funciona com rejeição de carga (81 ou CLP). A folha precisa dizer isso.

### 3. Seis saídas de cerca de 243 A — plausível

- [P] Correntes nominais de catálogo em 17,5 kV: 630, 1.250, 2.000 e 2.500 A, com 25 ou 31,5 kA ([WEG VBWB](https://static.weg.net/medias/downloadcenter/hfa/h9b/WEG-VBWB-brochure-50141030-pt.pdf), [Eaton Power Xpert UX](https://www.eaton.com/cr/es-mx/catalog/medium-voltage-power-distribution-control-systems/power-xpert-ux.html), [Schneider EasyPact EXE](https://www.se.com/br/pt/product-range/63374-disjuntores-easypact-exe)).
- Proposta: saídas de 630 A; entradas, interligação e barra de 1.250 A (837 A em ONAN, 1.046 A a 25 MVA); 25 kA.
- [I] Por seção, um engenheiro esperaria: entrada, TP de barra, três saídas, uma reserva, banco de capacitores e serviço auxiliar.
- [I] Seis cargas iguais de 5,3 MW parecem artificiais, e a soma das demandas das saídas costuma passar da demanda do site, por causa da diversidade. Mostre só a corrente nominal dos disjuntores, ou valores desiguais.

### 4. Transformadores — ajustar a placa

- [N] O item 7.8.4 da Enel ET 407 exige ligação Dyn1, neutro acessível e comutador sob carga de +4 −12 × 1,25%.
- [N] A [Energisa ETU-001.4](https://www.energisa.com.br/sites/energisa/files/media/documents/2025-07/ETU-001.4%20-%20Transformador%20de%20pot%C3%AAncia%20para%20subesta%C3%A7%C3%B5es%20de%20distribui%C3%A7%C3%A3o%20-%2015%20a%2025%20MVA.pdf) especifica 69–13,8 kV em 15/20/25 MVA ONAN/ONAF I/ONAF II. Conheço o conteúdo só pela busca: o PDF devolveu 403.
- [N] A [IEC 60076-5](https://cdn.standards.iteh.ai/samples/12942/4a1bf912eee042b0969fd9d9e336b7d2/IEC-60076-5-2006.pdf), Tabela 1, dá impedância mínima de 8,0% para 6.301 a 25.000 kVA. Seus 8 a 10% estão certos.
- Proposta: "20/25 MVA ONAN/ONAF, 69/13,8 kV, Dyn1, Z ≈ 9%, OLTC". A capacidade firme passa a depender do estágio: 18,4 MW em ONAN ou 23 MW em ONAF. **É decisão sua e vai para o cânone.**
- Proteções [N, Enel ET 407]:
  - transformador (7.8.3.1.2): 87, 50/51, 51G, 50BF; intrínsecas 63 (gás/Buchholz), 63A (sobrepressão), 49, 26, 71 e 80 (OLTC);
  - entrada (7.8.3.1.1): 50/51, 50/51N, 27, 46, 46A (I2/I1), 50BF;
  - média tensão (7.8.3.2.1): 50/51, 50/51N, 50BF, 81.
- [P] A referência internacional é a [IEEE C37.91](https://standards.ieee.org/ieee/C37.91/5904/), mas o texto é pago e só vi o escopo.

### 5. Contas — todas certas

Refiz: 291 A; 1.455 A; 728 A por seção; 837 A; 87% de carga; 18,4 MW (em ONAN); 242,5 A por saída.

Essencial na folha:

- ponto de entrega e medição de faturamento (3 TC + 3 TP) antes do disjuntor geral [N: Desenho 03]; TC de proteção antes do disjuntor e TP de 69 kV para os relés [N: 7.8.3 b e c];
- para-raios também junto aos transformadores, se a entrada estiver a mais de 15 m deles [N: 7.8.2 b];
- neutro de 13,8 kV aterrado por resistor (por exemplo, 400 A por 10 s) com 51G [P/I];
- banco de capacitores: fp 0,92 é exatamente o limite da [REN ANEEL 1000/2021](https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf), art. 302 (confirmado só por [fonte secundária](https://www.osetoreletrico.com.br/?p=42765)). Mostre um banco por seção ou uma nota "correção na BT";
- serviço auxiliar: um transformador auxiliar por seção, com 125 Vcc em nota [I];
- a nota "alimentação radial singela, sem N-1 na fonte", com a expansão por segunda linha ("conexão radial dupla", item 7.4.5 da Enel). Para um comprador de data center, essa é a fragilidade que um engenheiro aponta primeiro.

Pode ficar fora: relações de TC e TP, cabos, malha de terra, SPDA, modelos de relé e lógica de seletividade.

### Não confirmei

- o nível de curto em 69 kV no local;
- qual arranjo de AT é o mais comum, economicamente, na indústria brasileira;
- a impedância típica de unidades nacionais de 20 MVA, além do mínimo da IEC;
- se o degrau ONAF usual é 25 ou 26,6 MVA;
- se a indústria brasileira costuma aterrar o neutro por resistor;
- o texto do IEEE 141 e da C37.91, que são pagos.

A Enel ET 407 vale só na área da Enel; outras concessionárias diferem, e a ABNT NBR 9030 está cancelada.

Não editei nada no repositório. Os temporários ficaram no scratchpad da sessão.

## 3. O que um comprador de data center exige

Legenda: [F] fato documentado · [M] prática de mercado (anúncios, escritórios de advocacia) · [I] inferência minha. Fiz 8 buscas e 9 leituras de páginas, e nada no repositório foi alterado.

### 1. Redundância do lado da concessionária

- **Usual.** [F] O Uptime não conta a rede para o Tier. Em Tier III/IV, o gerador é a fonte primária e não pode ter limite de horas com carga N. A falta de rede é "an expected operational condition", não uma falha. Isso está citado pela [Caterpillar](https://www.cat.com/en_ZA/by-industry/electric-power/Articles/White-papers/application-of-cat-generator-sets-in-tier-iii-and-tier-iv-data-centers.html) (sem data), pela [Cummins](https://mart.cummins.com/imagelibrary/data/assetfiles/0059642.pdf) e pela [DCD](https://datacenterdynamics.com/en/news/the-next-uptime-institute-tier-standard-topology) (o site devolveu 403; li a frase pelo resultado da busca).
- [F, fonte secundária] Pela [EPI](https://www.epi-ap.com/content/28/647), que é material de treinamento sem data, a TIA-942 pede no Rated-3 duas alimentações, que podem vir da mesma subestação, e no Rated-4 duas de subestações diferentes. Uma cláusula de autogeração aceita uma alimentação só, se os geradores forem de regime contínuo. Não achei exigência de transformador N+1 na entrada.
- **Veredito.** O ramal único não inviabiliza o sítio. Ele desconta o preço, mas não veta: com geradores e UPS, o comprador certifica Tier III.
- [I] A conta precisa aparecer na folha. 32 MW ÷ 0,92 = 34,8 MVA, ou 87% dos 40 MVA. Com um transformador fora sobram 18,4 MW (57,5% da demanda), e 13,6 MW vão para o gerador em toda manutenção de transformador.
- [I] Isso pesa mais em inferência do que em treino: a inferência atende usuário ao vivo, e o treino retoma do checkpoint.

### 2. O que o comprador valoriza

- **Usual.** [M] O que define "powered land" é o direito contratual à potência. A diligência olha capacidade, prazo, certeza e "is there sufficient redundancy in the grid to continue operations, perhaps at reduced power?" ([Linklaters, 2/6/2026](https://www.linklaters.com/insights/thought-leadership/powered-land/powered-land-an-emerging-strategy)).
- [F] Uma análise da Altus Group, publicada pela [Data Center Knowledge em 14/10/2026](https://datacenterknowledge.com/data-center-construction/ai-data-center-land-buying-hits-6b-as-power-premiums-rise), achou que a carga comprometida é o melhor preditor de preço. Sítios em 230 ou 500 kV saem a cerca de 2,4 vezes o preço dos sítios em 138 kV ou menos.
- **Exemplos reais**, só como referência:
  - [Atlanta](https://baxtel.com/listings/atlanta-10-50-mw) (atualizado em 27/10/2026): duas alimentações de 19,8 kV vindas de subestações diferentes, "fully redundant as either feed can fully support the facility"; transformadores redundantes para 13,2 kV, "10MVA of usable power".
  - [Seattle](https://baxtel.com/listings/seattle-wa-24-mw-turnkey) (1/10/2026): "on-site 50 MW substation is dual-fed by two 115 kV transmission lines".
  - [Dover](https://baxtel.com/listings/dover-de-35-mws) (25/11/2026): só "Available Power: 35 MW".
- **Veredito.** [I] Um sítio de 69 kV com ramal único fica no degrau de baixo, mas é plausível para 32 MW se o preço refletir isso. Os anúncios usam "available" quando não há redundância e "dual-fed" ou "fully redundant" quando há. Quem não tem redundância não fala nada, então declarar o limite já diferencia a empresa.

### 3. Limite de fornecimento

- **Usual.** [M] No "powered shell", o desenvolvedor entrega o prédio e a capacidade de rede garantida. UPS, geradores e refrigeração ficam fora, segundo a definição da DatacenterHawk citada pela [build.inc](https://build.inc/insights/powered-shell-data-centers) (publicada em 9/5/2026, atualizada em 22/11/2026). O mesmo texto cita a Miller Thomson: "If that boundary is vague, the project becomes a dispute."
- [F, fonte secundária] Do lado da distribuidora, a demarcação típica é o ponto de medição, definido no contrato de serviço. Vi isso no FAQ da [ENMAX](https://www.enmax.com/NewsAndEventsSite/Documents/Primary-Metered-Service-FAQ.pdf), só pelo resumo da busca. Não achei um padrão de mercado que ponha o limite nos terminais dos disjuntores de média tensão.
- **Veredito.** Sua proposta é plausível e até generosa: o "powered land" costuma parar na conexão ou na subestação. Ainda falta declarar quem fica com a medição, a proteção (relés e ajustes), a malha de terra, o SCADA, a operação e manutenção da subestação depois da venda, e a propriedade do ramal de 69 kV.
- **Redação proposta:** "Delivery point: outgoing terminals of the six 13.8 kV feeder breakers. Upstream: built, tested and energized by us. Downstream: the buyer's design."

### 4. A frase da folha

- **Veredito.** É honesta, mas tem um defeito técnico. "Firm" sugere N-1 de todo o suprimento, e com ramal radial único a capacidade firme contra a perda da linha é zero. Um engenheiro vai apontar isso. Já "Redundancy beyond that is the buyer's design" é exatamente a divisão de escopo do powered shell e soa profissional [I].
- **Redação proposta:**
  "Utility supply: one 69 kV radial line, 1.2 km. No second feed.
  Transformation: 2 × 20 MVA, 69/13.8 kV. Contracted demand: 32 MW.
  One transformer out: 20 MVA, or 18.4 MW at 0.92 power factor.
  Above 18.4 MW, or if the line trips, the load runs on the buyer's backup."
- [I] O engenheiro também vai perguntar se os 20 MVA são a potência sem ventilação forçada (ONAN) ou com ela (ONAF). Se o cânone disser 20/25 MVA ONAF, o N-1 sobe para 23 MW. Essa decisão é do proprietário.

### 5. 32 MW de TI ou de carga total?

- **Usual.** [F] A demanda contratada é medida na entrada, então é carga total (TI, refrigeração e perdas). A Linklaters diz que "Headline committed megawattage does not... translate directly into usable data centre capacity" e usa PUE 1,5 como estimativa de mesa.
- [F] O [Uptime 2025](https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2025) (julho de 2025) dá PUE médio global de 1,54, puxado pela frota antiga.
- [F] O [relatório do LBNL de dezembro de 2024](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf) dá média de 1,4 nos EUA em 2023 e de 1,15 a 1,35 em 2028, "combined with the increase in liquid-cooled AI servers".
- **Ordem de grandeza.** [I] Para inferência nova com refrigeração líquida em 2030, em clima quente brasileiro, PUE de 1,2 a 1,35. Isso dá de 24 a 27 MW de TI com a demanda cheia, e cerca de 14 a 15 MW no regime N-1.
- **Redação proposta:** "32 MW at the meter: about 25 MW of IT at a PUE near 1.3."

### O que não consegui confirmar

- O texto original do Uptime e da TIA-942, que são pagos. Li só fontes secundárias, e a DCD bloqueou o acesso.
- Alguma norma que exija transformador N+1 na entrada.
- Um anúncio real que use "N-1" ou "firm" literalmente. Um anúncio de Sugar Land, no Texas, com "14 MW of firm, delivered capacity" apareceu só no resumo da busca; não abri a página.
- A prática brasileira não foi pesquisada: se o contrato de uso do sistema de distribuição (CUSD) se transfere quando o sítio é vendido, se a distribuidora incorpora o ramal de 69 kV, e a classificação do 69 kV no subgrupo A3 da ANEEL. A primeira é central para a premissa da empresa e merece checagem, porque a Linklaters trata o direito contratual à potência como o ativo vendido.
- O PDF do LBNL traz a marca "embargoed", embora esteja no site oficial.
