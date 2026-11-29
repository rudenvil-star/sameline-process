# Lista longa: 25 empresas para 2035

**Resposta de Claude Code (Claude Opus 5.5) ao prompt `fase-1-ideia/02-lista-longa.md`, 27/11/2026.** Âncora lida: `AGENTS.md`, `docs/CASE.md` e `docs/IDEIAS.md` (Filtro, Tendências e Descartadas, que ainda estava vazia). Nenhum outro arquivo de `docs/` foi lido.

Como ler:
- **Fatos de 2026.** Vêm de IDEIAS.md › Tendências e levam o código da virada (A1, B8, C5…).
- **Preços e tamanhos de mercado.** São ordem de grandeza e estão marcados `[premissa]`.
- **Fatos de fora do mapa.** Estão marcados `[fora do mapa — conferir]`.
- **Pranchas.** Os números que aparecem nelas são ilustrativos e não são cânone. As frases entre aspas estão em inglês porque é a língua visível das pranchas.
- **Nomes.** São provisórios e não passaram por checagem de marca.

---

## Confiança, assinatura e responsabilidade

### 1. Perene: o passado assinado que ainda vale

_Setor: confiança digital · Mercado principal: Brasil · Produto principal: software e custódia · Cruzamento: sim_

- **Em uma frase:** a Perene re-sela, com assinatura e carimbo de tempo pós-quânticos, documentos de longa vida assinados com RSA, como escrituras, testamentos, procurações, prontuários e contratos de financiamento imobiliário. Também emite o laudo que prova, num inventário ou numa ação, que a assinatura antiga estava íntegra antes de o algoritmo cair.
- **Problema em 2035:** quem morre entre 2030 e 2035 deixa procurações, testamentos e escrituras assinados com um algoritmo que o NIST proíbe depois de 2035. Herdeiros, cartórios, bancos e juízes passam a discutir a autenticidade de uma assinatura que, em tese, já pode ser forjada. Sofrem cartórios e bancos com acervos de dezenas de milhões de documentos que precisam valer por 20 a 30 anos, e cada família que abre um inventário.
- **Por que só em 2035:** a assinatura antiga só vira suspeita quando o algoritmo é proibido (A1: deprecado depois de 2030, proibido depois de 2035) e quando a ameaça fica concreta (menos de 1 mi de qubits ruidosos bastam para quebrar o RSA-2048; a IBM promete 200 qubits lógicos em 2029). A re-selagem já é legal, porque a ICP-Brasil aceita ML-DSA desde jan/2026. Ela só tem valor se for feita **antes** da queda. A janela vai de 2026 a 2035, e o mercado nasce quando as datas ficam perto.
- **Quem paga, e quanto:**
  - cartórios pagam por ato re-selado (R$ 1–5);
  - bancos, hospitais e incorporadoras pagam custódia por acervo (R$ 0,10–0,50 por documento por ano);
  - advogados e herdeiros pagam o laudo de inventário (R$ 300–2.000).
  
  Com um acervo nacional de ~1 bi de documentos de longa vida `[premissa]`, o mercado fica na casa das centenas de milhões de reais por ano.
- **Por que ela domina:** o fosso é o tempo. A prova de que um documento estava íntegro em 2029 só pode ser produzida em 2029, e quem chega em 2033 não consegue recriar o passado. A primeira empresa a re-selar o acervo de um cartório vira o único elo da cadeia de custódia, e o laudo dela vira o precedente que os tribunais aceitam.
- **O que se mostra nas pranchas:**
  - o painel do acervo de um cartório: "14.2M documents · 92% resealed · 312 days until RSA is prohibited";
  - a árvore de custódia de um testamento, assinado com RSA em 2024, re-selado com ML-DSA em 2028 e com laudo emitido no inventário de 2034;
  - o selo que o juiz abre e verifica com um clique.
- **Origem:** cruzamento A1 × B1 (Pós-quântico × envelhecimento e herança, já no mapa). É a tensão 1.

### 2. Enxerto: troca a matemática, não a máquina

_Setor: confiança digital · Mercado principal: concessionárias e indústria dos EUA e da UE · Produto principal: hardware · Cruzamento: sim_

- **Em uma frase:** o Enxerto é um módulo de hardware que se acopla a equipamentos com criptografia embutida (medidores inteligentes, controladores industriais, catracas, terminais de pagamento). Ele assume a renovação de certificados a cada 47 dias e a troca para algoritmos pós-quânticos sem que o equipamento seja substituído.
- **Problema em 2035:** entre 2018 e 2028, concessionárias e indústrias instalaram milhões de equipamentos com RSA embutido e vida útil de 15 a 20 anos. Trocar um medidor custa dezenas de vezes mais do que o módulo. Não trocar significa duas coisas: um certificado vencido derruba a leitura, ou uma chave quebrável fica dentro de infraestrutura crítica. Quem não tem inventário criptográfico nem sabe onde está o problema.
- **Por que só em 2035:** duas datas se somam.
  - Em 15/03/2029 o certificado público passa a valer 47 dias, e a validação de domínio, 10 (A2). Um equipamento que fala com uma API pública passa a acompanhar uma cadeia que muda cerca de 8 vezes por ano, e a renovação manual deixa de ser viável.
  - O governo federal americano precisa de troca de chaves pós-quântica em sistemas críticos até 31/12/2030 e de assinaturas até 2031. A UE migra os casos de alto risco até 2030 (A1).
  
  Antes de 2029, renovar à mão uma vez por ano bastava.
- **Quem paga, e quanto:** concessionárias de energia, água e gás, operadores de transporte e indústrias. Pagam US$ 40–120 por módulo instalado, mais US$ 1–3 por dispositivo por mês de gestão `[premissa]`. Uma concessionária com 2 mi de medidores representa um contrato de US$ 100–250 mi em dez anos.
- **Por que ela domina:**
  - a homologação do módulo por fabricantes de equipamento e reguladores do setor elétrico é lenta e vira lista fechada;
  - a base instalada fica 15 anos no campo;
  - o inventário criptográfico (onde está cada chave, de que algoritmo, vencendo quando) é um dado que o cliente não reconstrói fora dela.
- **O que se mostra nas pranchas:**
  - a página de produto, com o módulo do tamanho de um maço de cartas encaixado num medidor: "Keep the machine. Change the math.";
  - o painel da frota: "1.8M devices · next expiry in 6 days · 0 expired this year";
  - o mapa de calor dos algoritmos migrando de RSA-2048 para ML-KEM, região por região.
- **Origem:** cruzamento A1 × A2 ("o mesmo inventário serve às duas mudanças", tensão de A2). É a tensão 1.

### 3. Contraprova: seguro para quem assina o que a máquina escreveu

_Setor: seguros e finanças · Mercado principal: Brasil · Produto principal: apólice (não-software) · Cruzamento: não_

- **Em uma frase:** a Contraprova é uma seguradora de responsabilidade profissional que cobre cálculos estruturais, balanços, pareceres e petições feitos por agentes de IA, desde que passem pelo seu protocolo de conferência. O certificado da conferência acompanha a ART, o balanço ou a peça.
- **Problema em 2035:** um engenheiro recebe num dia o que antes levava meses e assina sem conseguir revisar, com um erro escondido numa das 1.200 páginas. Engenheiros, contadores e advogados respondem pessoalmente. As seguradoras de responsabilidade civil profissional não sabem precificar trabalho de agente, e quem cobrava por hora perde a base de cálculo. São dezenas de milhares de escritórios expostos.
- **Por que só em 2035:** o horizonte dos agentes dobra a cada ~4 a 7 meses e chega a ~900 h, uns cinco meses de trabalho, por volta de 2030 `[projeção A5]`. O custo de um mesmo desempenho cai ~13× ao ano. O gargalo só deixa de ser produzir e passa a ser conferir quando o agente entrega meses de trabalho de uma vez. A exigência de um humano que assina (ART, balanço, petição) não muda.
- **Quem paga, e quanto:** escritórios de engenharia, contabilidade e advocacia pagam prêmio de 1–3% do honorário segurado, mais uma taxa de conferência por entregável `[premissa]`. Um escritório médio paga R$ 5–30 mil por mês. Com algumas dezenas de milhares de escritórios, são R$ 1–5 bi/ano em prêmios.
- **Por que ela domina:**
  - **Dado próprio de sinistros.** Ela sabe que tipo de erro cada família de agente comete em cada tipo de entregável, e por isso sabe onde mandar o humano olhar. A amostragem dela é menor e acerta mais.
  - **Efeito de dados.** Mais apólices geram mais sinistros, e mais sinistros calibram melhor o protocolo.
  - **Padrão.** Quando conselhos profissionais e juízes passam a aceitar o certificado como prova de diligência, ele vira referência.
- **O que se mostra nas pranchas:**
  - o certificado anexado a uma ART: "1,212 pages · 38 passages checked by a licensed engineer · 2 discrepancies fixed · covered up to R$ 5M";
  - o mapa de risco de um projeto, página por página, com as zonas que o protocolo mandou revisar;
  - a página institucional: "Sign what you didn't write. Safely."
- **Origem:** virada A5 (Agentes trabalham semanas, a conferência não acompanha). É a tensão 10.

### 4. Presença: a prova que o agente não faz por você

_Setor: educação e certificação · Mercado principal: Brasil · Produto principal: rede física de salas de exame · Cruzamento: sim_

- **Em uma frase:** a Presença é uma rede de salas de exame sem rede e com terminais lacrados. Nelas, engenheiros, contadores e advogados renovam a cada dois anos a prova de que sabem conferir o que os seus agentes produzem. Conselhos e seguradoras exigem o certificado de quem assina.
- **Problema em 2035:** quando qualquer prova remota pode ser feita por um agente, diploma e certificação online deixam de provar que o signatário sabe alguma coisa. Os conselhos respondem pela habilitação de 2–3 mi de profissionais que assinam `[premissa]`, mas não têm como medir quem ainda sabe achar o erro. O cliente e a seguradora pagam a conta.
- **Por que só em 2035:**
  - com o horizonte de ~900 h dos agentes em 2030 `[projeção A5]`, qualquer avaliação remota fica inútil;
  - o regulador já mostrou o caminho de volta ao presencial em profissões de risco: o Decreto 12.456/2025 proíbe EAD em Direito, Enfermagem e Psicologia, entre outras (B7);
  - o ECA Digital e o AI Act inverteram o ônus de provar a origem humana (B11).
  
  Antes de 2030, uma prova online ainda media uma pessoa.
- **Quem paga, e quanto:** o profissional ou o escritório paga R$ 400–1.200 por exame bienal, e seguradoras como a da ideia 3 dão desconto a quem está em dia. São R$ 0,5–1,5 bi/ano.
- **Por que ela domina:**
  - **Regulação.** É credenciada pelos conselhos.
  - **Infraestrutura.** As salas cobrem o país inteiro, e um concorrente leva anos para replicar.
  - **Dado próprio.** O banco de questões é calibrado contra erros reais de agentes: a prova testa justamente o erro que a máquina comete.
- **O que se mostra nas pranchas:**
  - a cabine sem rede, com papel e um terminal lacrado;
  - uma questão-modelo: "This load calculation was produced by an agent. It contains one error. You have 20 minutes.";
  - o certificado "Human-verified competence · Structural engineering · valid until 03/2037";
  - o painel de um conselho com a porcentagem de signatários em dia.
- **Origem:** cruzamento novo A5 × B11, com B7.

## Dinheiro, idosos e imposto

### 5. Apoio: a conta continua sua; o Pix estranho espera a sua filha

_Setor: seguros e finanças · Mercado principal: Brasil · Produto principal: software, sobre licença de instituição de pagamento · Cruzamento: sim_

- **Em uma frase:** o Apoio transforma a tomada de decisão apoiada, que o Código Civil prevê desde 2015 `[fora do mapa — conferir]`, num mandato de pagamento programável. O idoso em declínio cognitivo inicial mantém a conta e a autonomia. Cada pagamento fora do padrão, feito por ele ou por um agente em nome dele, espera a co-assinatura de um apoiador que ele mesmo escolheu.
- **Problema em 2035:**
  - ~3,9 mi de pessoas com demência `[premissa B6]`;
  - idosos que já são nativos do Pix (B8);
  - R$ 29 bi por ano perdidos em golpes (B9);
  - voz sintética, que faz "falei com meu filho" deixar de ser prova.
  
  Entre não fazer nada e a curatela, que é lenta, judicial e tudo ou nada, não existe meio-termo operacional. Sofrem o idoso, a filha que cuida e o banco que responde pelo MED.
- **Por que só em 2035:**
  - o Pix Automático substitui o débito automático, e agentes passam a pagar contas em nome das pessoas (A5 × B8);
  - a CIN obrigatória para benefício em jan/2028 (B10) dá identidade forte ao apoiador;
  - a coorte que tinha 50–59 anos em 2025 chega aos 60–69 com o patrimônio no Pix.
  
  Antes, o idoso não estava no Pix, e nenhum agente pagava por ele.
- **Quem paga, e quanto:** bancos pagam R$ 3–8 por conta apoiada por mês, porque o protocolo reduz perdas no MED e litígio. Famílias pagam R$ 20–40 por mês por funções extras. Com 2 mi de contas apoiadas `[premissa]`, são R$ 100–250 mi/ano.
- **Por que ela domina:**
  - **Regulação de fato.** O termo de apoio registrado vira o padrão que juízes e bancos aceitam como alternativa à curatela.
  - **Efeito de rede.** A integração por open finance com todos os bancos fecha o perímetro do idoso, e cada banco a mais torna o produto mais útil para os outros.
  - **Dado próprio.** O histórico de gasto de cada pessoa é o que detecta o desvio.
- **O que se mostra nas pranchas:**
  - a tela do idoso, com letra grande: "R$ 4,800 to a new account — waiting for Ana";
  - a tela da filha, com aprovar, recusar e o motivo da retenção;
  - o termo de apoio com os limites: "up to R$ 800 a week without notice; utilities always allowed";
  - o painel do banco com as perdas evitadas na carteira 60+.
- **Origem:** cruzamento A5 × B8 × B6 (Agentes que pagam × Pix Automático × demência, já no mapa), com B9 e B10. É a tensão 5.

### 6. Lastro: o imposto retido vira capital de giro

_Setor: seguros e finanças · Mercado principal: Brasil · Produto principal: software financeiro · Cruzamento: sim_

- **Em uma frase:** o Lastro antecipa ao pequeno fornecedor B2B o saldo credor de IBS e CBS que o split payment torna visível e certo, pagamento a pagamento, e usa o próprio trilho do imposto como garantia. Ao comprador grande, vende a certidão em tempo real de que o fornecedor recolheu.
- **Problema em 2035:** com o imposto retido no pagamento, acaba o float de caixa. Como o crédito do comprador depende de o fornecedor ter recolhido, os compradores grandes passam a cortar fornecedores duvidosos. O pequeno fornecedor perde caixa e cliente ao mesmo tempo, numa transição que dura até 2033.
- **Por que só em 2035:** a CBS é cobrada de fato em 2027, o split payment B2B fica obrigatório em 2028 `[previsto — C1]`, ICMS e ISS somem em 2033, e cada Pix comercial passa a carregar o imposto (B8). Antes, o crédito tributário era incerto e só aparecia meses depois, na apuração, por isso não servia de garantia.
- **Quem paga, e quanto:** fornecedores pagam 1–2% ao mês sobre o crédito antecipado. Compradores pagam assinatura pela certidão de fornecedores (R$ 2–20 mil/mês). Com dezenas de bilhões de reais em saldo credor circulando `[premissa]`, a receita chega à casa do bilhão.
- **Por que ela domina:**
  - **Dado próprio.** Ela vê o fluxo de split de cada fornecedor em tempo real e precifica o risco melhor que o banco.
  - **Efeito de rede de dois lados.** Compradores que exigem a certidão trazem os seus fornecedores, e fornecedores certificados atraem compradores.
- **O que se mostra nas pranchas:**
  - o extrato do fornecedor: "Today's sales: R$ 48,210 · IBS/CBS withheld: R$ 12,540 · credit available: R$ 3,880 · Advance now";
  - o painel do comprador, com 300 fornecedores em verde, amarelo e vermelho;
  - o gráfico da transição de 2027 a 2033, com o float sumindo ano a ano.
- **Origem:** cruzamento B8 × C1 (Pix × reforma tributária, já no mapa). É a tensão 7.

## Energia, rede e indústria

### 7. Vertedouro: computação feita com a energia que o país jogaria fora

_Setor: energia e computação · Mercado principal: compradores globais de computação (os ativos ficam no Brasil) · Produto principal: infraestrutura física · Cruzamento: sim_

- **Em uma frase:** o Vertedouro instala data centers em contêiner atrás do medidor de parques eólicos e solares que o ONS corta no Nordeste. Vende computação interruptível (treino de modelos, processamento em lote, agentes que trabalham semanas) a quem aceita esperar em troca de preço.
- **Problema em 2035:** são dois lados.
  - Parques no Ceará e no Rio Grande do Norte ficam desligados até 80% do tempo em alguns meses, com energia de custo marginal zero e sem comprador. Num único dia, 14,3 GW foram cortados (A7).
  - Data centers não conseguem conexão: São Paulo liberou 228 MW para três projetos, e a carga vai de 355 MW a 3,55 GW em 2030 (A6).
- **Por que só em 2035:** três fatores só coincidem no fim da década.
  - A conexão vira o recurso escasso (A6).
  - O parque cortado já tem conexão e energia sobrando (A7).
  - As baterias leiloadas para 2028 atendem o pico, não o gerador.
  
  Além disso, cresce a carga que tolera interrupção: agentes com horizonte de centenas de horas não precisam de resposta imediata (A5). E o Redata (100% de energia renovável, 0,05 L/kWh) favorece quem usa resfriamento seco.
- **Quem paga, e quanto:** laboratórios de IA e empresas que rodam agentes em lote, de qualquer país, pagam a GPU-hora 30–50% abaixo da computação firme. O gerador recebe aluguel e vende energia que seria descartada. Cada 100 MW de computação rende centenas de milhões de dólares por ano `[premissa]`.
- **Por que ela domina:**
  - os bons sítios (corte alto, conexão existente, terreno) são finitos e ficam presos em contratos exclusivos de 15 anos;
  - o escalonador que prevê o corte do ONS com horas de antecedência treina com o histórico de corte de cada parque, um dado próprio;
  - o resfriamento seco no semiárido é engenharia que ela fez primeiro.
- **O que se mostra nas pranchas:**
  - o mapa do Nordeste ao vivo: "4.1 GW curtailed right now · 612 MW computing";
  - a fila do cliente com a janela prevista: "energy window: 10:40–16:10";
  - a fatura: "61% of this job ran on energy that would have been discarded".
- **Origem:** cruzamento A6 × A7, com A5 (Energia sobrando × Redata × calor e água no semiárido, já no mapa). É a tensão 4.

### 8. Religa: a fábrica que perdeu o imposto tem o que o data center não consegue

_Setor: imobiliário industrial · Mercado principal: Brasil · Produto principal: ativos físicos · Cruzamento: sim_

- **Em uma frase:** a Religa compra fábricas e centros de distribuição que perdem a razão de existir quando a guerra fiscal acaba. Revende o que eles têm de mais valioso em 2035: a conexão de alta tensão já contratada com a rede. Os compradores são data centers e indústrias eletrointensivas que esperariam anos na fila.
- **Problema em 2035:** entre 2029 e 2033 os benefícios de ICMS encolhem e acabam (C1). Plantas instaladas pela alíquota, e não pela logística, viram passivo para os donos. No mesmo período, a conexão à rede vira o gargalo de quem quer crescer em carga elétrica (A6). Um lado tem a ligação e não tem razão para ficar; o outro tem a demanda e não tem a ligação.
- **Por que só em 2035:** as duas curvas se cruzam exatamente entre 2029 e 2033. O ICMS é extinto em 2033. A carga dos data centers chega a 3,55 GW em 2030, e há disputas por capacidade de transmissão desde 2026. Antes, a fábrica tinha razão fiscal para ficar, e a rede ainda tinha folga.
- **Quem paga, e quanto:** data centers e indústrias pagam pelo sítio "energizado" um prêmio equivalente aos anos de fila que evitam. Os vendedores recebem por um ativo que valeria perto de zero. A margem é de dezenas a centenas de milhões de reais por sítio `[premissa]`.
- **Por que ela domina:**
  - um inventário próprio de sítios industriais com conexão, subestação e capacidade contratada, dado que ninguém compilou porque até 2028 ninguém precisava dele;
  - o know-how de transferir com o sítio o contrato de uso do sistema `[premissa a checar: se o contrato é transferível]`;
  - o pipeline montado antes de o mercado perceber.
- **O que se mostra nas pranchas:**
  - o mapa "Energized Brazil": 312 sítios, MW disponíveis e distância até a fibra;
  - a ficha de um sítio: antiga fábrica de eletrodomésticos, 80 MW de conexão, subestação de 138 kV, "available in 90 days";
  - o antes e depois do galpão convertido.
- **Origem:** cruzamento novo C1 × A6 (fim da guerra fiscal × fila da rede).

### 9. Lingote: alumínio que segue o vento

_Setor: metais e materiais · Mercado principal: compradores europeus · Produto principal: alumínio primário · Cruzamento: sim_

- **Em uma frase:** o Lingote é uma fundição de alumínio primário no Nordeste, com cubas que modulam a potência ao longo do dia para consumir a energia eólica e solar que o ONS cortaria. Vende à Europa lingote com emissão medida por instalação.
- **Problema em 2035:** em 2026, a exportação brasileira de lingote de alumínio para a UE caiu 47%, porque o CBAM exige emissão por produto e rota (C3). A gratuidade europeia zera até 2034, e o alumínio de alto carbono fica cada vez mais caro na alfândega. Enquanto isso, o Nordeste descarta GW de energia renovável (A7). O fabricante europeu de carro, embalagem e construção precisa de alumínio de baixo carbono provado.
- **Por que só em 2035:** o custo do CBAM sobe todo ano até 2034. O corte no Nordeste é estrutural, e as baterias de 2028 não atendem o gerador. A modulação de potência em cubas, ainda experimental nos anos 2020, vira operação padrão `[premissa]`. Antes, nem o prêmio europeu nem a energia descartada existiam nessa escala.
- **Quem paga, e quanto:** fabricantes europeus pagam o preço do alumínio mais um prêmio de baixo carbono. Com 300 mil t/ano a ~US$ 2.500/t `[premissa]`, são ≈ US$ 750 mi/ano.
- **Por que ela domina:**
  - contratos longos de energia vertida a custo imbatível;
  - o dado verificado por instalação, que tira o produto do valor padrão;
  - a localização junto à energia: a fundição funciona como a bateria que o ONS não leiloou.
- **O que se mostra nas pranchas:**
  - o gráfico de um dia, com a potência das cubas acompanhando a curva de corte;
  - o certificado do lote, com a tCO2/t medida;
  - a fundição desenhada com o parque eólico ao fundo;
  - o painel do comprador europeu com os certificados CBAM evitados.
- **Origem:** cruzamento novo A7 × C3.

### 10. Segunda Carga: a bateria do ônibus vive três vezes

_Setor: metais e materiais · Mercado principal: Brasil · Produto principal: baterias de segunda vida e material reciclado · Cruzamento: sim_

- **Em uma frase:** a Segunda Carga compra as baterias dos ônibus elétricos quando elas saem do ônibus e monta com elas armazenamento na própria garagem, que corta o pico da recarga noturna. No fim, recicla o material com certificado de conteúdo reciclado aceito pela bateria europeia.
- **Problema em 2035:** as baterias da leva de ônibus de 2024–2026 chegam ao fim de vida em 2032–2035 `[premissa: 8–10 anos]`, sem cadeia de segunda vida. Só São Paulo chegou a 2.009 ônibus elétricos em 2026 (C10). O pico elétrico migra para as garagens à noite. E, a partir de 2028, todo ônibus novo em SP precisa ser não fóssil, o que multiplica o volume.
- **Por que só em 2035:** o volume de baterias velhas só aparece quando a primeira leva chega ao fim de vida, por volta de 2032–2035. A UE exige conteúdo reciclado mínimo a partir de 18/08/2031 (16% de cobalto, 6% de lítio e 6% de níquel) e passaporte da bateria desde 2027 (C9). Antes, não havia nem bateria velha nem comprador para reciclado com origem.
- **Quem paga, e quanto:**
  - operadoras de ônibus vendem a bateria em vez de pagar o descarte;
  - essas mesmas operadoras pagam o armazenamento como serviço e economizam na demanda contratada;
  - fabricantes de células pagam prêmio pelo reciclado certificado.
  
  Com 10 mil ônibus a ~350 kWh `[premissa]`, são ~3,5 GWh de baterias, ou centenas de milhões de reais por ano.
- **Por que ela domina:**
  - **Custo de troca.** O contrato de recompra é assinado junto com a compra do ônibus.
  - **Sítio físico.** A garagem já está conectada à rede.
  - **Dado próprio.** Ela é a única com o histórico de saúde de cada módulo, porque acompanha o passaporte desde o primeiro dia.
- **O que se mostra nas pranchas:**
  - a garagem como subestação: "South Garage: 212 buses charging · 6.1 MWh of second-life storage shaving the peak";
  - o passaporte de um módulo: no ônibus em 2026, na garagem em 2034, reciclagem prevista para 2039;
  - o certificado de conteúdo reciclado entregue a um comprador europeu.
- **Origem:** cruzamento novo C10 × C9 (baterias de ônibus sem segunda vida × conteúdo reciclado europeu).

## Carbono e origem

### 11. Pegada: o dado que tira o aço do valor padrão

_Setor: clima e carbono · Mercado principal: importadores da UE e os seus fornecedores de fora dela · Produto principal: verificação acreditada com medição física · Cruzamento: sim_

- **Em uma frase:** a Pegada é uma verificadora acreditada. Instala medição contínua de emissões em fornos e linhas de siderúrgicas, fundições e fábricas de peças fora da Europa, e entrega ao importador europeu o dado por instalação que tira o produto do valor padrão do CBAM.
- **Problema em 2035:** o importador europeu paga CBAM pela emissão do que compra. Sem dado verificado, paga pelo valor padrão, e o aço a carvão vegetal e o alumínio hídrico, que têm emissão real baixa, perdem a vantagem (C3). A extensão proposta para 2028, a ~180 produtos a jusante, leva o mesmo problema ao fornecedor de peça, que não tem a estrutura de uma siderúrgica. E os verificadores são poucos.
- **Por que só em 2035:** a venda de certificados começa em fev/2027 e a gratuidade europeia zera até 2034, então a diferença entre o valor padrão e o real vale mais a cada ano. O MRV do SBCE, em ondas até 2031 (C2), faz o mesmo dado servir ao mercado brasileiro. Antes de 2027, esse dado não tinha preço.
- **Quem paga, e quanto:** importadores e exportadores dividem o valor capturado: a diferença entre o padrão e o real vezes o preço do certificado, que pode passar de €100 por tonelada de aço `[premissa]`. A verificadora cobra €100 mil–1 mi por instalação por ano. Com mil instalações, são centenas de milhões de euros.
- **Por que ela domina:**
  - a acreditação nos dois regimes, UE e SBCE, é escassa e lenta;
  - trocar de verificadora reinicia a série contínua de medição da instalação, então ninguém troca no meio;
  - um importador que exige o selo de todos os fornecedores traz dezenas deles de uma vez.
- **O que se mostra nas pranchas:**
  - a declaração de uma usina, com o medido e o padrão lado a lado e a economia em euros por tonelada;
  - o painel de um importador em Roterdã, com os seus 40 fornecedores no mapa;
  - o sensor na chaminé, com o lacre e a leitura ao vivo.
- **Origem:** cruzamento C3 × C2 (CBAM com SBCE, destaque da frente C). É a tensão 2.

### 12. Ajuste: a tonelada que o país vende e não conta duas vezes

_Setor: clima e carbono · Mercado principal: companhias aéreas do mundo e países com floresta · Produto principal: software (registro e leilão) · Cruzamento: não_

- **Em uma frase:** o Ajuste é uma infraestrutura de leilão e registro que permite a países com floresta (Brasil, Peru, Colômbia, Congo, Indonésia) vender a companhias aéreas toneladas autorizadas com ajuste correspondente. Garante que cada tonelada vendida sai, de fato, da conta da meta nacional.
- **Problema em 2035:** na primeira fase do CORSIA, a demanda é de ~200 mi de créditos contra ~43 mi disponíveis (C4). Na fase 2 (2027–2035), o esquema vale para todos os Estados da OACI. Cada tonelada de REDD+ vendida a uma aérea estrangeira sai da NDC do país vendedor, e autorizar, contar e auditar vira o gargalo. Sofrem as aéreas, que não acham crédito elegível, e os governos, que não sabem quanto podem vender sem comprometer a própria meta.
- **Por que só em 2035:** a quitação da fase 1 vence em jan/2028, a fase 2 vai até 2035, e as NDCs têm 2035 como ano-meta. No Brasil, as alternativas ao SAF caem para 5% da meta a partir de 2030. Antes, o crédito voluntário não exigia ajuste correspondente, e ninguém precisava de um registro soberano.
- **Quem paga, e quanto:** o país anfitrião paga 1–3% do valor leiloado, e as aéreas pagam por tonelada. Com centenas de milhões de toneladas a US$ 20–40 `[premissa]`, o mercado é de bilhões de dólares, e a receita, de dezenas a centenas de milhões.
- **Por que ela domina:**
  - vira o registro de referência, e o país que o adota não troca no meio de um período de compromisso;
  - tem efeito de rede de dois lados: mais países ofertando atraem mais aéreas, e vice-versa;
  - nenhum concorrente começa com uma trilha de auditoria aceita pela OACI.
  
  Não é um marketplace qualquer: o que ela vende é a contabilidade soberana, não o encontro entre comprador e vendedor.
- **O que se mostra nas pranchas:**
  - a tela de um leilão: "Lot PE-2033-04 · 2.1 Mt authorized · corresponding adjustment posted · 14 airlines bidding";
  - o contador de NDC de um país: quanto já vendeu e quanto ainda precisa cortar em casa;
  - o certificado de uma tonelada, com a cadeia floresta → autorização → ajuste → aposentadoria.
- **Origem:** virada C4, com a NDC de C2.

### 13. Ferra: o RG do bezerro, desde o primeiro dia

_Setor: agro · Mercado principal: Brasil · Produto principal: hardware (brincos e leitores) · Cruzamento: sim_

- **Em uma frase:** a Ferra combina brinco eletrônico com leitores solares instalados em bebedouros, cochos e currais. Os leitores registram cada movimentação do bezerro desde o nascimento e falam direto com o satélite. Essa história é o que o frigorífico exportador compra junto com o boi.
- **Problema em 2035:** a partir de 1/1/2033 é proibido movimentar bovino sem identificação individual, e a EUDR exige casar animal, GTA e polígono (C5). O frigorífico enxerga o fornecedor direto, mas não o criador de bezerro duas transações antes. O pequeno criador, sem leitor nem sinal, arca com o custo. O rebanho é de 234 mi de cabeças.
- **Por que só em 2035:** valem três datas: a regra de 2033 (Portaria SDA 1.331/2025), o prazo do Pará em 31/12/2030 e a EUDR desde dez/2026. Além disso, o celular direto do satélite (7.500 satélites em 2032 e 15 mil em 2035, A3) cobre o pasto onde não há 4G. O leitor do cocho transmite sem torre.
- **Quem paga, e quanto:** o frigorífico exportador paga R$ 5–15 por cabeça com história completa, porque é isso que abre a UE. O criador recebe o brinco subsidiado. Com dezenas de milhões de abates por ano `[premissa]`, são R$ 200–600 mi/ano.
- **Por que ela domina:**
  - a história de um animal não se recria depois: só quem registrou o nascimento em 2031 prova a origem do boi abatido em 2034;
  - os leitores em pontos de água viram rede, e cada fazenda vizinha amplia a cobertura do trânsito;
  - a integração com a GTA de cada estado é lenta de copiar.
- **O que se mostra nas pranchas:**
  - a "certidão do boi": a linha do tempo do brinco, com o nascimento, três movimentações e polígonos sem desmatamento;
  - o mapa do pasto com os leitores e o ícone de satélite;
  - o painel do frigorífico: "Lot 88: 96% full history from birth".
- **Origem:** cruzamento C5 × A3. É a tensão 3, o bezerro invisível.

### 14. Talhão: o cacau prova de onde veio

_Setor: agro · Mercado principal: pequenos produtores da África Ocidental e Oriental e importadores europeus · Produto principal: software e serviço de campo · Cruzamento: sim_

- **Em uma frase:** o Talhão atesta, talhão por talhão, que o cacau e o café de pequenos produtores de Costa do Marfim, Gana, Etiópia e Uganda não vêm de área desmatada depois da data de corte da EUDR. O polígono é caminhado pelo próprio produtor, num celular que fala com o satélite. Contra esse atestado, a empresa adianta dinheiro da safra.
- **Problema em 2035:** a EUDR exige a geolocalização de cada parcela, e milhões de pequenos produtores não têm sinal, título nem cadastro. O importador europeu corta quem não prova, e o pequeno perde o único mercado que paga prêmio. É o mesmo bezerro invisível do Brasil, em outra cultura e outro continente.
- **Por que só em 2035:** a EUDR vale desde 30/12/2026 para grandes e médios operadores e desde 30/06/2027 para micro e pequenos (C5). O celular direto do satélite, com 15 mil satélites em 2035 e faixas decididas na WRC-27 (A3), põe qualquer aparelho barato em rede no meio da roça. Antes, o polígono exigia um técnico com GPS e uma visita por talhão.
- **Quem paga, e quanto:** traders e importadores europeus pagam US$ 10–30 por tonelada atestada `[premissa]`, e cooperativas pagam juros pelo adiantamento de safra. Com milhões de toneladas por ano, a receita fica na casa das dezenas de milhões de dólares, com o crédito por cima.
- **Por que ela domina:**
  - o registro de polígonos tem histórico anual, e o atestado de 2035 vale porque existe o de 2031;
  - as cooperativas ficam presas pelo crédito;
  - os importadores a aceitam como due diligence e não querem um segundo padrão.
- **O que se mostra nas pranchas:**
  - o celular de uma produtora, com o traçado do talhão sobre a imagem de satélite e "signal: satellite";
  - o atestado, com a série de cobertura florestal do talhão;
  - o painel do importador, com a porcentagem do volume atestado por cooperativa.
- **Origem:** cruzamento C5 × A3, aplicado fora do Brasil.

### 15. Rastro: a caixa-preta da pulverização

_Setor: agro · Mercado principal: Brasil · Produto principal: hardware · Cruzamento: sim_

- **Em uma frase:** o Rastro é uma caixa-preta homologada para drones de pulverização. Grava produto, dose, polígono, vento e altura de cada voo, e avisa por satélite os apicultores e vizinhos no raio da aplicação antes da decolagem.
- **Problema em 2035:** a frota de drones agrícolas passou de ~3 mil em 2021 para ~35 mil em 2025, e só ~31% aparecem com registro ativo no MAPA (A9). Quando o defensivo atinge um vizinho, um apiário ou uma área protegida, ganha a disputa quem tem o registro do voo, e hoje ninguém tem. O prestador pequeno enfrenta prova teórica, habilitação e documentação ao mesmo tempo.
- **Por que só em 2035:** o RBAC 100 (jun/2026) e o fim da dispensa da prova teórica, em 01/01/2027, apertam a regra enquanto a frota cresce dez vezes em quatro anos. E o aviso ao apicultor no campo só funciona quando o celular dele recebe mensagem sem torre (A3, 2032–2035).
- **Quem paga, e quanto:** prestadores e cooperativas pagam R$ 1.500–3.000 pela caixa e R$ 0,50–2 por hectare registrado. Seguradoras de responsabilidade dão desconto a quem usa. Com uma frota de ~100 mil drones `[premissa]`, são R$ 200–500 mi/ano.
- **Por que ela domina:** vira o padrão de prova aceito por seguradoras, MAPA e Justiça, porque o registro só vale se vier lacrado de um equipamento homologado. E o histórico de deriva por produto, clima e terreno é o que permite precificar o seguro.
- **O que se mostra nas pranchas:**
  - o relatório de um voo, com o polígono e a nuvem de deriva calculada;
  - a mensagem no celular do apicultor: "Fungicide application 1.2 km from your hives, tomorrow 06:00–07:30";
  - a tela de uma disputa, com o laudo de voo.
- **Origem:** cruzamento novo A9 × A3.

## Clima, cidade e saneamento

### 16. Gatilho: quem mede o evento decide quem recebe

_Setor: seguros e finanças (infraestrutura de medição para seguro) · Mercado principal: Brasil · Produto principal: hardware (rede de estações) · Cruzamento: sim_

- **Em uma frase:** o Gatilho é uma rede de estações hidrometeorológicas blindadas, que falam direto com o satélite. Produz o índice auditável que dispara o seguro paramétrico de municípios e do fundo nacional de catástrofes.
- **Problema em 2035:** só ~9% das perdas climáticas brasileiras têm seguro, contra ~45% no mundo. Nas enchentes do RS, só 6,6% de ~R$ 90 bi estavam segurados (C7). Quando o município vira segurado, ele precisa de um gatilho que ninguém conteste, mas as estações não cobrem o território. E quando a enchente derruba as torres, a medição some justamente no evento.
- **Por que só em 2035:** a Lei 15.526/2026 regulamenta o Fundo de Catástrofe rural. A SUSEP propõe um piloto paramétrico municipal para 2028–2030 e um Cat Pool depois (C7). A constelação que fala direto com o celular (A3) dá, até 2035, uplink barato e independente de torre em qualquer ponto.
- **Quem paga, e quanto:** seguradoras, resseguradoras e o Cat Pool licenciam o índice por apólice. Municípios e estados pagam a estação: R$ 20–60 mil instalada, mais R$ 1–3 mil por mês. Com ~10 mil estações `[premissa]`, são R$ 200–400 mi/ano.
- **Por que ela domina:**
  - o índice é escrito no contrato, e trocar de medidor obriga a reescrever apólice e resseguro;
  - a série histórica própria cresce a cada ano e é o que o atuário precisa;
  - a estação é lacrada e redundante, e a leitura é assinada na origem.
- **O que se mostra nas pranchas:**
  - o painel de um evento ao vivo: "Station 0417 · river level 18.4 m · trigger 17.0 m reached at 03:12 · R$ 12M payout released";
  - o mapa de estações por bacia;
  - a estação no poste, com painel solar e antena;
  - o certificado de leitura, com a assinatura.
- **Origem:** cruzamento A3 × C7 (Satélite no celular × seguro paramétrico, já no mapa). É a tensão 6.

### 17. Refúgio: o dia de calor em que ninguém fica sozinho

_Setor: cuidado de idosos · Mercado principal: Brasil · Produto principal: rede física de acolhimento · Cruzamento: sim_

- **Em uma frase:** o Refúgio é uma rede de salas climatizadas em farmácias, igrejas e centros-dia. Quando o índice de calor passa do gatilho, busca em casa os idosos que moram sozinhos, com van, hidratação e checagem de remédio. Quem paga é um seguro paramétrico de calor contratado pela prefeitura.
- **Problema em 2035:** a exposição de idosos a calor perigoso cresceu ~10 vezes desde 1981–2000, e o calor mata primeiro o idoso sozinho e sem cuidador pago. Entre os mais pobres, 99,2% dependem da família, que trabalha até mais tarde por causa da reforma (B6). Cada onda de calor gera um pico de internação e de óbito que a prefeitura e o plano pagam sem ter planejado.
- **Por que só em 2035:** os idosos superam as crianças por volta de 2029 (B1). A revisão da NR-15 transforma o calor em risco precificado (C8). E o piloto paramétrico municipal de 2028–2030 (C7) dá à prefeitura um dinheiro que só aparece no dia do evento, exatamente quando a ativação custa.
- **Quem paga, e quanto:** prefeituras pagam o prêmio do seguro de calor, R$ 1–5 mi/ano para uma cidade média `[premissa]`, e a apólice paga cada ativação. Planos de saúde pagam por beneficiário idoso inscrito, porque a internação evitada vale mais que a mensalidade.
- **Por que ela domina:**
  - tem um cadastro de idosos vulneráveis por endereço, feito com as unidades básicas de saúde e com consentimento, um dado que ninguém mais tem;
  - tem a rede de salas contratadas;
  - desenha o produto com a seguradora, que constrói a apólice paramétrica em cima da capacidade de ativação dela.
- **O que se mostra nas pranchas:**
  - o "heat mode" ativado: "41°C · 1,230 seniors called · 87 picked up · 0 deaths in the program";
  - a tela do motorista, com a rota da manhã;
  - a sala, com cadeiras, água e o cartaz;
  - a apólice de calor da prefeitura, com gatilho e pagamento.
- **Origem:** cruzamento C8 × B6 (Calor × envelhecimento × lacuna de cuidado, já no mapa), com C7.

### 18. Ramal: o banheiro que chega pronto e prova que ligou

_Setor: construção · Mercado principal: Brasil · Produto principal: módulo pré-fabricado · Cruzamento: sim_

- **Em uma frase:** o Ramal fabrica e instala em um dia o "ramal pronto": um banheiro modular pré-fabricado mais a ligação da casa à rede de esgoto. Um sensor de vazão prova ao regulador que a casa está, de fato, ligada.
- **Problema em 2035:** o marco legal exige 90% de coleta e tratamento de esgoto em 2033, e em 2024 eram 56,7% (C6). A rede chega à rua, mas a casa não liga: falta banheiro adequado, falta dinheiro para a obra interna, falta pedreiro. A concessionária com meta em contrato é multada, e o regulador não consegue separar a ligação real da declarada.
- **Por que só em 2035:** o relógio de 2033, escrito nos contratos pós-2020 (C6), encontra o choque de horas: 40 h semanais por volta de dez/2027 (B3) e uma geração menor entrando no mercado (B1). As duas coisas encarecem a obra artesanal. A fábrica troca três dias de pedreiro dentro da casa por um dia de montagem. Antes de 2030, não havia multa iminente nem escassez de mão de obra.
- **Quem paga, e quanto:** concessionárias pagam R$ 4–8 mil por ligação verificada `[premissa]`. Programas sociais subsidiam a família, que paga o restante em parcelas na conta de água. Com milhões de domicílios a ligar até 2033–2035, o mercado é de bilhões de reais.
- **Por que ela domina:**
  - a escala de fábrica faz o custo unitário cair com o volume;
  - tem contratos-quadro com as concessionárias;
  - o regulador passa a aceitar a leitura do sensor como prova de entrega, e ela vira o padrão de fato da "ligação real".
- **O que se mostra nas pranchas:**
  - a casa antes e depois, numa linha do tempo de oito horas;
  - o painel da concessionária: "2033 target: 90% · verified connections: 87.4% · declared, not verified: 3.1%";
  - o módulo saindo do caminhão;
  - o comprovante enviado à agência reguladora.
- **Origem:** cruzamento novo C6 × B3, com B1, a partir da tensão de C6 entre entrega real e entrega declarada.

### 19. Gasômetro: o metano da estação de esgoto paga a estação

_Setor: saneamento · Mercado principal: Brasil · Produto principal: planta física, operada por 20 anos · Cruzamento: sim_

- **Em uma frase:** o Gasômetro constrói, financia e opera por 20 anos unidades modulares que capturam o metano das estações de tratamento de esgoto novas e o vendem como biometano. A unidade se paga com o combustível e com a redução de emissões exigida no mercado regulado de carbono.
- **Problema em 2035:** para cumprir 2033, o investimento em saneamento precisa subir ~65% (foram R$ 29 bi contra R$ 48 bi/ano necessários, C6), e centenas de estações novas nascem ao mesmo tempo. As concessionárias que correm para a meta entram no SBCE como emissoras de metano (C2), uma conta nova em cima de um orçamento que já não fecha.
- **Por que só em 2035:** só a corrida de 2033 produz centenas de estações novas ao mesmo tempo. O MRV obrigatório chega a resíduos e esgoto até 2029, com a primeira alocação prevista para 2030 (C2). Antes, o metano da estação era queimado ou solto, sem preço.
- **Quem paga, e quanto:** a concessionária não põe capital: divide a receita do biometano e evita o custo de cota. Frotas e indústrias compram o biometano. Cada estação grande gera milhões de reais por ano `[premissa]`.
- **Por que ela domina:**
  - os contratos de 20 anos são assinados enquanto a estação ainda está em obra, e depois que a obra fecha não cabe outro;
  - os módulos padronizados derrubam o custo a cada unidade;
  - o MRV já é aceito pelo SBCE.
- **O que se mostra nas pranchas:**
  - o diagrama de uma estação com a unidade acoplada;
  - o painel: "North Plant: 4,200 m³ of biomethane a day · 31,000 tCO2e avoided this year";
  - caminhões de coleta abastecendo no portão;
  - o contrato-tipo de 20 anos.
- **Origem:** cruzamento C6 × C2. Vem da tensão de C2: as concessionárias que correm para a meta de saneamento entram no SBCE como emissoras de metano.

## Saúde e cuidado

### 20. Força: perder gordura sem perder a perna

_Setor: saúde e farma · Mercado principal: Brasil · Produto principal: rede física de estações de treino · Cruzamento: sim_

- **Em uma frase:** a Força é uma rede de estações de treino de força de 40 m² dentro de farmácias e condomínios, com medição de massa muscular a cada visita. Os planos de saúde a contratam para que o idoso que usa semaglutida genérica perca gordura sem perder músculo.
- **Problema em 2035:** a caneta vira uso contínuo de massa, e o gargalo passa a ser a perda de músculo em idosos, a adesão e o reganho de peso (A10, B5). Perder massa magra aos 70 anos significa queda, fratura de quadril e internação. Planos, empregadores e SUS não sabem precificar o uso crônico.
- **Por que só em 2035:** a patente caiu em 2026, o primeiro genérico saiu em ago/2026, e a caneta deve cair ~40% `[projeção]`. A pressão por cobertura no SUS e na ANS vem em 2027–2030, e os idosos superam as crianças por volta de 2029 (B1). O idoso usando GLP-1 barato, numa escala de milhões, só existe no fim da década.
- **Quem paga, e quanto:** as operadoras pagam R$ 80–150 por vida acompanhada por mês, num contrato por resultado medido em menos quedas e menos internações na carteira. Empregadores pagam pelos seus funcionários, e o usuário paga coparticipação. Com 500 mil vidas `[premissa]`, são R$ 0,5–0,9 bi/ano.
- **Por que ela domina:**
  - **Dado próprio.** Tem a base longitudinal de composição corporal de usuários de GLP-1. Ninguém mais sabe quanto músculo um idoso perde por mês de caneta e quanto treino compensa, e é esse dado que permite o contrato por resultado.
  - **Pontos físicos.** Ocupa farmácias com exclusividade.
  - **Contratos longos.** Fecha contratos de três a cinco anos.
  
  Não é academia nem aplicativo de bem-estar. É um contrato de risco com o plano, executado em pontos físicos.
- **O que se mostra nas pranchas:**
  - o "muscle statement" do usuário: "fat −6.2 kg · lean mass +0.3 kg since you started";
  - o painel do plano, com as quedas evitadas na carteira 65+;
  - a estação desenhada no fundo da farmácia;
  - a receita do médico: "Força, twice a week".
- **Origem:** cruzamento novo B5 × B1, com A10, a partir da tensão 9 (depois da caneta).

### 21. Molde: peptídeo feito fora da lista

_Setor: saúde e farma · Mercado principal: farmacêuticas e biotechs dos EUA · Produto principal: fábrica (manufatura sob contrato) · Cruzamento: sim_

- **Em uma frase:** a Molde é uma fábrica de peptídeos em escala no Brasil, nascida para o genérico de semaglutida. Fabrica, sob contrato, princípios ativos para farmacêuticas americanas que precisam de fornecedor fora da China.
- **Problema em 2035:** o BIOSECURE tira dos contratos federais americanos as empresas de biotecnologia "of concern". Os contratos antigos ficam protegidos até ~2033 (A11), e depois disso as biotechs que dependem de fornecedor chinês barato precisam de outra cadeia. Ao mesmo tempo, as patentes de GLP-1 nos EUA vencem no início dos anos 2030 `[premissa A10]`, e a demanda por peptídeo genérico explode. Capacidade inspecionada fora da China é escassa.
- **Por que só em 2035:** a patente brasileira caiu em 2026, e já são 22 canetas registradas no ano. Isso dá ao Brasil de cinco a sete anos de curva de aprendizado em síntese de peptídeo antes do mercado americano. Do lado americano, o OMB publica a lista até dez/2026 e as diretrizes até jun/2027, o FAR muda até jun/2028, e a proteção dos contratos antigos acaba por volta de 2033 (A11). Só depois disso existe um comprador com data marcada.
- **Quem paga, e quanto:** farmacêuticas e biotechs dos EUA, em contratos de manufatura de US$ 50–500 mi por produto `[premissa]`. Um punhado de contratos põe a receita na casa do bilhão de dólares.
- **Por que ela domina:**
  - capacidade inspecionada pela FDA e um status "fora da lista" verificável levam cinco anos ou mais para construir;
  - a escala do genérico brasileiro dá custo baixo antes de o americano começar;
  - os contratos são longos e têm exclusividade.
- **O que se mostra nas pranchas:**
  - a página "Made outside the list", com a fábrica, as linhas e a capacidade em toneladas por ano;
  - o dossiê de cadeia que o cliente entrega ao auditor federal, com o país de origem de cada insumo;
  - a linha do tempo de 2026 (patente no Brasil) a 2033 (fim da proteção).
- **Origem:** cruzamento novo A10 × A11, com B5.

### 22. Recreio: a escola sem crianças forma quem cuida dos avós

_Setor: educação e certificação (também cuidado) · Mercado principal: Brasil · Produto principal: escolas técnicas e centros-dia físicos · Cruzamento: sim_

- **Em uma frase:** o Recreio converte escolas municipais que ficaram sem alunos em escolas técnicas presenciais de enfermagem e cuidado. No mesmo prédio funciona um centro-dia para idosos, onde os alunos fazem o estágio.
- **Problema em 2035:** os nascimentos caem pelo sexto ano seguido, e o mesmo município terá escola e pediatria sobrando e geriatria faltando (B1). A EAD foi proibida justamente em enfermagem e psicologia (B7), e o aluno pobre do interior perde a formação barata. Haverá ~3,9 mi de pessoas com demência em 2035 `[premissa]`, e 99,2% dos idosos mais pobres dependem da família (B6). As ILPIs não acham técnicos.
- **Por que só em 2035:** as curvas se cruzam no fim da década. Os idosos superam as crianças por volta de 2029, e RS e RJ já cruzaram essa linha. A transição da EAD termina por volta de mai/2027. E o PNE, que vale até 2036, ainda prende o orçamento à matrícula, então o prédio vazio vira passivo da prefeitura.
- **Quem paga, e quanto:**
  - prefeituras cedem o prédio e pagam R$ 1.500–3.000 por idoso por mês no centro-dia, menos que uma ILPI;
  - ILPIs e hospitais pré-contratam formandos e pagam parte da bolsa;
  - planos de saúde pagam o centro-dia dos seus beneficiários.
  
  Cem escolas convertidas `[premissa]` somam R$ 300–500 mi/ano.
- **Por que ela domina:**
  - tem concessões de uso de 20 anos com as prefeituras;
  - o centro-dia no mesmo prédio é o campo de estágio que a formação presencial exige e que uma escola concorrente não tem;
  - forma os técnicos que as ILPIs disputam.
- **O que se mostra nas pranchas:**
  - o antes e depois de uma escola do interior gaúcho: "1998: 640 pupils · 2033: 96 · 2035: 180 nursing students and 60 seniors";
  - a grade do curso, com o estágio "downstairs";
  - o mapa de escolas ociosas por município;
  - a carta de um prefeito fictício.
- **Origem:** cruzamento novo B1 × B7, com B6. Parte de "escola sobrando e geriatria faltando no mesmo município", que ficou fora do corte das dez.

## Trabalho

### 23. Consórcio: um emprego, cinco lojas, quarenta horas

_Setor: trabalho · Mercado principal: Brasil · Produto principal: serviço de emprego (não-software) · Cruzamento: sim_

- **Em uma frase:** o Consórcio é uma empregadora única, com carteira assinada, que contrata trabalhadores em tempo integral e distribui as 40 horas de cada um entre vários pequenos comércios da mesma rua. Leva ao varejo urbano o consórcio de empregadores que a lei já admite no campo `[fora do mapa — conferir]`.
- **Problema em 2035:** com o fim da 6x1, varejo, alimentação, limpeza e segurança perdem ~9% das horas contratadas sem poder cortar salário, e a geração que entra no mercado é menor (B3, B1). A loja pequena não consegue contratar "um décimo" de funcionário para cobrir o dia que faltou. Então fecha um dia, paga hora extra ou arrisca a informalidade.
- **Por que só em 2035:** o teto cai para 42 h em dez/2026 e para 40 h por volta de dez/2027 (EC 141), e a demografia aprofunda o aperto a cada ano. Antes, a 6x1 deixava o pequeno comércio cobrir a semana com a mesma equipe.
- **Quem paga, e quanto:** o lojista paga por hora alocada: salário, encargos e 15–25% de margem. Se 2% dos 14,9 mi de trabalhadores da antiga 6x1 passarem pelo modelo, são ~300 mil pessoas e ~R$ 2 bi/ano de margem `[premissa]`.
- **Por que ela domina:**
  - **Densidade local.** Numa rua com 40 lojas consorciadas a escala fecha, fora dela não. É um efeito de rede por bairro.
  - **Estrutura jurídica.** A responsabilidade solidária leva anos para ficar redonda.
  - **Rotatividade baixa.** O trabalhador troca bicos por um vínculo, um holerite e uma escala fixa.
  
  Não é "Uber de" nada: ninguém é chamado por aplicativo, as escalas são fixas e o vínculo é CLT.
- **O que se mostra nas pranchas:**
  - a escala semanal de uma trabalhadora: padaria na segunda e na terça, farmácia na quarta e na quinta, loja de roupas na sexta, 40 h e um holerite;
  - o mapa da rua com as lojas consorciadas;
  - o painel do lojista: "Sunday covered";
  - a página "One job. Five shops. Forty hours."
- **Origem:** cruzamento B3 × B1. É a tensão 8, o choque de horas.

### 24. Laudo: a medição de risco que vale na Justiça do Trabalho

_Setor: trabalho (saúde e segurança ocupacional) · Mercado principal: Brasil · Produto principal: serviço com sensores · Cruzamento: sim_

- **Em uma frase:** o Laudo é uma equipe de saúde e segurança do trabalho compartilhada por pequenas e médias empresas. Mede, com sensores e protocolo próprio, o calor em cada posto (IBUTG) e o risco psicossocial da NR-1, e entrega o laudo que a Justiça do Trabalho passou a aceitar como prova.
- **Problema em 2035:** desde 26/05/2026 a NR-1 obriga a gerenciar riscos psicossociais, mas a norma não quantifica o risco, e a medição vira prova em ação trabalhista (B4). Se a revisão da NR-15 tornar o sol um agente insalubre, obra e lavoura passam a medir o calor em cada posto e a pagar adicional (C8). A conta cai na PME sem SESMT e no INSS, que paga os afastamentos de mais de 15 dias: foram 546 mil benefícios por transtorno mental em 2025.
- **Por que só em 2035:** a NR-1 tem multa desde 2026, e a revisão da NR-15 para calor a céu aberto está em curso `[projeção — sem data]`. Até o começo dos anos 2030 se forma a jurisprudência que define que medição vale. Antes, nenhuma das duas exigências existia, e a prova era o depoimento.
- **Quem paga, e quanto:** PMEs pagam R$ 15–40 por empregado por mês `[premissa]`, e seguradoras de acidente e afastamento dão desconto a quem tem laudo em dia. Com 2 mi de vidas, são R$ 0,4–1 bi/ano.
- **Por que ela domina:**
  - a base comparativa de milhares de empresas é o que perito e juiz usam como referência ("acima do percentil 80 do setor");
  - o protocolo citado em sentenças vira padrão;
  - trocar de fornecedor quebra a série histórica que defende a empresa num processo.
- **O que se mostra nas pranchas:**
  - o laudo de um canteiro, com o mapa de calor de cada posto e as pausas que a escala ganhou;
  - o painel psicossocial de uma rede de lojas, comparado com o setor;
  - o trecho de uma sentença fictícia que cita o laudo.
- **Origem:** cruzamento B4 × C8, com B3. O mapa já apontava "calor como risco ocupacional (C8, B4)" entre as tensões fortes que ficaram fora do corte.

## Espaço

### 25. Desvio: o cubesat que aprende a desviar

_Setor: espaço · Mercado principal: operadores de pequenos satélites no mundo, com acesso à UE · Produto principal: hardware · Cruzamento: não_

- **Em uma frase:** o Desvio é um módulo de propulsão e rastreamento do tamanho de uma lata, que se parafusa em cubesats e pequenos satélites. Ele os torna rastreáveis e capazes de manobrar, como o EU Space Act passa a exigir de quem quer operar ou vender na Europa, e vem com o serviço de desvio de colisão incluído.
- **Problema em 2035:** em 2025 foram lançados mais de 4.000 satélites e cargas, e o índice de saúde orbital da ESA saltou de ~4 para ~50 em um ano. Até 2035 entram em órbita os 15 mil satélites de celular direto (A3, A4). Cubesats sem propulsão, de universidades e startups da América Latina, da Índia e do Sudeste Asiático, ficam fora do mercado europeu e viram um risco para todos.
- **Por que só em 2035:** a partir de 01/01/2030, o EU Space Act obriga serviço contra colisão e satélite rastreável e manobrável `[projeção — proposta em negociação]`. A constelação de 15 mil satélites até 2035 torna o desvio rotina, não exceção. Antes, o cubesat passivo era aceito.
- **Quem paga, e quanto:** operadores e universidades pagam US$ 50–200 mil por módulo, mais a assinatura do serviço de desvio `[premissa]`. Com milhares de pequenos satélites por ano, são centenas de milhões de dólares.
- **Por que ela domina:**
  - **Herança de voo.** Ninguém compra propulsão que nunca voou, e cada missão aumenta a vantagem.
  - **Homologação.** O módulo homologado vira item de catálogo exigido por seguradoras e reguladores.
  - **Custo de troca.** O serviço de manobra integrado ao hardware prende o cliente durante toda a vida do satélite.
- **O que se mostra nas pranchas:**
  - a vista explodida do módulo;
  - o painel de conjunções: "UNI-SAT 3 · close approach 140 m in 31 h · maneuver planned · Δv 0.4 m/s";
  - o certificado de conformidade;
  - o contador de satélites protegidos e de manobras feitas no ano.
- **Origem:** virada A4 (Órbita congestionada vira órbita regulada), com A3.

---

## Conferência da diversidade

| #   | Empresa       | Setor                     | Mercado principal              | Produto principal                 | Origem             | Cruzamento     |
| --- | ------------- | ------------------------- | ------------------------------ | --------------------------------- | ------------------ | -------------- |
| 1   | Perene        | confiança digital         | Brasil                         | software                          | A1 × B1            | sim (do mapa)  |
| 2   | Enxerto       | confiança digital         | **EUA e UE**                   | **hardware**                      | A1 × A2            | sim (do mapa)  |
| 3   | Contraprova   | seguros e finanças        | Brasil                         | **apólice**                       | A5                 | não            |
| 4   | Presença      | educação e certificação   | Brasil                         | **salas físicas**                 | A5 × B11 (+B7)     | sim (novo)     |
| 5   | Apoio         | seguros e finanças        | Brasil                         | software                          | A5 × B8 × B6       | sim (do mapa)  |
| 6   | Lastro        | seguros e finanças        | Brasil                         | software                          | B8 × C1            | sim (do mapa)  |
| 7   | Vertedouro    | energia e computação      | Brasil (clientes globais)      | **infraestrutura**                | A6 × A7 (+A5)      | sim (do mapa)  |
| 8   | Religa        | imobiliário industrial    | Brasil                         | **ativos físicos**                | C1 × A6            | sim (novo)     |
| 9   | Lingote       | metais e materiais        | **UE**                         | **alumínio**                      | A7 × C3            | sim (novo)     |
| 10  | Segunda Carga | metais e materiais        | Brasil                         | **baterias e reciclado**          | C10 × C9           | sim (novo)     |
| 11  | Pegada        | clima e carbono           | **UE**                         | **verificação com sensores**      | C3 × C2            | sim (do mapa)  |
| 12  | Ajuste        | clima e carbono           | **global**                     | software                          | C4                 | não            |
| 13  | Ferra         | agro                      | Brasil                         | **hardware**                      | C5 × A3            | sim (do mapa)  |
| 14  | Talhão        | agro                      | **África**                     | software e campo                  | C5 × A3            | sim (do mapa)  |
| 15  | Rastro        | agro                      | Brasil                         | **hardware**                      | A9 × A3            | sim (novo)     |
| 16  | Gatilho       | seguros e finanças        | Brasil                         | **estações**                      | A3 × C7            | sim (do mapa)  |
| 17  | Refúgio       | cuidado de idosos         | Brasil                         | **rede física**                   | C8 × B6 (+C7)      | sim (do mapa)  |
| 18  | Ramal         | construção                | Brasil                         | **módulo pré-fabricado**          | C6 × B3 (+B1)      | sim (novo)     |
| 19  | Gasômetro     | saneamento                | Brasil                         | **planta física**                 | C6 × C2            | sim (do mapa)  |
| 20  | Força         | saúde e farma             | Brasil                         | **rede física**                   | B5 × B1 (+A10)     | sim (novo)     |
| 21  | Molde         | saúde e farma             | **EUA**                        | **fábrica**                       | A10 × A11          | sim (novo)     |
| 22  | Recreio       | educação e certificação   | Brasil                         | **escolas e centros-dia**         | B1 × B7 (+B6)      | sim (novo)     |
| 23  | Consórcio     | trabalho                  | Brasil                         | **serviço de emprego**            | B3 × B1            | sim (do mapa)  |
| 24  | Laudo         | trabalho                  | Brasil                         | **serviço com sensores**          | B4 × C8 (+B3)      | sim (do mapa)  |
| 25  | Desvio        | espaço                    | **global**                     | **hardware**                      | A4 (+A3)           | não            |

- **Cruzamentos:** 22 (13 já estavam no mapa e 9 são novos). O mínimo é 8.
- **Fora do Brasil:** 7 (Enxerto, Lingote, Pegada, Ajuste, Talhão, Molde e Desvio). O Vertedouro tem clientes globais, mas foi contado como Brasil. O mínimo é 5.
- **Não-software:** 20. Na contagem conservadora, o Talhão ficou como software. O mínimo é 5.
- **Máximo por setor:** 4, em seguros e finanças (Contraprova, Apoio, Lastro e Gatilho). Os demais setores:
  - agro: 3;
  - confiança digital, educação e certificação, metais e materiais, clima e carbono, saúde e farma, e trabalho: 2 cada;
  - energia e computação, imobiliário industrial, cuidado de idosos, construção, saneamento e espaço: 1 cada.
  
  Mesmo juntando saúde, farma e cuidado (Força, Molde, Refúgio e Recreio), ou energia, metais e imobiliário (Vertedouro, Religa, Lingote e Segunda Carga), nenhum grupo passa de quatro.
- **A evitar:** nenhuma ideia é chatbot, "X com IA", marketplace genérico ou aplicativo de bem-estar. Três ideias têm risco de parecer clichê, e o texto de cada uma diz qual é o mecanismo novo:
  - Consórcio: vínculo CLT com escala fixa, não aplicativo;
  - Ajuste: contabilidade soberana, não encontro entre comprador e vendedor;
  - Força: contrato de risco com o plano, não academia.

## Fecho

As favoritas abaixo são recomendação, não escolha. A decisão é do proprietário, no prompt 03.

**Três favoritas:**

1. **Perene.** Tem o fosso mais original da lista: o passado não se recria, então quem re-sela primeiro é dono da prova. Tem também datas duras e uma dor que toda família reconhece num inventário.
2. **Religa.** É o cruzamento que o mapa não tinha visto: a fábrica que perde a razão fiscal tem a conexão que o data center não consegue. São duas datas, dois pagadores e dinheiro grande.
3. **Apoio.** Tem a dor mais humana e o pagador mais claro, sobre um instrumento jurídico que já existe. A tela do Pix que espera a filha se explica sozinha numa prancha.

**A mais arriscada que ainda vale a aposta: Molde.** Ela exige fábrica, FDA e geopolítica a favor ao mesmo tempo, e é a mais difícil de mostrar em pranchas. Vale porque é a única da lista em que o Brasil vende capacidade industrial a um comprador cuja data está escrita numa lei americana.

**Contagem das regras:** cruzamentos 22 (mín. 8) · fora do Brasil 7 (mín. 5) · não-software 20 (mín. 5) · máximo por setor 4, em seguros e finanças (limite 4).
