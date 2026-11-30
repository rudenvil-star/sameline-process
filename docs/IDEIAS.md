# Ideias

O funil da Fase 1. Nada aqui é cânone: a ideia escolhida só vira fato quando
passa para `EMPRESA.md`, na Fase 2. Este arquivo guarda também o que foi
descartado e o motivo — é parte da história do vídeo.

## Filtro

Cada ideia recebe nota de 1 a 5 em cada critério, com uma linha de
justificativa. A soma ordena; a escolha é do proprietário.

| Critério                  | Pergunta                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Originalidade             | Uma banca que leu cem cases já viu isto? "X com IA", "Uber de X" e chatbot genérico tiram 1.                                                   |
| Por que 2035              | Qual mudança identificável entre 2026 e 2035 — tecnológica, demográfica, climática, regulatória — torna a empresa possível agora, e não antes? |
| Dor e pagador             | O problema importa em 2035, e há alguém claro que paga, quanto, e por quê?                                                                     |
| Lógica de domínio         | Por que ela venceu e ficou com o mercado: efeito de rede, dado próprio, infraestrutura, regulação, custo de troca?                             |
| Demonstrável em pranchas  | Dá para mostrar o produto em telas convincentes em quatro dias? Uma empresa cujo valor é invisível perde aqui.                                 |
| Convicção do proprietário | O proprietário defende a ideia no vídeo com conhecimento próprio, e não só com o que a IA disse?                                               |

### Áreas do proprietário

Declaradas em 28 de novembro de 2026, para o critério de convicção: formação em
engenharia aeroespacial; infraestrutura, pela resistência do setor à inovação;
demografia; novas tecnologias; setor orbital; e o isolamento social crescente —
famílias menores, poucos irmãos, tios e primos, mais individualismo e mais
dificuldade de fazer amigos.

## Tendências

A base de evidência: o que é fato em 2026, com fonte e data, e o que é
projeção para 2035, marcado como premissa.

Produzido pelo prompt `fase-1-ideia/01-tendencias.md` em 27 de novembro de
2026, com três agentes de pesquisa em paralelo (Claude Code, com busca na web),
um por frente. Os links foram reunidos pelos agentes e **não foram
reverificados um a um**: todo fato que for para o cânone é reaberto na fonte
na Fase 2.

### Frente A — Tecnologia

#### A1. Fim do RSA e da curva elíptica

- Fato 2026: a ICP-Brasil passou a aceitar ML-DSA e ML-KEM (padrões pós-quânticos do NIST) pela IN ITI nº 35, de 30/01/2026 — [Relatório de Gestão 2025 do ITI](https://www.gov.br/iti/pt-br/acesso-a-informacao/auditorias/relatorios-de-gestao/relatorio_de_gestao_2025.pdf). O NIST publicou a IR 8547 final — [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/), out/2026.
- Virada até 2035: pelos padrões do NIST, RSA e ECC ficam deprecados depois de 2030 e proibidos depois de 2035. O governo federal dos EUA tem de usar troca de chaves pós-quântica em sistemas críticos até 31/12/2030 e assinaturas até 31/12/2031 `[agendado]`. Na UE, os casos de alto risco migram até o fim de 2030 e os demais até 2035 `[agendado — roadmap não vinculante]` ([Comissão Europeia](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography), jun/2025). Sobre a ameaça: um computador com menos de 1 milhão de qubits ruidosos fatoraria RSA-2048 em menos de uma semana ([Gidney, arXiv](https://arxiv.org/abs/2505.15917), mai/2025). A IBM promete 200 qubits lógicos em 2029 `[projeção — IBM]` ([IBM](https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center)).
- Tensão: o problema é o que se assina ou cifra hoje e precisa valer por 20 a 30 anos: escrituras, contratos, prontuários, histórico de crédito. Sofrem cartórios, hospitais, bancos e concessionárias que instalam agora equipamentos com RSA embutido e vida útil de 15 a 20 anos `[premissa]`. Quem não tem inventário criptográfico não sabe nem o que precisa migrar.
- Evidência: alta.

#### A2. Certificados de 47 dias

- Fato 2026: desde 15/03/2026, um certificado TLS público vale no máximo 200 dias (antes eram 398) — [CA/Browser Forum, Ballot SC-081v3](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/), votado em abr/2025.
- Virada até 2035: o limite cai para 100 dias em 15/03/2027 e para 47 dias em 15/03/2029. Nessa data, a validação de domínio só pode ser reaproveitada por 10 dias `[agendado]`.
- Tensão: cada certificado passa a ser renovado cerca de 8 vezes por ano, em vez de 1 `[premissa: 365/47]`, e a renovação manual deixa de ser viável. Sofrem prefeituras, PMEs e equipamentos embarcados (catracas, maquininhas, painéis industriais): cada certificado esquecido derruba um site ou uma API. O prazo coincide com a troca de algoritmo de A1, e um mesmo inventário serve às duas mudanças.
- Evidência: alta.

#### A3. Celular direto do satélite

- Fato 2026: a FCC autorizou a SpaceX a operar 15 mil satélites que falam direto com o celular, usando o espectro comprado da EchoStar e sem depender de operadora — [FCC DA-26-471](https://docs.fcc.gov/public/attachments/DA-26-471A1.pdf), 07/10/2026. No Brasil, a Anatel prorrogou até abril/2029 o teste da Vivo com a Starlink — [Tecnoblog](https://tecnoblog.net/noticias/anatel-prorroga-testes-da-starlink-com-a-vivo/), 2026.
- Virada até 2035: a licença exige 7.500 satélites em operação até 07/10/2032 e os 15 mil até 07/10/2035 `[agendado]`. A WRC-27, em 2027, decide se o serviço por satélite ganha as faixas do celular entre 694 MHz e 2,7 GHz `[agendado — item 1.13]` ([CEPT](https://cept.org/documents/cpg/89958/cpg-25-016-annex-iv-13_draft-cept-brief-on-wrc-27-agenda-item-1_13)).
- Tensão: hoje 25.811 localidades rurais e 2.289 aldeias não têm 4G ([Anatel, PERT 2025–2029](https://www.gov.br/anatel/pt-br/dados/infraestrutura/pert/pert_2025-29_eng.pdf)), e as políticas da Anatel levam rede terrestre a 14.664 localidades até 2035 ([Teletime](https://teletime.com.br/09/04/2026/anatel-cobertura-movel-ate-2035/), abr/2026). Cerca de 11 mil ficariam dependendo do satélite `[premissa: subtração]`. A segunda ordem: "fora de área" acaba para mensagem e dados leves, e a operadora perde a exclusividade da cobertura rural. Processos desenhados para o offline perdem a justificativa: fiscalização ambiental, logística fluvial, socorro.
- Evidência: alta (licença) / média (Brasil).

#### A4. Órbita congestionada vira órbita regulada

- Fato 2026: em 2025, mais de 300 lançamentos puseram mais de 4.000 satélites e cargas em órbita. O índice de saúde orbital da ESA saltou de cerca de 4 para cerca de 50 em um ano — [ESA Space Environment Report 2026](https://www.esa.int/Space_Safety/Space_Debris/ESA_Space_Environment_Report_2026), set/2026.
- Virada até 2035: o EU Space Act proposto vale a partir de 01/01/2030. Ele obriga o operador a contratar serviço contra colisão e a ter satélite rastreável e capaz de manobrar `[projeção — proposta ainda em negociação]` ([Office of Space Commerce](https://space.commerce.gov/eu-space-act-update-may-2026/), mai/2026). Os 15 mil satélites de A3 entram em órbita até 2035.
- Tensão: desviar de colisão vira rotina operacional. Cubesats sem propulsão, de universidades e startups latino-americanas, podem ficar fora do mercado europeu. Seguradoras precisam precificar colisão e reentrada: mais de 3 objetos intactos reentram por dia, e a ESA classifica o risco de vítimas em solo como "baixo, mas crescente".
- Evidência: média.

#### A5. Agentes trabalham semanas, a conferência não acompanha

- Fato 2026: o modelo de ponta medido pelo METR (Claude Opus 4.5) completa, com 50% de sucesso, tarefas que tomariam cerca de 5,3 h de um humano. Esse horizonte dobra a cada ~196 dias desde 2019 e a cada ~131 dias desde 2023 — [METR](https://metr.org/blog/2026-1-29-time-horizon-1-1), jan/2026. O preço de um mesmo nível de desempenho cai cerca de 13× ao ano — [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought), set/2026.
- Virada até 2035: se a dobra de 7 meses continuar, o horizonte chega a cerca de 900 h, uns cinco meses de trabalho, em 2030 `[projeção — METR, extrapolação própria]`.
- Tensão: produzir parecer, projeto ou auditoria fica quase grátis, mas conferir não fica. O gargalo passa a ser a responsabilidade: no Brasil, ART de engenheiro, balanço de contador e petição de advogado exigem um humano que assina `[premissa]`. Sofrem esse profissional, que assina o que não consegue mais revisar, e quem cobra por hora.
- Evidência: média.

#### A6. Data centers na fila da rede elétrica

- Fato 2026: o Redata foi sancionado em 15/09/2026. Ele exige 100% de energia renovável contratada, no máximo 0,05 L de água por kWh e 10% da capacidade para o mercado nacional — [ABES](https://abes.org.br/presidente-sanciona-o-regime-especial-de-tributacao-para-servicos-de-datacenter/), set/2026. Na primeira disputa por capacidade de transmissão, o ONS liberou só 228 MW em São Paulo, divididos entre três data centers — [DCD](https://datacenterdynamics.com/br/not%C3%ADcias/ons-destina-228-mw-da-rede-b%C3%A1sica-a-tr%C3%AAs-projetos-de-data-centers-em-s%C3%A3o-paulo), 2026.
- Virada até 2035: a carga de data centers sobe de 355 MW em 2026 para 3,55 GW em 2030 `[projeção — ONS, PEN 2026]` ([Agência iNFRA](https://agenciainfra.com/blog/datacenters-devem-exigir-35-gw-em-2030-diz-ons/), jul/2026). A próxima disputa abre inscrições em jan/2027 e acontece em mai/2027 `[agendado]`. No mundo, o consumo vai de 485 TWh em 2025 para 950 TWh em 2030 `[projeção — IEA]` ([IEA](https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary)).
- Tensão: o recurso escasso passa a ser a conexão à rede, mais que o terreno ou o chip. Quem não consegue conexão em São Paulo precisa ir para onde sobra energia, o Nordeste de A7, que tem pouca água e mais latência. Indústrias comuns disputam a mesma capacidade com os data centers.
- Evidência: alta.

#### A7. Energia jogada fora e o primeiro leilão de baterias

- Fato 2026: em 28/06/2026, o ONS mandou cortar até 14,3 GW de eólica e solar no Nordeste, o equivalente a uma Itaipu — [CNN Brasil](https://www.cnnbrasil.com.br/infra/ons-corta-uma-itaipu-de-eolica-e-solar-no-nordeste/), jun/2026. A bateria estacionária caiu 45% em 2025 e chegou a US$ 70/kWh no pack — [BNEF](https://about.bnef.com/insights/clean-energy/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour), dez/2025.
- Virada até 2035: os primeiros leilões de capacidade só para baterias acontecem em 2 e 4/12/2026. Os contratos duram 15 anos, o fornecimento começa em 01/08/2028 e cada ciclo entrega 4 h `[agendado]` ([Portaria MME 136/2026](https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/portarias/2026/portaria-normativa-mme-n-136-2026.pdf)).
- Tensão: as baterias leiloadas atendem o ONS no horário de pico, não o gerador que foi cortado. Parques no Ceará e no Rio Grande do Norte, desligados até 80% do tempo em alguns meses ([O Povo/Abeeólica](https://mais.opovo.com.br/jornal/economia/2026/04/08/mais-de-95-dos-cortes-de-energia-ocorrem-no-nordeste-afirma-abeeolica.html), abr/2026), têm energia de custo marginal zero e ninguém para comprá-la nas horas de sol. Quem conseguir deslocar consumo para essas horas compra energia quase de graça.
- Evidência: alta.

#### A8. Fim da transição da geração distribuída, em 2029

- Fato 2026: o Brasil tem 43,7 GW de geração distribuída solar — [ABSOLAR via O Povo](https://www.opovo.com.br/noticias/economia/2026/01/12/grandes-usinas-solares-no-brasil-ultrapassam-20-gw-de-potencia-instalada-diz-absolar.html), jan/2026. Em 2026, um sistema novo paga 60% do "Fio B", a parcela da tarifa que remunera a rede da distribuidora.
- Virada até 2035: o sistema novo paga 75% do Fio B em 2027 e 90% em 2028. A partir de 2029 entra o regime pleno: paga todos os componentes da tarifa que não são energia, descontados os benefícios que a ANEEL calcular. Quem entrou até jan/2023 mantém a regra antiga até 31/12/2045 `[agendado — Lei 14.300/2022]` ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm)).
- Tensão: para quem instalar depois, mandar o excedente para a rede rende cada vez menos que consumir na hora. Bateria atrás do medidor e consumo deslocável passam a fechar a conta no comércio e na pequena indústria `[premissa]`. Até 2045 convivem duas regras: vizinhos com o mesmo telhado pagam contas diferentes.
- Evidência: alta.

#### A9. Robôs no campo, com regra nova

- Fato 2026: os drones agrícolas em operação passaram de cerca de 3 mil em 2021 para cerca de 35 mil em 2025 — [Band](https://www.band.com.br/agro/noticias/frota-de-drones-agricolas-cresceu-mais-de-10-vezes-em-quatro-anos-202604161251), abr/2026. Um levantamento independente, não oficial, acha só cerca de 31% dos drones agrícolas da ANAC com registro ativo no MAPA — [PickDrones](https://pickdrones.com/pt/drones-agricolas-anac-mapa-31-por-cento-2026/), nov/2026.
- Virada até 2035: o RBAC nº 100 (Resolução ANAC 805, jun/2026) substitui o RBAC-E 94. Em 01/01/2027 acaba a dispensa da prova teórica para o piloto `[agendado]` ([ANAC](https://pergamum.anac.gov.br/arquivos/RA2026-0805.pdf)). No mundo, foram instalados 603 mil robôs industriais em 2025, e a previsão é de cerca de 806 mil por ano em 2029 `[projeção — IFR]` ([IFR](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally), set/2026).
- Tensão: a pulverização por drone cresce mais rápido que a capacidade de fiscalizar quem aplicou o quê, onde e quando. Quando o defensivo atinge um vizinho, um apiário ou uma área protegida, ganha a disputa quem tem o registro do voo. O pequeno prestador enfrenta prova teórica, habilitação e documentação ao mesmo tempo.
- Evidência: média.

#### A10. Semaglutida sem patente

- Fato 2026: a patente da semaglutida venceu no Brasil em 20/03/2026, e a Anvisa aprovou a primeira caneta nacional em 26/05/2026 — [Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-aprova-primeira-caneta-de-semaglutida-sintetica-analoga-ao-ozempic-para-diabetes), mai/2026. A OMS projeta que os remédios GLP-1 cheguem a menos de 10% de quem se beneficiaria até 2030 — [OMS](https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity), dez/2025.
- Virada até 2035: a caneta cai cerca de 40%, de ~R$ 1.100 para menos de R$ 700 `[projeção — UBS BB, via CFF]` ([CFF](https://site.cff.org.br/noticia/Noticias-gerais/15/01/2026/brasil-se-prepara-para-produzir-genericos-de-semaglutida-apos-queda-de-patente), jan/2026). As patentes nos EUA vencem no início dos anos 2030 `[premissa]`.
- Tensão: o gargalo deixa de ser o remédio e passa a ser o acompanhamento. Haverá milhões de usuários crônicos de baixo custo, muitos sem médico, expostos a perda de massa magra, abandono do tratamento e reganho de peso. Em 2023 a Conitec recusou incluir o remédio no SUS por um impacto estimado em ~R$ 8 bi/ano, e essa conta muda a cada queda de preço.
- Evidência: alta (patente e registro) / média (preço).

#### A11. BIOSECURE: a biotecnologia americana se afasta da China

- Fato 2026: o BIOSECURE Act virou lei em 18/12/2025, como Seção 851 da NDAA FY2026. O OMB tem até dez/2026 para publicar a lista de "biotechnology companies of concern" — [Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/2026/01/united-states-the-biosecure-act-becomes-law), jan/2026.
- Virada até 2035: o OMB publica as diretrizes até jun/2027 e o FAR, a regra de compras federais dos EUA, é revisto até jun/2028. As proibições valem 60 a 90 dias depois, e os contratos antigos ficam protegidos por 5 anos, até cerca de 2033 `[agendado — prazos legais; as datas finais são estimativa]`.
- Tensão: sequenciadores, serviços de dados genômicos e produção ligados às empresas listadas saem dos contratos federais americanos. Biotechs que dependem de fornecedor chinês barato têm prazo para trocar a cadeia, e quem tem capacidade fora da China, inclusive na América Latina, ganha um comprador com data marcada.
- Evidência: alta (lei) / baixa (efeito na América Latina).

**Destaques da frente A, segundo o agente:**

1. Assinaturas de longa vida contra o prazo pós-quântico (A1, A2): as datas estão marcadas (2029, 2030, 2035), a dor é jurídica (a validade de documento assinado) e quem paga é identificável: cartórios, bancos, hospitais.
2. Energia de custo zero no Nordeste (A6, A7, A8): três datas em sequência — baterias em 2028, fim da transição da geração distribuída em 2029, data centers com 3,55 GW em 2030 —, a dor se mede em GW cortados, e há vários pagadores.
3. Cobertura universal por satélite em 2032–2035 (A3): as datas vêm da licença e da WRC-27, e restam cerca de 11 mil localidades sem rede terrestre.

**Divergências de fonte apontadas pelo agente:** as datas da IN ITI 35 (30/01 ou 03/02/2026), o número de geração distribuída (43 a 46 GW conforme a fonte) e o andamento do EU Space Act, que ainda não tem posição do Conselho nem votação em plenário.

### Frente B — Pessoas e economia

**Pontos frágeis apontados pelo agente**, a tratar com cuidado se forem para o
cânone: o ano em que os idosos superam as crianças (B1) é conta do agente, não
do IBGE; os rótulos `[agendado]` de B2, B7 e B10 se apoiam em notícia, não no
texto da norma; não há preço oficial publicado para o GLP-1 genérico (B5); os
efeitos descritos em B7 são inferência.

#### B1. Mais avós que netos

- Fato 2026: o índice de envelhecimento (idosos de 60+ por 100 crianças de 0 a 14 anos) passou de 44,8 em 2010 para 80,0 em 2022. RS (115,0) e RJ (105,9) já cruzaram a linha — [IBGE, Censo 2022: 60+](https://biblioteca.ibge.gov.br/visualizacao/livros/liv102038.pdf), 2024. Os nascimentos caíram 5,8% em 2024, para 2,38 mi, sexta queda seguida — [Agência Brasil/IBGE](https://agenciabrasil.ebc.com.br/geral/noticia/2025-12/numero-de-nascimentos-cai-58-em-2024-sexto-recuo-consecutivo), dez/2025.
- Virada até 2035: os idosos superam as crianças no país por volta de 2029 `[premissa: extrapolação linear de 2010 a 2022; a projeção de 2018 dizia 2031 — ver IHU]` ([IHU](https://ihu.unisinos.br/582356)). A população para de crescer em 2041 `[projeção — IBGE]` ([Agência IBGE](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/41056-populacao-do-pais-vai-parar-de-crescer-em-2041.html?lang=pt-BR)).
- Tensão: o mesmo município terá escola e pediatria sobrando e geriatria faltando, com o orçamento ainda preso ao número de matrículas. As prefeituras do Sul e do Sudeste sentem primeiro.
- Evidência: média.

#### B2. A regra da previdência trava, a conta não

- Fato 2026: o regime geral do INSS (RGPS) custou 8,1% do PIB e 42,9% da despesa primária da União em 2025 — [IFI/Senado, RAF 112](https://www12.senado.leg.br/ifi/pdf/raf112_mai2026.pdf/), mai/2026.
- Virada até 2035: a regra de pontos para de subir — 105 para homens em 2028, 100 para mulheres em 2033 `[agendado — EC 103/2019, via Estado de Minas]` ([Estado de Minas](https://www.em.com.br/trends/2026/03/amp/7374216-inss-2026-guia-completo-da-nova-regra-de-pontos-para-se-aposentar.html)). O RGPS chega a 9,1% do PIB em 2030 `[projeção — IFI, mesmo relatório]`. No Chile, a nova contribuição do empregador sobe de 1% (ago/2025) para 8,5% em 2033, prazo que pode ir a 2035 `[agendado — Ley 21.735]` ([Previsión Social](https://previsionsocial.gob.cl/empleadores-nueva-cotizacion-establecida-en-la-reforma-de-pensiones-rige-a-partir-de-la-remuneracion-de-agosto-de-2025/)).
- Tensão: sem novo degrau automático, a próxima economia exige outra reforma no mandato 2031–2034. Quem tem 50 anos hoje planeja a aposentadoria sem saber a regra. No Chile, a folha 7 pontos percentuais mais cara aperta as pequenas empresas.
- Evidência: alta.

#### B3. A semana de 40 horas

- Fato 2026: a EC 141, promulgada em 16/10/2026, acaba com a escala 6x1. Segundo o MTE, 14,9 mi de trabalhadores estão nessa escala — [Agência Senado](https://www12.senado.leg.br/noticias/materias/2026/10/16/congresso-promulga-o-fim-da-escala-6x1-e-aposentadoria-de-agentes-de-saude), out/2026.
- Virada até 2035: o teto cai para 42h em dez/2026 e para 40h cerca de 14 meses depois da publicação, por volta de dez/2027 `[agendado]`.
- Tensão: varejo, alimentação, limpeza e segurança perdem cerca de 9% das horas contratadas sem poder cortar salário, e a geração que entra no mercado é menor (B1). Ou contratam 10% mais `[premissa: 44/40]`, ou automatizam caixa, reposição e escala. Efeito de segunda ordem: 14,9 mi de pessoas ganham um dia livre por semana — tempo novo para estudo, cuidado da família e lazer.
- Evidência: alta.

#### B4. Saúde mental vira passivo da empresa

- Fato 2026: o INSS concedeu 546.254 benefícios por transtornos mentais em 2025, 15,6% a mais que em 2024 — [Agência Brasil](https://agenciabrasil.ebc.com.br/saude/noticia/2026-05/novas-regras-sobre-saude-mental-no-trabalho-entram-em-vigor), mai/2026.
- Virada até 2035: a NR-1 obriga a gerenciar riscos psicossociais desde 26/05/2026. Depois de 90 dias só de orientação, vêm multas e embargos `[agendado]`.
- Tensão: a empresa tem de medir um risco que a norma não quantifica, e isso vira prova em ação trabalhista. A conta cai em pequenas e médias empresas sem equipe interna de segurança e saúde do trabalho (SESMT) e no INSS, que paga os afastamentos acima de 15 dias.
- Evidência: alta.

#### B5. A caneta vira genérico

Sobrepõe-se a A10: as duas frentes chegaram à mesma mudança por caminhos
diferentes. As datas não se contradizem — A10 fala da primeira caneta
sintética nacional (maio), B5 do primeiro genérico (agosto).

- Fato 2026: a patente da semaglutida caiu em 20/03/2026 — [Olhar Digital](https://olhardigital.com.br/2026/03/20/medicina-e-saude/ozempic-sem-patente-brasil-aflito-por-genericos-novas-canetas-chegam-em-breve/), mar/2026. O 1º genérico foi registrado em 17/08/2026 — [Agência Brasil](https://agenciabrasil.ebc.com.br/saude/noticia/2026-08/anvisa-aprova-novas-canetas-de-semaglutida-incluindo-1a-generica). Já são 22 canetas GLP-1 registradas em 2026 — [Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-registra-duas-novas-canetas-de-semaglutida), nov/2026. A obesidade atinge 25,7% dos adultos das capitais — [Vigitel](https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/vigitel/vigitel-brasil-2006-2024.pdf/@@download/file), 2025.
- Virada até 2035: o preço cai e cresce a pressão para o SUS (via Conitec) e a ANS cobrirem o remédio, entre 2027 e 2030 `[premissa — ainda não há preço da CMED]`.
- Tensão: o tratamento deixa de ser de elite e vira uso contínuo de massa. O gargalo passa a ser adesão, perda de músculo em idosos e o reganho de peso ao parar. SUS, planos e empregadores não sabem precificar o uso crônico.
- Evidência: média.

#### B6. Demência sem cuidador

- Fato 2026: cerca de 2,71 mi de pessoas vivem com demência (8,5% dos 60+) — [Ministério da Saúde, ReNaDe](https://www.gov.br/saude/pt-br/assuntos/noticias/2024/setembro/relatorio-nacional-sobre-a-demencia-estima-que-cerca-de-8-5-da-populacao-idosa-convive-com-a-doenca), set/2024. Entre os idosos mais pobres, 99,2% dependem da família e 0,4% têm cuidador pago — [Cedeplar/UFMG](https://diamantina.cedeplar.ufmg.br/portal/download/diamantina-2024/D20_222.pdf), 2024. O Plano Nacional de Cuidados só tem ações definidas para 2025–2027 — [Portaria Conjunta 35](https://sintse.tse.jus.br/documentos/2025/Dez/15/diario-oficial-da-uniao-secao-1/portaria-conjunta-no-35-de-11-de-dezembro-de-2025-estabelece-as-acoes-do-plano-nacional-de-cuidados), dez/2025.
- Virada até 2035: cerca de 3,9 mi de casos em 2035 `[premissa: interpolação]` e 5,6 mi em 2050 `[projeção — ReNaDe]`.
- Tensão: quem cuida, quase sempre filha, trabalha até mais tarde por causa da reforma. Não existe seguro de cuidado de longo prazo. Saúde e dinheiro de quem perde a capacidade ficam num limbo jurídico, porque a curatela é lenta.
- Evidência: média.

#### B7. Menos alunos, menos ensino a distância

- Fato 2026: o novo Plano Nacional de Educação (PNE) 2026–2036 foi sancionado com metas de 60% das crianças de até 3 anos em creche e 80% alfabetizadas no 2º ano — [CNN Brasil](https://www.cnnbrasil.com.br/educacao/lula-sanciona-novo-plano-nacional-de-educacao-veja-o-que-muda/), abr/2026. O Decreto 12.456/2025 proíbe EAD em Direito, Medicina, Enfermagem, Odontologia e Psicologia — [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/Decreto/D12456.htm), mai/2025.
- Virada até 2035: a transição do novo marco do ensino a distância (EAD) termina por volta de mai/2027 `[agendado — Portaria MEC 381/2025, prazo de 2 anos]`, e o PNE vale até 2036.
- Tensão: com menos nascimentos, as redes de ensino passam a disputar alunos. Enfermagem e psicologia, justamente as profissões que o envelhecimento e a NR-1 vão exigir, perdem a formação barata. Sofrem o aluno pobre do interior e as instituições de longa permanência para idosos (ILPIs) que contratam técnicos `[premissa]`.
- Evidência: alta.

#### B8. O Pix vira trilho de crédito, cobrança e imposto

- Fato 2026: quase 80 bi de transações em 2025 (+25,7%), somando mais de R$ 35 tri. Só 51% dos 60+ usam o Pix, contra mais de 85% entre 20 e 49 anos. A Resolução BCB 505/2025 prevê o Pix Automático no lugar do débito em conta. O BC também desenvolve o uso de fluxos futuros de Pix como garantia de crédito e a retenção automática de tributos no pagamento (split) — [BC, Relatório de Gestão do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf), 2026. Na Colômbia, o Bre-B passou de 116 mi de chaves — [Banrep](https://www.banrep.gov.co/es/bre-b), out/2026.
- Virada até 2035: o débito automático migra para o Pix Automático `[agendado — cronograma em definição]`. O Drex sai reduzido, sem blockchain, só para conferir garantias de crédito — [Seu Dinheiro](https://www.seudinheiro.com/2025/economia/drex-abandonara-blockchain-na-proxima-fase-para-entregar-solucao-em-2026-diz-jornal-gmda/). Em 2035, quem tinha 50–59 anos em 2025 terá 60–69: os idosos serão nativos do Pix `[premissa — coorte]`.
- Tensão: o lojista ganha histórico para crédito barato, mas o cartão perde a receita que banca o parcelado sem juros. Uma geração idosa digital passa a guardar o patrimônio num canal instantâneo e irreversível.
- Evidência: alta.

#### B9. Golpe como imposto invisível

- Fato 2026: 33,4% dos brasileiros (cerca de 56 mi) perderam dinheiro com golpe digital em 12 meses. Só o golpe via Pix ou boleto tem prevalência de 14,3% (era 10,8%) e causou R$ 28,8 bi de perda — [FBSP/Datafolha](https://publicacoes.forumseguranca.org.br/server/api/core/bitstreams/33ed3320-fc11-45f9-a909-ed69eba48cfd/content), ago/2025.
- Virada até 2035: desde 2026, o mecanismo de devolução do Pix (MED) bloqueia e devolve dinheiro a partir de várias contas da cadeia de laranjas, e o BC estuda um indicador de probabilidade de fraude `[agendado]` ([BC, Relatório do Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf), 2026).
- Tensão: a briga é sobre quem absorve cerca de R$ 29 bi por ano: a vítima, o banco de quem paga ou o banco de quem recebe. Com voz sintética, "falei com meu filho" deixa de ser prova. O alvo mais rentável de 2035 é o idoso com mais saldo, que já sabe usar o Pix.
- Evidência: alta.

#### B10. Identidade biométrica obrigatória

- Fato 2026: quase 70 mi de Carteiras de Identidade Nacional (CIN) emitidas — [O Liberal](https://www.oliberal.com/politica/quase-70-milhoes-ja-emitiram-a-nova-carteira-de-identidade-nacional-1.1193688), nov/2026.
- Virada até 2035: a CIN passa a ser obrigatória para benefícios sociais e do INSS em jan/2028 (Decreto 12.561/2025) `[agendado — MDS, Informe 117]` ([MDS](https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/informes/informe-bolsa-familia-116-1)). O RG antigo perde validade em 28/02/2032, menos para quem já tinha 60+ em 2022 `[agendado — Decreto 10.977/2022, via O Povo]` ([O Povo](https://www.opovo.com.br/trends/rg-antigo-pode-ser-usado-ate-28-de-fevereiro-de-2032-troca-antecipada-e-necessaria-em-alguns-casos/)).
- Tensão: o idoso dispensado de trocar o RG ainda precisa da CIN para receber o benefício. O acamado que não consegue ir ao posto corre risco de ter o benefício suspenso. E a biometria vira o próximo alvo de deepfake, na forma de fraude à prova de vida.
- Evidência: alta.

#### B11. Provar que é humano e maior de idade

- Fato 2026: o ECA Digital está em vigor desde 17/03/2026 e acaba com a autodeclaração de idade — [Agência Senado](https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor), mar/2026. Na UE, o rótulo obrigatório de deepfake (art. 50 do AI Act) vale desde 02/08/2026 — [Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force), ago/2026.
- Virada até 2035: o cronograma de verificação de idade vai até o início de 2027 `[agendado]` ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202608/eca-digital-conheca-as-regras-de-protecao-de-criancas-e-adolescentes-no-ambiente-online)). A marcação legível por máquina passa a valer em 02/12/2026 para sistemas já no mercado na UE `[agendado]`. O marco legal de IA brasileiro (PL 2338/2023) segue na Câmara, sem data.
- Tensão: verificar idade e origem vira custo recorrente de toda plataforma que atende o Brasil, e quanto mais verificação, mais biometria de menores circulando. Conteúdo sem marca de origem passa a ser tratado como suspeito, e o ônus da prova se inverte para imprensa, Justiça e bancos.
- Evidência: alta.

**Destaques da frente B, segundo o agente:**

1. O dinheiro de quem está perdendo a memória (B6, B8, B9): cerca de 4 mi de pessoas com demência em 2035, idosos que já usam o Pix e R$ 29 bi por ano em golpes. Não existe um mandato legal leve para apoiar as finanças de um idoso que ainda decide parte das coisas. Tem pagador claro: bancos, que respondem pelo MED, e famílias.
2. O choque de horas de dez/2027 (B1, B3): 14,9 mi de trabalhadores perdem 4 horas por semana enquanto a geração que entra no mercado encolhe. A data é constitucional, a dor é imediata e o pagador é o varejo e os serviços.
3. O "depois da caneta" (B5): o GLP-1 virou genérico em 2026, e a conta do uso contínuo (adesão, perda de músculo, reganho de peso) não tem dono. Planos, empregadores e SUS pagam.

### Frente C — Planeta e regras

**Pontos que o agente não confirmou:** se o Brasil escapa das isenções da fase
2 do CORSIA (C4); as metas intermediárias da Lei 18.225/2025 de São Paulo
(C10); a data de 2030 para a primeira alocação do SBCE, que vem de fonte
secundária (C2); o conteúdo do Regulamento Delegado (UE) 2026/2102, que mexe
nos produtos cobertos pela EUDR (C5).

**Descartado na pesquisa:** a CVM revogou a obrigatoriedade do relatório de
sustentabilidade no padrão ISSB e adotou "pratique ou explique"
([Resolução CVM 244](https://conteudo.cvm.gov.br/legislacao/resolucoes/anexos/200/resol244.htm),
mai/2026). Divulgação climática deixou de ser uma virada confiável.

#### C1. Reforma tributária: a guerra fiscal tem data para acabar

- Fato 2026: 2026 é o ano-teste. As notas destacam CBS de 0,9% e IBS de 0,1%, sem recolhimento efetivo — [Agência Senado](https://www12.senado.leg.br/noticias/materias/2024/12/16/novos-tributos-comecam-a-ser-testados-em-2026-e-transicao-vai-ate-2033), dez/2024. A Receita prevê split payment facultativo no B2B em 2027 e obrigatório em 2028, data que ainda não está em norma — [O Povo](https://mais.opovo.com.br/jornal/farol/2026/08/31/receita-preve-obrigatoriedade-do-split-payment-para-2028-saiba-o-que-falta.html), ago/2026.
- Virada até 2035: em 2027 a CBS passa a ser cobrada de fato e PIS/Cofins acabam. De 2029 a 2032, ICMS e ISS encolhem e os benefícios de ICMS caem junto. Em 2033, ICMS e ISS são extintos. O fundo de compensação só cobre benefícios onerosos `[agendado]` ([Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/reforma-tributaria-do-consumo/curso/material-de-apoio/curso-rtc-cfc-rfb-3o-modulo-fcbf-gustavo-busato.pdf)).
- Tensão: fábricas e centros de distribuição que foram instalados por causa da alíquota, e não da logística, perdem a razão de estar onde estão entre 2029 e 2033, e a malha logística do país vai ser redesenhada. Com o split payment, o imposto fica retido no pagamento: acaba o "float" de caixa, e o crédito do comprador passa a depender de o fornecedor ter recolhido. Isso pressiona fornecedores pequenos em cadeias B2B `[premissa]`.
- Evidência: alta.

#### C2. Mercado regulado de carbono (SBCE)

- Fato 2026: consulta da Fazenda propõe três ondas de MRV (monitoramento, relato e verificação) obrigatório. Em 2027 entram celulose, aço integrado, cimento, alumínio primário, petróleo e gás, refino e aviação. Até 2029, mineração, setor elétrico, vidro, cerâmica, alimentos e bebidas, química, resíduos e esgoto. Até 2031, transportes — [Ministério da Fazenda](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/julho/aberta-consulta-publica-sobre-proposta-de-cronograma-para-monitoramento-relato-e-verificacao-mrv%29-no-mercado-regulado-de-carbono/), jul/2026.
- Virada até 2035: a Lei 15.042/2024 obriga a relatar emissões quem passa de 10 mil tCO2e/ano e a entregar cotas quem passa de 25 mil. A agropecuária primária fica fora ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/Lei/L15042.htm)). A NDC brasileira mira −59% a −67% em 2035 sobre 2005 ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202411/brasil-apresenta-sua-nova-meta-climatica-alinhada-a-missao-1-5oc)) — fases `[agendado]`. Primeira alocação e negociação em 2030 `[projeção — Fastmarkets]` ([Fastmarkets](https://www.fastmarkets.com/insights/brazilian-steel-aluminium-exporters-rush-to-adapt-as-cbam-shifts-from-future-risk-to-commercial-reality/)).
- Tensão: plantas médias (laticínio, cerâmica, frigorífico, estação de esgoto) precisam de inventário verificado por instalação até 2029, sem equipe técnica e disputando poucos verificadores `[premissa]`. As concessionárias que correm para a meta de saneamento de 2033 entram no SBCE como emissoras de metano.
- Evidência: alta.

#### C3. CBAM: o carbono é cobrado na alfândega europeia

- Fato 2026: com o CBAM definitivo desde janeiro, o Brasil embarcou 1,02 Mt de placas de aço para a UE no 1º semestre (+284%), mas o lingote de alumínio caiu 47%. O mecanismo exige emissão por produto e rota e não aceita balanço de massa — [Fastmarkets](https://www.fastmarkets.com/insights/brazilian-steel-aluminium-exporters-rush-to-adapt-as-cbam-shifts-from-future-risk-to-commercial-reality/), jul/2026.
- Virada até 2035: a venda de certificados começa em fev/2027, com primeira declaração anual em set/2027. A alocação gratuita europeia zera até 2034, e o custo do CBAM sobe todo ano `[agendado]` ([ICAP](https://icapcarbonaction.com/en/news/eu-cbam-enters-compliance-phase-and-outlines-path-ahead); [Comissão Europeia](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en)). A extensão a cerca de 180 produtos a jusante (máquinas, peças) em 2028 ainda é proposta `[projeção — Parlamento Europeu]` ([OEIL](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1879956)).
- Tensão: aço a carvão vegetal e alumínio de matriz hídrica têm emissão real baixa. Sem dado verificado por instalação, caem em valor padrão e perdem a vantagem. Em 2028, o fornecedor de peça de aço para máquina europeia herda o mesmo problema sem a estrutura de uma siderúrgica.
- Evidência: alta.

#### C4. Aviação: crédito de carbono escasso e combustível sustentável (SAF) obrigatório

- Fato 2026: a 1ª fase do CORSIA (2024–2026) gera demanda de cerca de 200 milhões de créditos, contra cerca de 43 milhões disponíveis. A quitação vence em jan/2028 — [IATA](https://www.iata.org/en/iata-repository/publications/economic-reports/corsia-first-phase-in-numbers/), out/2026.
- Virada até 2035: a fase 2 (2027–2035) vale para todos os Estados da OACI, com isenções ([EASA](https://www.easa.europa.eu/en/domains/environment/icao-carbon-offsetting-and-reduction-scheme-international-aviation-corsia)). No Brasil, as aéreas cortam 1% das emissões via SAF em 2027, chegando a 10% em 2037 ([Agência Senado](https://www12.senado.leg.br/noticias/materias/2024/10/10/lei-que-incentiva-combustiveis-do-futuro-e-sancionada-com-vetos)). As alternativas ao SAF, como CBIO e crédito do SBCE, podem cobrir 15% da meta em 2027–28 e só 5% a partir de 2030 `[agendado]` ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202608/programa-de-combustivel-sustentavel-de-aviacao-e-regulamentado), ago/2026).
- Tensão: o crédito CORSIA exige ajuste correspondente. Cada tonelada de REDD+ brasileira vendida a aérea estrangeira sai da conta da NDC 2035, que o país já pretende cumprir em parte com o Artigo 6 ([Climate Action Tracker](https://climateactiontracker.org/countries/brazil/2035-ndc/)). Autorizar, contar e auditar essas toneladas vira gargalo.
- Evidência: alta.

#### C5. Boi com RG: EUDR e brinco obrigatório

- Fato 2026: o rebanho era de 234,3 milhões de cabeças em 2025 — [Agência Gov/IBGE](https://agenciagov.ebc.com.br/noticias/202609/quantidade-do-gado-diminui-e-produtividade-aumenta-na-agropecuaria-mostra-ibge), set/2026. O Pará adiou de 2027 para 31/12/2030 a identificação de seu rebanho de cerca de 26 milhões — [Forbes](https://forbes.com.br/forbesagro/2025/12/para-adia-prazo-final-para-identificacao-de-gado-em-tres-anos/), dez/2025.
- Virada até 2035: a regra europeia antidesmatamento (EUDR) passa a valer em 30/12/2026 para grandes e médios operadores e em 30/06/2027 para micro e pequenos ([Comissão Europeia](https://trade.ec.europa.eu/access-to-markets/en/news/delay-until-december-2026-and-other-developments-implementation-eudr-regulation)). A Portaria SDA 1.331/2025 proíbe, a partir de 1/1/2033, movimentar bovino sem identificação individual `[agendado]` ([CNA](https://cnabrasil.org.br/noticias/governo-federal-define-cronograma-para-identificacao-individual-obrigatoria-de-bovinos-e-bubalinos)).
- Tensão: o frigorífico enxerga o fornecedor direto, não o criador de bezerro duas transações antes. Em 2033, o pequeno criador, sem leitor de brinco nem conectividade, arca com o custo. E o exportador precisa casar brinco, GTA e o polígono georreferenciado da propriedade.
- Evidência: alta.

#### C6. Saneamento: o relógio de 2033

- Fato 2026: em 2024, 84,1% da população tinha água e 56,7% tinha coleta de esgoto. Foram investidos R$ 29,1 bi, contra R$ 48 bi/ano necessários — [ConJur/Trata Brasil](https://www.conjur.com.br/2026-jul-16/investimento-em-saneamento-e-insuficiente-para-cumprir-meta-ate-2033//?print=1), jul/2026.
- Virada até 2035: o marco legal fixa 2033 para 99% com água e 90% com coleta e tratamento de esgoto `[agendado]` ([Agência Brasil](https://agenciabrasil.ebc.com.br/direitos-humanos/noticia/2025-08/estudo-aponta-estagnacao-no-saneamento-5-anos-apos-novo-marco-legal)).
- Tensão: o investimento anual precisa subir cerca de 65% para atender os 43% sem coleta. As concessões feitas depois de 2020 têm a meta em contrato. Perto do prazo, o regulador precisa separar entrega real de entrega declarada.
- Evidência: alta.

#### C7. Seguro catástrofe: 9% das perdas cobertas

- Fato 2026: cerca de 9% das perdas climáticas no Brasil têm seguro, contra cerca de 45% no mundo — [SUSEP](https://www.gov.br/susep/pt-br/assuntos/grupos-de-trabalho/seguros-catastrofe/gt_catastrofe___relatorio_versao_final_assin.pdf/@@display-file/file); [CQCS](https://cqcs.com.br/noticia/menos-de-10-dos-desastres-climaticos-estao-cobertos-pelo-seguro-no-brasil/), set/2026. Nas enchentes do RS, 6,6% de cerca de R$ 90 bi em perdas estavam segurados — [Jornal do Comércio](https://www.jornaldocomercio.com/economia/2024/12/1183487-menos-de-7-dos-prejuizos-causados-pelas-enchentes-tinham-cobertura-securitaria.html), dez/2024.
- Virada até 2035: a Lei 15.526/2026 regulamenta o Fundo de Catástrofe rural e impede o contingenciamento da subvenção ao prêmio `[agendado]` ([CNA](https://cnabrasil.org.br/noticias/para-a-cna-novo-marco-do-seguro-rural-garante-previsibilidade-e-seguranca-para-os-produtores)). A SUSEP propõe um piloto de seguro paramétrico para estados e municípios em 18 a 48 meses (cerca de 2028–2030) e um fundo nacional de catástrofes (Cat Pool) depois `[projeção — SUSEP via CQCS]` ([CQCS](https://cqcs.com.br/noticia/susep-propoe-30-medidas-para-ampliar-protecao-contra-catastrofes-no-brasil/)).
- Tensão: o município vira segurado e precisa de um gatilho que ninguém conteste, mas a rede de estações meteorológicas não cobre o território. Quem mede o evento decide quem recebe.
- Evidência: média.

#### C8. Calor como risco ocupacional

- Fato 2026: o calor custou ao Brasil perdas de trabalho equivalentes a 0,8% do PIB em 2024. Construção (34%) e agropecuária (28%) concentram a perda — [Lancet Countdown](https://lancetcountdown.org/wp-content/uploads/2025/10/Brasil_Lancet-Countdown_2025_Data-Sheet.pdf), out/2025.
- Virada até 2035: o MTE revisa o Anexo 3 da NR-15 para incluir calor a céu aberto, sem fonte artificial. A consulta já encerrou e um grupo tripartite está em curso `[projeção — sem data oficial]` ([gov.br](https://www.gov.br/participamaisbrasil/revisao-anexo-iii-calor-nr15)).
- Tensão: se o sol vira agente insalubre, obra e lavoura passam a medir IBUTG por posto de trabalho, pagar adicional ou reorganizar a jornada, e o passivo trabalhista passa a pesar no balanço.
- Evidência: baixa.

#### C9. Minerais críticos com certidão de origem

- Fato 2026: a Lei 15.506/2026 cria rastreabilidade sob a ANM, um Certificado Mineral de Baixo Carbono e até R$ 5 bi em créditos fiscais em 2030–2034. Os créditos dependem do grau de transformação feito no país — [Agência Gov](https://agenciagov.ebc.com.br/noticias/202609/politica-de-minerais-criticos-preve-rastreabilidade-e-agregacao-de-valor-1), set/2026.
- Virada até 2035: na UE, o passaporte digital da bateria vale em 18/02/2027, a due diligence da cadeia em 18/08/2027 e o conteúdo reciclado mínimo em 18/08/2031: 16% de cobalto, 6% de lítio e 6% de níquel `[agendado]` ([CMS](https://cms.law/en/gbr/legal-updates/eu-sustainable-batteries-regulation-where-are-we-now); [EUR-Lex](https://eur-lex.europa.eu/EN/legal-content/summary/sustainability-rules-for-batteries-and-waste-batteries.html)).
- Tensão: o concentrado brasileiro só entra na bateria europeia com origem e pegada por lote, e o incentivo brasileiro só paga quem processa aqui. Quem exporta bruto e sem dado perde nas duas pontas, e em 2031 o metal reciclado passa a competir com a mina.
- Evidência: alta.

#### C10. Ônibus elétrico: a garagem vira subestação

- Fato 2026: São Paulo chegou a 2.009 ônibus elétricos, com 30 áreas de recarga. Cada ônibus economiza cerca de R$ 20 mil/mês — [Prefeitura de SP](https://prefeitura.sp.gov.br/w/prefeitura-atinge-marco-hist%C3%B3rico-de-2-mil-%C3%B4nibus-el%C3%A9tricos-na-frota-de-s%C3%A3o-paulo-com-entrega-de-mais-250-ve%C3%ADculos), set/2026.
- Virada até 2035: a lei municipal manteve o corte de 100% do CO2 fóssil da frota em 2038 ([Diário do Transporte](https://diariodotransporte.com.br/2025/01/16/em-primeira-mao-nunes-sanciona-pl-de-milton-leite-sobre-poluicao-por-onibus-mas-veta-volta-de-frota-nova-a-diesel/)). Para cumprir, todo ônibus novo precisa ser não fóssil a partir de 2028 `[agendado]` ([ICCT](https://theicct.org/publication/beneficios-de-tecnologias-de-onibus-em-termos-de-emissoes-de-poluentes-do-ar-e-do-clima-em-sao-paulo/)).
- Tensão: o pico de demanda elétrica migra para as garagens à noite. E as baterias da leva 2024–2026 chegam ao fim de vida por volta de 2032–2035 `[premissa: 8–10 anos]`, sem cadeia de segunda vida.
- Evidência: média.

**Destaques da frente C, segundo o agente:**

1. Boi com RG (C5): duas datas duras (EUDR em 2026 e trânsito em 2033), dor num elo invisível da cadeia e pagador claro, o frigorífico exportador.
2. CBAM com SBCE (C3, C2): o Brasil tem carbono real baixo mas não consegue provar por produto. O custo sobe todo ano até 2034, e a partir de 2030 o mesmo dado serve ao mercado interno.
3. Seguro catástrofe (C7): a lacuna é de 9% contra 45%, há lei nova de 2026 e piloto municipal de seguro paramétrico no horizonte. O pagador é público, com resseguro atrás.

### Cruzamentos

Propostos pelos agentes de cada frente. Onde dois agentes chegaram ao mesmo
cruzamento por lados diferentes, ficou um item só.

- **Pós-quântico × envelhecimento e herança** (A1 × B1): quem morrer entre 2030 e 2035 deixa testamentos, procurações e escrituras assinados com RSA. O inventário vai exigir provar a autenticidade de uma assinatura feita com um algoritmo já proibido.
- **Satélite no celular × seguro paramétrico** (A3 × C7): quando uma enchente derruba as torres, o satélite vira a única camada que continua de pé — leva o alerta e serve de prova de presença. E o gargalo da SUSEP é medir o evento: uma medição auditável, por satélite e IA, vira infraestrutura do Cat Pool. Proposto pelas frentes A e C.
- **Energia sobrando × Redata × calor e água no semiárido** (A6, A7 × C8): o lugar com energia sobrando é justamente o que tem menos água e mais calor, e o Redata exige data center quase sem água (0,05 L/kWh).
- **Pix × reforma tributária** (B8 × C1): a retenção automática de tributos no pagamento (split) faz cada Pix comercial carregar imposto em tempo real durante a transição do IBS/CBS até 2033. É o mesmo ano em que a regra de pontos trava. O caixa do pequeno comerciante muda de natureza.
- **Split payment × rastreabilidade** (C1 × C5, C3): a partir de 2028 cada pagamento B2B carrega o imposto em tempo real. Se o mesmo trilho carregar brinco, polígono e emissão, a nota fiscal vira certificado de origem, e crédito e seguro rural passam a ser precificados pela prova, não pela declaração.
- **Agentes de IA que pagam × Pix Automático e open finance × demência** (A5 × B8 × B6): quem autoriza um agente a pagar contas por um idoso em declínio cognitivo, com que limites e com que trilha de auditoria? Hoje não há resposta jurídica nem técnica.
- **Calor × envelhecimento × lacuna de cuidado** (C8 × B1, B6): a exposição de idosos a calor perigoso cresceu cerca de 10 vezes desde 1981–2000 ([Lancet Countdown](https://lancetcountdown.org/wp-content/uploads/2025/10/Brasil_Lancet-Countdown_2025_Data-Sheet.pdf)). O calor mata primeiro o idoso sozinho e sem cuidador pago — 99,2% dos mais pobres dependem da família. Com a NR-15 revista, o calor vira risco precificado ao mesmo tempo no trabalho, na saúde suplementar e na previdência. Proposto pelas frentes B e C.

### Dez tensões mais promissoras

Escolhidas pelo agente principal a partir das três frentes, pelo critério do
prompt: virada datada, dor clara e pagador identificável. É recomendação; o
proprietário reordena à vontade.

| #   | Tensão                                        | Virada datada                                                                                       | Dor                                                                                                | Quem paga                                                        | Origem              |
| --- | --------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------- |
| 1   | A assinatura que precisa valer depois de 2035 | NIST proíbe RSA e ECC depois de 2035; EUA migram até 2030–31; certificados de 47 dias em 2029       | documentos de 20 a 30 anos assinados hoje com algoritmo condenado, por quem nem tem inventário     | cartórios, bancos, hospitais, concessionárias                    | A1, A2              |
| 2   | Carbono baixo que não se consegue provar      | CBAM cobra a partir de 2027 e a gratuidade europeia zera até 2034; SBCE em ondas até 2031           | aço a carvão vegetal e alumínio hídrico caem em valor padrão sem dado por instalação               | exportadores, plantas médias que entram no SBCE                  | C2, C3, C9          |
| 3   | O bezerro invisível                           | EUDR em dez/2026; trânsito de bovino sem brinco proibido em 1/1/2033                                | o frigorífico não enxerga o criador de bezerro; o pequeno criador não tem leitor nem sinal         | frigorífico exportador                                           | C5, A3              |
| 4   | Energia de custo zero sem comprador           | baterias em ago/2028; geração distribuída em regime pleno em 2029; data centers com 3,55 GW em 2030 | 14,3 GW cortados no Nordeste num dia; a conexão à rede vira o recurso escasso                      | geradores, data centers, pequena indústria                       | A6, A7, A8          |
| 5   | O dinheiro de quem perde a memória            | CIN obrigatória para benefício em 2028; ~3,9 mi com demência em 2035 `[premissa]`                   | R$ 29 bi por ano em golpes; idosos nativos do Pix; curatela lenta; voz sintética                   | bancos, que respondem pelo MED; famílias                         | B6, B8, B9, B10, A5 |
| 6   | Quem mede o evento decide quem recebe         | Fundo de Catástrofe (Lei 15.526/2026); piloto paramétrico municipal em 2028–2030                    | 9% das perdas climáticas seguradas, contra 45% no mundo; estações não cobrem o território          | estados e municípios, seguradoras, resseguro                     | C7, A3              |
| 7   | O fim da guerra fiscal e do float             | CBS em 2027; split payment B2B obrigatório em 2028 `[previsto]`; ICMS e ISS extintos em 2033        | plantas e CDs instalados pela alíquota perdem a razão de estar ali; fornecedor pequeno perde caixa | indústria, varejo, operadores logísticos                         | C1, B8              |
| 8   | O choque de horas                             | jornada de 40 h por volta de dez/2027                                                               | 14,9 mi de trabalhadores perdem 4 h por semana enquanto a geração que entra encolhe                | varejo, alimentação, limpeza, segurança                          | B3, B1              |
| 9   | Depois da caneta                              | patente caiu em 2026; pressão sobre SUS e ANS em 2027–2030                                          | uso crônico de massa sem acompanhamento: adesão, perda de músculo, reganho de peso                 | planos, empregadores, SUS                                        | A10, B5             |
| 10  | Quem assina o que a máquina fez               | horizonte dos agentes de ~900 h em 2030 `[projeção]`                                                | o profissional responde por ART, balanço ou petição que não consegue mais revisar                  | escritórios, conselhos profissionais, seguro de responsabilidade | A5                  |

**Fortes, mas fora do corte:** saneamento em 2033 e a entrega real contra a
declarada (C6); calor como risco ocupacional (C8, B4); órbita regulada (A4);
as cerca de 11 mil localidades que só o satélite alcança (A3); escola sobrando
e geriatria faltando no mesmo município (B1); biotecnologia fora da China
(A11); crédito de carbono escasso para a aviação (C4); baterias de ônibus sem
segunda vida (C10); prova de idade e de humanidade (B11).

### Frente D — IA e data centers

Acrescentada em 28 de novembro de 2026 pelo prompt
`fase-1-ideia/03b-evidencias-ia.md`, com dois relatórios anteriores do
proprietário (Projeto V) e buscas novas. O texto completo, no formato desta
seção, está no
[documento de evidências finais](evidencias/fase-1/03b-evidencias-finais.md).
Aqui fica o índice:

- **D1. A fila da tomada:** a conexão à rede é o insumo escasso da IA no
  Brasil, disputado em temporadas do ONS a partir de 2027.
- **D2. A energia que sobra vira prejuízo dividido:** o rateio dos cortes de
  eólicas e solares pela REN 1.170, com efeito a partir de 2027.
- **D3. A computação sobe para a órbita:** o pedido da SpaceX por até 1 milhão
  de satélites de data center, o protótipo do Google em órbita e a regra dos
  cinco anos da FCC.
- **D4. O agente trabalha, alguém responde:** as normas que exigem um
  responsável humano por decisões de máquina.
- **D5. A IA como companhia:** solidão e companhia artificial, já medidas no
  Brasil.
- **D6. A fraude sintética:** documento, foto e voz deixam de provar.

## Lista longa

Três origens, geradas sem que uma visse a outra, em 27 e 28 de novembro de 2026:

- **Claude** — subagente do Claude Code (Claude Opus 5.5) sem o contexto do
  agente principal: 25 ideias, [resposta bruta](evidencias/fase-1/02-claude.md).
- **Codex** — rodado pelo proprietário no repositório: 25 ideias,
  [resposta bruta](evidencias/fase-1/02-codex.md). O Codex incorporou as suas
  25 aqui por extenso; na consolidação, elas viraram linhas da tabela abaixo,
  e o texto completo continua na resposta bruta.
- **Proprietário** — uma ideia própria, trazida em 28 de novembro.

O Gemini, previsto no prompt, foi dispensado pelo proprietário.

Ideias parecidas de origens diferentes viraram uma família só, com os dois
nomes e as duas origens: 51 entradas, 36 famílias. Os campos completos de cada
ideia estão na resposta bruta da sua origem. Nomes, preços e volumes são
premissas de exploração, não cânone.

| ID  | Nome                                  | Em uma frase                                                                                                                              | Virada ou cruzamento | Origem                   |
| --- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------ |
| L01 | Perene · Relicário                    | re-sela com criptografia pós-quântica documentos de longa vida assinados com RSA e prova, num inventário, que estavam íntegros            | A1 × B1              | Claude 1 · Codex 01      |
| L02 | Enxerto · Muda                        | troca a criptografia de frotas de equipamentos legados — medidores, catracas, controladores — sem trocar a máquina                        | A1 × A2              | Claude 2 · Codex 02      |
| L03 | Contraprova                           | conferência independente do que os agentes produzem: seguro de responsabilidade com protocolo (Claude) ou verificação de software (Codex) | A5                   | Claude 3 · Codex 04      |
| L04 | Presença                              | salas de exame sem rede onde o profissional prova, a cada dois anos, que sabe conferir o que o agente produz                              | A5 × B11             | Claude 4                 |
| L05 | Apoio · Resguardo                     | mandato de pagamento para o idoso em declínio cognitivo: a conta continua dele, e o Pix fora do padrão espera o apoiador que ele escolheu | B6 × B8 × B9         | Claude 5 · Codex 05      |
| L06 | Compasso Breve                        | conta com espera escolhida pelo cliente antes de transferências excepcionais, na Colômbia do Bre-B                                        | B8 × B9              | Codex 06                 |
| L07 | Lastro · Caixa Claro                  | antecipa ao pequeno fornecedor o crédito de IBS e CBS que o split payment retém                                                           | C1 × B8              | Claude 6 · Codex 07      |
| L08 | Vertedouro · Sesta Compute            | computação interruptível alimentada pela energia que seria cortada — no Nordeste (Claude) ou na Ibéria (Codex)                            | A6 × A7              | Claude 7 · Codex 03      |
| L09 | Religa                                | compra fábricas que perdem a razão fiscal em 2033 e revende a conexão de alta tensão a data centers presos na fila                        | C1 × A6              | Claude 8                 |
| L10 | Reassento                             | migra sem parada os centros de distribuição que perdem o incentivo fiscal                                                                 | C1 × B3              | Codex 19                 |
| L11 | Frio Ocioso                           | armazena frio com a energia de sobra e vende temperatura contínua a armazéns                                                              | A7 × A8              | Codex 13                 |
| L12 | Guarda Sol                            | instala bateria atrás do medidor em comércios solares e cobra pela economia medida                                                        | A8 × A7              | Codex 15                 |
| L13 | Lingote                               | fundição de alumínio que modula a carga com a energia cortada e vende à Europa lingote de carbono medido                                  | A7 × C3              | Claude 9                 |
| L14 | Segunda Carga                         | baterias de ônibus em segunda vida, como reserva na própria garagem — no Brasil (Claude) ou na UE (Codex)                                 | C10 × C9             | Claude 10 · Codex 14     |
| L15 | Lote Puro                             | recicla metais de bateria em lotes segregados, com origem e composição demonstráveis                                                      | C9 × C10             | Codex 21                 |
| L16 | Pegada                                | verificadora com medição contínua que tira o aço e a peça do valor padrão do CBAM                                                         | C3 × C2              | Claude 11                |
| L17 | Forja Clara                           | fabrica pequenos lotes metálicos com origem e emissão por rota preservadas                                                                | C3 × C9              | Codex 22                 |
| L18 | Ajuste                                | registro e leilão de toneladas de carbono florestal com ajuste correspondente, vendidas a companhias aéreas                               | C4 × C2              | Claude 12                |
| L19 | Reserva SAF                           | logística compartilhada de combustível sustentável de aviação para aeroportos regionais europeus                                          | C4                   | Codex 20                 |
| L20 | Ferra · Primeiro Brinco               | a história do bezerro desde o nascimento, com brinco e leitores que falam com o satélite, vendida ao frigorífico exportador               | C5 × A3              | Claude 13 · Codex 16     |
| L21 | Talhão                                | atesta pela EUDR o cacau e o café de pequenos produtores africanos e adianta a safra contra o atestado                                    | C5 × A3              | Claude 14                |
| L22 | Rastro · Faixa Limpa                  | prova de cada aplicação por drone: caixa-preta homologada (Claude) ou operação instrumentada (Codex)                                      | A9 × A3              | Claude 15 · Codex 17     |
| L23 | Safra Noturna                         | colheita mecanizada à noite em culturas que perderam as horas seguras do dia                                                              | A9 × B3 × C8         | Codex 18                 |
| L24 | Gatilho · Cota d'Água                 | rede de estações que falam com o satélite e produzem o índice auditável que dispara o seguro paramétrico do município                     | A3 × C7              | Claude 16 · Codex 08     |
| L25 | Refúgio · Um Cômodo                   | protege o idoso sozinho no calor: salas e busca em casa acionadas por gatilho (Claude) ou um cômodo protegido na casa (Codex)             | C8 × B1 × B6         | Claude 17 · Codex 09     |
| L26 | Ramal                                 | banheiro modular e ligação ao esgoto instalados em um dia, com sensor que prova ao regulador que a casa ligou                             | C6 × B3              | Claude 18                |
| L27 | Gasômetro                             | captura o metano das estações de esgoto e o vende como biometano                                                                          | C6 × C2              | Claude 19                |
| L28 | Força · Prato Forte                   | preserva o músculo de quem usa GLP-1: estações de treino (Claude) ou refeições acompanhadas (Codex)                                       | A10/B5 × B1          | Claude 20 · Codex 11     |
| L29 | Molde                                 | fábrica brasileira de peptídeos para farmacêuticas americanas que precisam sair da China                                                  | A10 × A11            | Claude 21                |
| L30 | Recreio · Pátio de Dia · Leito Escola | a escola sem crianças vira centro-dia de idosos e campo de formação prática de quem cuida deles                                           | B1 × B6 × B7         | Claude 22 · Codex 12, 23 |
| L31 | Revez                                 | descanso programado para familiares que cuidam de pessoas com demência                                                                    | B6 × B3              | Codex 10                 |
| L32 | Consórcio                             | empregadora única que distribui as 40 horas de cada trabalhador entre os pequenos comércios de uma rua                                    | B3 × B1              | Claude 23                |
| L33 | Laudo                                 | saúde e segurança do trabalho compartilhada que mede calor e risco psicossocial com valor de prova                                        | B4 × C8              | Claude 24                |
| L34 | Desvio · Última Órbita                | conformidade orbital de pequenos satélites: módulo de manobra (Claude) ou retirada contratada antes do lançamento (Codex)                 | A4 × A3              | Claude 25 · Codex 24     |
| L35 | Testemunha                            | câmeras e cadeia de custódia que provam a origem de uma imagem para redações, anos depois                                                 | B11 × A1             | Codex 25                 |
| L36 | _a nomear_                            | vende experiências coletivas presenciais, customizadas e de todo tipo, a quem tem cada vez menos com quem estar                           | fora do mapa         | Proprietário             |

**L36 — a ideia do proprietário, nas palavras dele:** "existe a tendência de
aumento de isolamento social: filhos únicos ou com poucos irmãos, poucos tios,
primos, maior individualismo e dificuldade de fazer amigos. Eu já cheguei a
pensar em uma tecnologia que ganhasse vendendo experiências coletivas
customizadas e interpessoais, presenciais, de todo tipo de natureza." O
isolamento social não estava no mapa de tendências; a ideia o traz de fora.

**A mesma ideia, precisada pelo proprietário em 29 de novembro de 2026:** "a
ideia era um aplicativo de venda e oferta de experiencias, de pessoas comuns,
em grupo, ou até artistas ('Uma pessoa para se juntar a nós 5 nesse bar X, no
lugar Y'; 'Uma experiencia de Golf com o fulano de tal, mestre do golfe').
Semelhante a aplicativos de jantar com desconhecidos ou até um Blablacar,
porém, muito mais ampla, focada no entretenimento, experiencia e imersão
(zoologicos, museus, escolas, cinemas, todo tipo de instituição poderia
ofertar; etc.... envolve arte, esporte, estudos, tudo)."

Em termos de mecanismo, sem acréscimo: um mercado de dois lados para
experiências presenciais em grupo. A oferta vem de três tipos de quem oferece:

- pessoas comuns, que vendem a vaga que sobra num plano que já vai acontecer —
  o lugar vago do carro, levado para o bar;
- especialistas e artistas, que vendem uma experiência com eles;
- instituições — zoológicos, museus, escolas, cinemas —, que vendem
  experiências em grupo.

O escopo é amplo: entretenimento, arte, esporte e estudo. É esta a versão que
vai à `banca`.

## Filtro aplicado

Produzido pelo prompt `fase-1-ideia/03-convergir.md` em 28 de novembro de 2026
pelo agente principal (Claude Code, Claude Opus 5.5). As notas são o juízo da
IA: o proprietário corrige à vontade. Nenhuma família foi descartada.

Legenda: **O** originalidade · **P** por que 2035 · **D** dor e pagador ·
**M** lógica de domínio · **V** demonstrável em pranchas · **C** convicção do
proprietário.

| ID  | Nome                                  | O   | P   | D   | M   | V   | C   | Soma |
| --- | ------------------------------------- | --- | --- | --- | --- | --- | --- | ---- |
| L05 | Apoio · Resguardo                     | 4   | 4   | 5   | 4   | 5   | 4   | 26   |
| L09 | Religa                                | 5   | 5   | 4   | 3   | 3   | 5   | 25   |
| L24 | Gatilho · Cota d'Água                 | 3   | 4   | 5   | 4   | 4   | 5   | 25   |
| L01 | Perene · Relicário                    | 4   | 5   | 4   | 5   | 3   | 3   | 24   |
| L20 | Ferra · Primeiro Brinco               | 3   | 5   | 4   | 4   | 4   | 4   | 24   |
| L25 | Refúgio · Um Cômodo                   | 4   | 4   | 4   | 3   | 5   | 4   | 24   |
| L26 | Ramal                                 | 4   | 5   | 4   | 3   | 4   | 4   | 24   |
| L11 | Frio Ocioso                           | 4   | 4   | 4   | 3   | 4   | 4   | 23   |
| L30 | Recreio · Pátio de Dia · Leito Escola | 4   | 4   | 4   | 3   | 4   | 4   | 23   |
| L22 | Rastro · Faixa Limpa                  | 3   | 4   | 3   | 4   | 4   | 4   | 22   |
| L32 | Consórcio                             | 4   | 5   | 4   | 3   | 3   | 3   | 22   |
| L36 | _a nomear_ (proprietário)             | 3   | 3   | 3   | 3   | 5   | 5   | 22   |
| L16 | Pegada                                | 3   | 5   | 4   | 3   | 3   | 3   | 21   |
| L21 | Talhão                                | 3   | 4   | 4   | 3   | 4   | 3   | 21   |
| L02 | Enxerto · Muda                        | 3   | 4   | 4   | 3   | 2   | 4   | 20   |
| L08 | Vertedouro · Sesta Compute            | 2   | 4   | 4   | 3   | 3   | 4   | 20   |
| L28 | Força · Prato Forte                   | 3   | 4   | 4   | 3   | 4   | 2   | 20   |
| L34 | Desvio · Última Órbita                | 3   | 3   | 3   | 3   | 3   | 5   | 20   |
| L04 | Presença                              | 4   | 3   | 3   | 3   | 4   | 2   | 19   |
| L07 | Lastro · Caixa Claro                  | 3   | 5   | 4   | 2   | 3   | 2   | 19   |
| L13 | Lingote                               | 4   | 4   | 3   | 3   | 2   | 3   | 19   |
| L03 | Contraprova                           | 3   | 3   | 4   | 3   | 3   | 2   | 18   |
| L06 | Compasso Breve                        | 3   | 3   | 4   | 2   | 4   | 2   | 18   |
| L10 | Reassento                             | 3   | 4   | 3   | 2   | 3   | 3   | 18   |
| L12 | Guarda Sol                            | 2   | 5   | 3   | 2   | 3   | 3   | 18   |
| L14 | Segunda Carga                         | 2   | 3   | 3   | 2   | 4   | 3   | 17   |
| L15 | Lote Puro                             | 2   | 4   | 3   | 3   | 3   | 2   | 17   |
| L18 | Ajuste                                | 3   | 4   | 3   | 4   | 2   | 1   | 17   |
| L23 | Safra Noturna                         | 4   | 3   | 3   | 2   | 3   | 2   | 17   |
| L31 | Revez                                 | 2   | 3   | 4   | 2   | 3   | 3   | 17   |
| L17 | Forja Clara                           | 3   | 4   | 3   | 2   | 2   | 2   | 16   |
| L27 | Gasômetro                             | 2   | 4   | 3   | 2   | 2   | 3   | 16   |
| L29 | Molde                                 | 4   | 4   | 3   | 3   | 1   | 1   | 16   |
| L19 | Reserva SAF                           | 2   | 4   | 3   | 2   | 2   | 2   | 15   |
| L35 | Testemunha                            | 2   | 3   | 3   | 2   | 3   | 2   | 15   |
| L33 | Laudo                                 | 2   | 3   | 3   | 2   | 2   | 2   | 14   |

### Justificativas — soma 22 ou mais

Fatos marcados `[fora do mapa — conferir]` não vieram de Tendências.

#### L05 — Apoio · Resguardo (26)

- O4: a tomada de decisão apoiada, do Código Civil `[fora do mapa — conferir]`, vira mandato de pagamento programável; o que os bancos têm hoje é limite e contato de confiança, não co-assinatura por exceção.
- P4: a coorte nativa do Pix chega aos 60+, a demência vai a ~3,9 mi em 2035 `[premissa]` e a CIN é obrigatória para benefício em 2028; a virada é mais demográfica que datada.
- D5: R$ 28,8 bi por ano em golpe via Pix ou boleto, perda que o banco divide pelo MED; a família sente na pele.
- M4: o histórico de consentimento e a integração com vários bancos; quem chega depois precisa refazer o mandato de cada família.
- V5: a tela do Pix estranho esperando a filha se explica sozinha.
- C4: demografia.

#### L09 — Religa (25)

- O5: um cruzamento que nenhuma frente do mapa previu e que só uma IA viu.
- P5: os benefícios de ICMS caem de 2029 a 2032 e somem em 2033; a carga de data centers vai a 3,55 GW em 2030.
- D4: o data center disputa poucos MW na fila do ONS; o dono da fábrica tem um ativo que perde a razão de existir.
- M3: sítios energizados são escassos, mas o jogo é de capital — um fundo imobiliário grande pode copiar.
- V3: mapa de sítios, ficha de um ativo, antes e depois; mostra mais o negócio que um produto.
- C5: infraestrutura — e a resistência do setor à inovação vira a matéria-prima do negócio.

#### L24 — Gatilho · Cota d'Água (25)

- O3: redes de medição para seguro paramétrico existem lá fora; o novo é o gatilho municipal brasileiro, com redundância por satélite.
- P4: a Lei 15.526/2026 e o piloto paramétrico municipal de 2028–2030 — este ainda é proposta da SUSEP.
- D5: 9% das perdas climáticas seguradas, contra 45% no mundo; no RS, 6,6% de cerca de R$ 90 bi.
- M4: quem mede o evento decide quem recebe; série histórica e protocolo aceito pelas partes não se copiam depressa.
- V4: a estação na enchente, o gatilho disparado, o pagamento chegando ao município.
- C5: satélite, sensores e infraestrutura — o centro da formação do proprietário.

#### L01 — Perene · Relicário (24)

- O4: re-selar o passado assinado antes da queda do algoritmo, com a herança como dor; as duas IAs chegaram lá, o mercado ainda não.
- P5: 2035 é literalmente o ano em que o NIST proíbe RSA e ECC.
- D4: cartórios e bancos com acervos de décadas; a dor é jurídica e latente — ninguém a sente até a primeira contestação.
- M5: o fosso é o tempo — a prova de 2029 só se produz em 2029.
- V3: criptografia é invisível; a prancha precisa de uma cena, como um inventário em 2035, para funcionar.
- C3: tecnologia nova, fora do núcleo aeroespacial e de infraestrutura.

#### L20 — Ferra · Primeiro Brinco (24)

- O3: rastreabilidade bovina tem concorrentes; o novo é a história desde o nascimento, com leitor que fala com o satélite.
- P5: EUDR em dezembro de 2026 e trânsito de bovino sem brinco proibido em 1/1/2033.
- D4: o frigorífico exportador paga para abrir a UE; o criador de bezerro não tem como pagar.
- M4: ninguém inventa depois o passado que não foi registrado.
- V4: a genealogia de um animal, a coleta sem sinal, o lote barrado.
- C4: comunicação direta com o satélite e infraestrutura de campo.

#### L25 — Refúgio · Um Cômodo (24)

- O4: acolhimento acionado por um gatilho de calor e pago por seguro paramétrico municipal.
- P4: exposição de idosos a calor perigoso ~10× maior que em 1981–2000; piloto paramétrico em 2028–2030; sem data dura própria.
- D4: o idoso sozinho morre primeiro; o plano paga a internação evitada; o pagador é misto e em parte público.
- M3: rede local e contratos com prefeituras; replicável cidade a cidade.
- V5: a van que busca a senhora no dia de 41 °C é a prancha mais forte da lista.
- C4: demografia — e toca o isolamento que o proprietário trouxe.

#### L26 — Ramal (24)

- O4: junta obra e verificação: o banheiro chega pronto e o sensor prova que a casa ligou.
- P5: a meta de 90% de coleta e tratamento de esgoto é de 2033, e o investimento precisa subir cerca de 65%.
- D4: a concessionária com meta em contrato paga por ligação verificada; a família ganha um banheiro.
- M3: fábrica e equipes de instalação dão escala; a prova por sensor pode virar o padrão do regulador.
- V4: casa antes e depois, instalação em um dia, painel de ligações verificadas.
- C4: infraestrutura resistente à inovação, nas palavras do proprietário.

#### L11 — Frio Ocioso (23)

- O4: vende temperatura, não energia; a bateria é o próprio frio.
- P4: cortes de até 14,3 GW no Nordeste e o fim da transição da geração distribuída em 2029.
- D4: o armazém que não pode desligar no pico paga caro.
- M3: polos perto da geração, com contratos de energia; copiável por grandes operadores de frio.
- V4: duas curvas, a da geração e a da temperatura, contam a história.
- C4: infraestrutura e energia.

#### L30 — Recreio · Pátio de Dia · Leito Escola (23)

- O4: o prédio que perde a criança ganha o idoso e forma quem cuida dele.
- P4: idosos superam as crianças por volta de 2029 `[premissa]`; fim do ensino a distância em saúde em 2027.
- D4: município com escola ociosa e geriatria faltando; famílias pagam o centro-dia.
- M3: contratos de uso de imóveis bem localizados; replicável.
- V4: a planta da escola convertida, a rotina de um dia.
- C4: demografia.

#### L22 — Rastro · Faixa Limpa (22)

- O3: telemetria de drone existe; o novo é o registro lacrado e homologado como prova.
- P4: o RBAC 100 da ANAC e o fim da dispensa da prova teórica em 2027.
- D3: a deriva gera disputa, mas o pagador ainda não sente a dor de forma constante.
- M4: o registro só vale se vier lacrado de equipamento homologado; quem vira o padrão fica com o mercado.
- V4: mapa de exclusão, missão cancelada por vento, dossiê da aplicação.
- C4: drone agrícola é aeronáutica, regulada pela ANAC.

#### L32 — Consórcio (22)

- O4: leva para o varejo urbano o consórcio de empregadores que a lei já admite no campo `[fora do mapa — conferir]`.
- P5: jornada de 40 horas por volta de dezembro de 2027, por emenda constitucional.
- D4: o pequeno lojista perde horas sem poder cortar salário.
- M3: densidade de lojas numa mesma rua; replicável por empresas de trabalho temporário.
- V3: a escala de uma pessoa em cinco lojas; legível, pouco visual.
- C3: demografia e trabalho, na borda das áreas declaradas.

#### L36 — a ideia do proprietário (22)

- O3: jantares e encontros entre desconhecidos já existem, como Timeleft e Meetup `[fora do mapa — conferir]`; a originalidade precisa estar no mecanismo — o que faz uma experiência "customizada e de todo tipo" funcionar entre pessoas que não se conhecem.
- P3: como está, a ideia não aponta uma virada datada. O mapa oferece três: o dia livre de 14,9 mi de trabalhadores a partir de dezembro de 2027 (B3); a NR-1, que obriga as empresas a gerir risco psicossocial desde maio de 2026 (B4); e famílias cada vez menores (B1). Ancorada nelas, a nota sobe para 4.
- D3: a solidão é dor real e grande `[fora do mapa — conferir: Comissão da OMS sobre Conexão Social, 2025]`, mas o pagador não está claro. O indivíduo paga pouco e cancela; o empregador, pela NR-1, e o plano de saúde pagariam mais e com contrato.
- M3: densidade local e dado sobre que grupo funciona com quem podem virar fosso; mas mercados locais de encontro nunca tiveram um dominante.
- V5: o convite, o grupo, o momento do encontro — é muito fácil de mostrar.
- C5: é a ideia do proprietário.

### Leitura transversal: da declaração para a prova

A observação guardada no diário se confirma na lista: das doze famílias de
soma 22 ou mais, sete são negócios de prova — Apoio (vontade), Gatilho
(evento), Perene (autenticidade), Ferra (origem), Ramal (ligação), Rastro
(aplicação) e, em parte, Refúgio (o gatilho de calor). E isso apareceu também
na lista do subagente Claude, que não leu o diário.

**Onde ajuda:** explica a lógica de domínio. Quem guarda a prova fica com o
mercado, porque o passado não se refaz (Perene, Ferra) e porque a medição
aceita pelas partes não se troca (Gatilho). É a resposta mais forte para "por
que ela monopolizou".

**Onde engana:** negócio de prova tende a ser invisível e com cara de
conformidade regulatória — a nota V cai —, e uma banca que lê cem cases pode
ver muitos "plataforma de verificação". O risco é um case correto e chato. A
saída é a prova ter um rosto: a filha que aprova o Pix, a estação dentro da
enchente, o herdeiro diante do juiz.

**E a ideia do proprietário fica do outro lado:** conexão, não prova. Num campo
cheio de verificação, isso pode ser diferencial — se ganhar uma virada datada
e um pagador.

### Recomendação de finalistas

Três setores diferentes, para a crítica da `banca`:

1. **L24 — Gatilho · Cota d'Água** (clima e seguro): a dor mais bem medida da
   lista e o encaixe mais direto com a formação do proprietário.
2. **L05 — Apoio · Resguardo** (finanças e idosos): a maior soma, a única
   favorita das duas IAs e a prancha que se explica sozinha.
3. **L09 — Religa** (infraestrutura e energia): a ideia mais original da lista,
   com as datas mais duras.

E uma quarta, fora da conta: **L36, a ideia do proprietário**, para que ela
receba a mesma crítica independente que as outras antes de ser mantida ou
deixada.

Por que as outras de soma alta ficaram de fora:

- **L01 Perene:** forte, mas a prancha é a mais difícil de tornar visível; fica
  como reserva se a banca derrubar uma finalista.
- **L20 Ferra:** a mesma lógica de prova de campo por satélite que o Gatilho,
  com dor menor; levar as duas seria repetir.
- **L25 Refúgio:** ocupa a mesma vaga demográfica do Apoio; pode se combinar
  com a ideia do proprietário — "ninguém fica sozinho" é tema dos dois.
- **L26 Ramal:** bom, mas a lógica de domínio é de empreiteira, e o case
  pede uma empresa que monopolizou.
- **L11 Frio Ocioso** e **L30 Recreio:** sólidas, sem nada que a Religa e o
  Apoio não façam melhor no mesmo setor.
- **L22 Rastro** e **L32 Consórcio:** dor e pagador ainda difusos.

### Revisão pela lente de IA

Produzida pelo prompt `fase-1-ideia/03b-evidencias-ia.md` em 28 de novembro de
2026 (Claude Code, Claude Opus 5.5). O proprietário não gostou da maior parte
da lista e pediu a IA no centro, trazendo dois relatórios anteriores dele, do
Projeto V. A evidência nova e o dossiê das candidatas estão no
[documento de evidências finais](evidencias/fase-1/03b-evidencias-finais.md).

Duas coisas mudam as notas:

- **A convicção.** O foco em IA declarado pelo proprietário sobe o critério C
  das famílias em que a IA é a causa do problema ou o motor da operação.
- **A evidência.** O Projeto V e as buscas novas trazem viradas e pagadores
  que a lista não tinha.

Três famílias também mudam de mecanismo, e as notas delas valem para a versão
do dossiê, não para a da Lista longa: a Contraprova passa a ser ela mesma a
signatária; a ideia do proprietário ganha o agente pessoal que combina
encontros e o empregador como pagador; a Última Órbita passa a retirar
satélites de computação.

| ID  | Nome                                      | O   | P   | D   | M   | V   | C   | Soma | Antes |
| --- | ----------------------------------------- | --- | --- | --- | --- | --- | --- | ---- | ----- |
| L09 | Religa                                    | 5   | 5   | 4   | 4   | 4   | 5   | 27   | 25    |
| L36 | _a nomear_, com a lente de IA             | 4   | 4   | 4   | 3   | 5   | 5   | 25   | 22    |
| L03 | Contraprova, refundada                    | 4   | 4   | 4   | 4   | 4   | 4   | 24   | 18    |
| L34 | Desvio · Última Órbita, com a lente de IA | 4   | 4   | 3   | 3   | 4   | 5   | 23   | 20    |
| L08 | Vertedouro · Sesta Compute                | 2   | 5   | 4   | 3   | 3   | 5   | 22   | 20    |
| L04 | Presença                                  | 4   | 3   | 3   | 3   | 4   | 3   | 20   | 19    |
| L35 | Testemunha                                | 2   | 3   | 3   | 2   | 3   | 3   | 16   | 15    |

Justificativas, só das notas que mudaram:

- **L09 Religa.** M3→4: o mapa da rede e o domínio das temporadas de acesso do
  ONS, duas por ano a partir de 2027, somam um fosso de dado à escassez física;
  continua sendo jogo de capital. V3→4: o Projeto V dá as telas — margem por
  barramento, garantia por MW, a disputa de 451 MW por 228 MW.
- **L36, com a lente de IA.** O3→4: a empresa passa a ser o lugar onde agentes
  pessoais combinam encontros, e vende o que mede a quem paga; não é o jantar
  entre desconhecidos que já existe. P3→4: o dia livre de dez/2027, a NR-1 e a
  companhia artificial já medida no Brasil (D5). D3→4: o pagador passa a ser o
  empregador, pela NR-1; continua sendo a premissa mais frágil da ideia. M
  fica em 3 e sobe se o protocolo de agentes se confirmar.
- **L03 Contraprova, refundada.** O3→4: deixa de segurar quem assina e passa a
  ser a signatária. P3→4: as normas que exigem um responsável já valem — Lei
  15.040, RN 623, CFM 2.454 —, e o volume vem do horizonte dos agentes (A5).
  M3→4: registro profissional, capacidade de seguro e histórico de erro.
  V3→4: o certificado e o mapa de risco. C2→4: o foco declarado em IA; e a
  ART é do mundo do proprietário, que é engenheiro.
- **L34 Última Órbita, com a lente de IA.** O3→4: o fim de vida da computação
  em órbita é um problema que o mapa não tinha. P3→4: o pedido da SpaceX à FCC
  (jan/2026), o protótipo do Google em órbita (out/2026) e a regra dos cinco
  anos da FCC. V3→4: a captura em órbita é a prancha mais visual da lista. D e
  M ficam em 3: o mercado depende de a computação em órbita escalar até 2035, a
  maior incerteza do dossiê.
- **L08 Vertedouro.** P4→5: o rateio dos cortes pela REN 1.170, em 2027–2028.
  C4→5: o foco em IA. O fica em 2, porque computação alimentada por energia
  cortada já existe fora do Brasil `[fora do mapa — conferir]`; por isso entra
  no dossiê como módulo da Religa, não como candidata.
- **L04 Presença e L35 Testemunha.** C sobe um ponto pelo foco em IA; as duas
  continuam abaixo de 22.

#### Recomendação revista

Para a crítica da `banca` no prompt 04, quatro candidatas, cada uma num lugar
onde a IA não resolve sozinha:

1. **L09 — Religa** (ativo físico: a energia e a conexão de que a IA precisa):
   a maior soma da lista, as datas mais duras e a infraestrutura, centro das
   áreas do proprietário.
2. **L03 — Contraprova, refundada** (responsabilidade: o uso intenso de IA nos
   negócios): o gargalo que o Projeto V encontrou em todas as profissões
   reguladas que estudou — a lei pede alguém que assine.
3. **L36 — a ideia do proprietário, com a lente de IA** (presença humana): a
   prancha mais forte, agora com virada datada e pagador.
4. **L34 — Última Órbita, com a lente de IA** (órbita): a aposta. É a área do
   proprietário e a ideia mais incerta, e vai à banca para receber uma
   resposta clara.

Ficam de fora L05 Apoio (26) e L24 Gatilho (25): fortes, mas sem a IA no
centro. Se o proprietário quiser um contraponto sem IA na crítica, o Gatilho
entra no lugar da Última Órbita. A soma não decide sozinha, e a escolha das
finalistas é do proprietário.

#### Finalistas confirmadas pelo proprietário

Em 29 de novembro de 2026, o proprietário confirmou as quatro, com uma
correção: a L36 vai à `banca` na versão dele — o mercado de experiências em
grupo descrito em Lista longa —, não na versão do dossiê. A IA tinha trocado o
mecanismo da ideia, pondo no lugar dele o agente que combina encontros e o
empregador como pagador. As notas da L36 na tabela acima valem para a versão
recusada.

## Finalistas e crítica

Para cada finalista: a crítica da `banca`, o que teria de ser verdade para a
ideia funcionar, e como ela se salva ou por que morre.

Produzida pelo prompt `fase-1-ideia/04-banca.md` em 29 de novembro de 2026:
quatro instâncias da `banca` no Claude Code (Claude Opus 5.5), uma por
finalista, sem ver as outras nem as notas da IA. As críticas inteiras, com
fontes, estão na [resposta bruta](evidencias/fase-1/04-banca-claude.md).

| Finalista         | Originalidade | Cuidado, potencial | "X com IA"?                         | Veredito          | Bloqueios |
| ----------------- | ------------- | ------------------ | ----------------------------------- | ----------------- | --------- |
| L09 Religa        | 4             | 3                  | não: a IA é a demanda               | segue com mudança | 1         |
| L03 Contraprova   | 3             | 4                  | não, se o produto for a assinatura  | segue com mudança | 0         |
| L34 Última Órbita | 3             | 4                  | não: a IA é a causa da demanda      | segue com mudança | 0         |
| L36, proprietário | 2             | 2                  | não usa IA                          | segue com mudança | 2         |

As notas vêm de instâncias diferentes e não estão calibradas entre si:
ordenam mal as finalistas que ficam a um ponto uma da outra.

**Rodada independente do Codex, em 29/11/2026:** uma nova instância da
`banca` por finalista, sem ver outras críticas nem as notas anteriores. Os
oito itens de cada avaliação, com fontes e datas, estão na
[resposta bruta do Codex](evidencias/fase-1/04-banca-codex.md). A tabela acima
e os primeiros três tópicos de cada finalista são do Claude; os complementos
abaixo estão identificados como Codex. São recomendações, sem recorte aprovado
ou empresa escolhida.

| Finalista | Originalidade — Codex | Cuidado, potencial — Codex | Veredito — Codex |
| --- | --- | --- | --- |
| L09 Religa | 3/5 | 4/5 | segue com uma mudança |
| L03 Contraprova, refundada | 3/5 | 4/5 | segue com uma mudança |
| L34 Última Órbita | 2/5 | 4/5 | segue com uma mudança |
| L36, versão do proprietário de 29/11 | 2/5 | 3/5 | segue com uma mudança |

O uso de IA mede o processo e não recebe nota nesta rodada. Para o Codex,
nenhuma das quatro depende necessariamente de ser "X com IA"; Contraprova
precisa vender responsabilidade efetiva, e L36 precisa demonstrar mais que
recomendação de experiências por algoritmo. As notas são opiniões sobre o
potencial, não validação das premissas ou avaliação do acabamento já entregue.

### L09 Religa

- **Crítica.** "É o powered land do Texas com sotaque de reforma tributária — e
  por que o data center não compra a fábrica sozinho?" Comprar indústria
  parada pela conexão já existe nos EUA, e lá quem compra é o próprio
  operador. A guerra fiscal pode ter atraído cargas de dezenas de MW, não de
  centenas.
- **O que teria de ser verdade.** O mais frágil: o montante de uso da rede passa
  ao comprador do imóvel. O decreto da temporada de acesso não trata de cessão,
  e prevê que quem sai devolva a margem à disputa. Se for assim, a Religa
  compra galpão.
- **Como se salva.** Pela venda com arrendamento de volta: ela compra o sítio
  anos antes do fim do incentivo, e o fabricante opera até sair. É um canal
  que o fundo não tem. **Condição:** a cessão do contrato de uso confirmada
  na fonte, antes do cânone.

- **Codex — crítica:** comprar a fábrica não demonstra que a conexão poderá
  atender outra carga sem perder a vantagem de prazo. Comprar primeiro também
  não explica vencer compradores com mais capital.
- **Codex — teria de ser verdade, premissas:** a reconversão preserva
  capacidade aproveitável pelo comprador (**mais frágil**); existem sítios
  adequados disponíveis; a reforma provoca vendas suficientes; aquisição,
  adaptação, espera e capital cabem no preço; a empresa obtém exclusividade
  dos bons sítios.
- **Codex — como se salva, proposta:** vender reconversão industrial com
  capacidade validada e mostrar um sítio completo, incluindo aprovação,
  recusa e retorno sobre o capital. Se a vantagem elétrica não sobreviver à
  reconversão, a tese central não se sustenta.

### L03 Contraprova, refundada

- **Crítica.** "É um escritório com apólice; a AIUC e a Garfield já faziam
  isso em 2025, e o 'por que 2035' é 'os agentes melhoraram'." No Brasil, a
  assinatura é pessoal e muda de conselho para conselho: a empresa não é a
  signatária, ela emprega quem assina. E os erros de um mesmo modelo andam
  juntos, o que encarece o seguro.
- **O que teria de ser verdade.** O mais frágil: um conselho profissional aceita
  a conferência por amostragem como diligência suficiente para assinar.
- **Como se salva.** Com uma só assinatura — a ART de engenharia, que é do
  mundo do proprietário. O "por que 2035" passa a ser um ato datado do
  conselho aceitando a amostragem, como premissa do cânone.

- **Codex — crítica:** economizar revisão enquanto assume o prejuízo do erro
  exige demonstrar que a seleção funciona. A alternativa é revisar tanto que
  vira um escritório, ou revisar pouco e acumular perdas. Conferir, assinar e
  segurar precisam de responsabilidades explícitas.
- **Codex — teria de ser verdade, premissas:** a seleção mantém baixo o risco
  dos trechos não revistos, inclusive após mudanças dos agentes (**mais
  frágil**); perdas simultâneas são seguráveis a um custo viável; o protocolo
  é aceito no serviço escolhido; o preço cobre revisão, seguro, perdas e
  operação; o histórico pode ser reutilizado legalmente e melhora a decisão.
- **Codex — como se salva, proposta:** um único entregável regulado, com
  signatário, revisão e cobertura delimitados; mostrar também recusa e erro
  indenizado. Sem economia demonstrada e revisão suficiente, a garantia vira
  promessa sem sustentação.

### L34 Última Órbita

- **Crítica.** "É a Starfish Space com um data center pintado no alvo." A
  Starfish já tem, desde jan/2026, um contrato de descarte de fim de vida para
  uma constelação, e a Astroscale já contrata a saída antes do lançamento.
  Quem lança um milhão de satélites resolve a saída em casa.
- **O que teria de ser verdade.** O mais frágil: uma fração relevante dos
  satélites de computação morre sem propulsão em altitudes onde o arrasto leva
  mais de cinco anos para derrubá-los, e o operador não resolve sozinho.
- **Como se salva.** Ela vende a garantia de saída do satélite de computação,
  com preço fixado antes do lançamento, e só nas altitudes em que a conta de
  decaimento provar que o arrasto não resolve. Essa conta é trabalho de
  engenheiro aeroespacial, ou seja, do proprietário.

- **Codex — crítica:** remoção e contrato antecipado têm precedentes, e o
  mercado de computação orbital continua sendo uma aposta. Mesmo que cresça,
  é preciso explicar por que o operador compra da entrante em vez de resolver
  a saída ou contratar um fornecedor existente.
- **Codex — teria de ser verdade, premissas:** a computação orbital ganha
  escala; operadores preferem a Última Órbita às alternativas (**mais
  frágil**); a carteira financia prontidão e retiradas; capturas de veículos
  avariados cabem em limites técnicos, prazos e responsabilidades aceitáveis.
- **Codex — como se salva, proposta:** trocar a garantia genérica por um
  contrato delimitado, com elegibilidade, exclusões, compensação e conta da
  carteira. Sem vantagem competitiva e preço que cubra prontidão e falhas,
  a narrativa orbital não basta.

### L36, a ideia do proprietário

- **Crítica.** "É o Airbnb Experiences com o Timeleft dentro, e os dois já
  existem." Especialistas, desconhecidos em grupo e encontros locais já têm
  dono em 2026. Nada até 2035 torna a empresa possível; só a demanda cresce. E
  a amplitude trabalha contra: um mercado de dois lados vence pela densidade
  numa categoria, e são três começos do zero.
- **O que teria de ser verdade.** O mais frágil: um grupo de amigos aceita
  vender a vaga, e um desconhecido paga para entrar num grupo que já se
  conhece.
- **Como se salva.** Com um recorte, e sem ele morre. Ela vende a vaga que sobra
  em planos reais a quem ganhou com o fim da escala 6x1 uma folga que os amigos
  não têm: a solidão como problema de calendário. Essa vaga é a única parte que
  as buscas não acharam em 2026. **Atenção:** o recorte corta a amplitude, que
  o proprietário apontou como o diferencial da ideia.

- **Codex — versão criticada:** a do proprietário em **Lista longa**, com
  pessoas comuns, especialistas/artistas e instituições, no mercado amplo de
  entretenimento, arte, esporte e estudo. A versão recusada do dossiê não foi
  usada.
- **Codex — crítica:** variedade e encontros entre desconhecidos não
  distinguem por si só a proposta. O isolamento torna o problema relevante,
  mas não explica o que só se tornou viável até 2035. A oferta ocasional de
  quem já tem um plano é o ponto com mais potencial, sujeito a disponibilidade
  local, segurança, cancelamentos e custo de suporte.
- **Codex — teria de ser verdade, premissas propostas:** agentes pessoais
  tornam viável coordenar e preencher vagas ocasionais até 2035 (**mais
  frágil**, inspirada em D5); pessoas comuns aceitam oferecer lugares;
  participantes pagam pela experiência e pela facilidade; reservas por região
  e horário sustentam uma comissão após os custos. A comissão e a virada são
  acréscimos da banca, não decisões ou declarações do proprietário.
- **Codex — como se salva, proposta:** manter os três tipos de oferta e a
  amplitude, mas fazer da viabilidade econômica da oferta ocasional o argumento
  de 2035; demonstrar uma reserva de cada tipo e seus custos e falhas. Se a
  única novidade for recomendação por IA, a objeção de originalidade permanece.

### O que as quatro críticas têm em comum

Síntese da rodada do Claude; as diferenças do Codex estão em **Divergência
entre IAs**.

- **Nenhuma finalista morreu, e todas pedem um recorte:** um canal, uma
  assinatura, uma faixa de altitude, um tipo de oferta. O defeito comum das
  versões do dossiê era a amplitude.
- **Cada crítica achou um concorrente real que o dossiê não citava:**
  TeraWulf, AIUC e Garfield, Starfish, e Airbnb e WeRoad. A busca de
  concorrentes da rodada anterior foi a parte mais fraca.
- **Duas finalistas têm um trabalho que só o proprietário faz:** a conta de
  decaimento da Última Órbita e a ART da Contraprova.
- **Contaminação.** Duas instâncias viram, numa busca no arquivo, linhas das
  seções vedadas. A da Religa viu a própria nota e diz ter ficado um ponto
  abaixo dela; a da Última Órbita diz não ter usado o que viu.

### Recomendação para a decisão

Síntese das duas rodadas, feita pelo Claude Code em 29 de novembro de 2026, a
pedido do proprietário. Segundo ele, o Codex recomendou a Religa em primeiro;
o Claude tinha recomendado a Última Órbita. As duas IAs punham a Contraprova em
segundo.

| Finalista     | Originalidade, Claude · Codex | Cuidado, Claude · Codex | Onde as duas concordam que ela pode morrer |
| ------------- | ----------------------------- | ----------------------- | ------------------------------------------ |
| Religa        | 4 · 3                         | 3 · 4                   | a conexão não passar ao comprador          |
| Contraprova   | 3 · 3                         | 4 · 4                   | a amostragem não sustentar a garantia      |
| Última Órbita | 3 · 2                         | 4 · 4                   | o operador não comprar de uma entrante     |
| L36           | 2 · 2                         | 2 · 3                   | não haver virada até 2035                  |

As mudanças propostas para a Religa se somam: comprar o sítio antes do fim do
incentivo, com arrendamento de volta ao fabricante, como quer o Claude; e
vender só a capacidade validada, como quer o Codex. Para a Contraprova, as
duas IAs pedem um único entregável regulado. Para a L36, divergem: o Claude
corta a amplitude, e o Codex a mantém.

**A recomendação revista é a Religa, com a Contraprova de reserva.** A
Última Órbita cai do primeiro lugar. O Codex achou um texto da Astroscale de
26/11/2026 sobre o fim de vida dos data centers orbitais, ou seja, uma
incumbente já ocupa o recorte. E nenhuma das duas críticas respondeu por que
o operador compraria de uma entrante.

Por que a Religa:

- é a mais original nas duas leituras, e originalidade é o critério que a
  prancha não conserta depois;
- tem o "por que 2035" mais datado: as temporadas de acesso a partir de 2027
  e o fim do ICMS em 2033;
- a IA é a demanda, sem cair em "X com IA";
- é do Brasil, e infraestrutura é área do proprietário.

O risco dela é um fato, não uma opinião: se o contrato de uso da rede passa a
quem compra. Três buscas em 29/11 não acharam a regra, que está nos
Procedimentos de Rede do ONS (Submódulo 15). Há duas saídas:

- conferir a regra na Fase 2, antes do cânone;
- aceitá-la como premissa declarada e responder a ela numa prancha.

A Contraprova é a escolha mais segura: notas iguais nas duas críticas e
nenhum bloqueio externo. O teto dela, porém, é mais baixo: já existem
seguros de IA em 2026, e o "por que 2035" dela é "os agentes melhoraram".

## Divergência entre IAs

Claude e Codex receberam o mesmo prompt e o mesmo mapa, sem ver a resposta um
do outro. O Gemini foi dispensado.

**Onde convergiram.** Das 25 ideias de cada um, 14 caem nas mesmas famílias.
Cada uma das tensões 1, 3, 4, 5, 6, 7 e 9 do mapa produziu nas duas IAs a mesma
empresa, e duas vezes com o mesmo nome — Contraprova e Segunda Carga. O mapa
conduz a geração mais do que parece. A única favorita em comum foi Apoio ·
Resguardo (L05).

**Onde divergiram.** No temperamento, mais que no assunto:

- O **Claude** foi mais ousado. Inventou cruzamentos que o mapa não tinha —
  Religa (C1 × A6), Lingote (A7 × C3), Molde (A10 × A11), Ramal (C6 × B3) — e
  contou histórias de domínio de mercado com tíquetes de bilhões.
- O **Codex** foi mais operacional e cauteloso. Cada ideia declara o que não
  presume ("não se presume que…"), os tíquetes são menores, há mais negócios
  de serviço físico e mais mercados fora do Brasil (9 contra 7). Quase toda
  ideia traz nas pranchas um caso de falha: um turno suspenso, um lote barrado,
  um paciente sem melhora. É um traço de cuidado que vale levar para as
  pranchas da ideia escolhida, qualquer que seja.

**O que só um viu.**

- Só o Claude: Presença, Religa, Lingote, Pegada, Ajuste, Talhão, Ramal,
  Gasômetro, Molde, Consórcio, Laudo.
- Só o Codex: Compasso Breve, Reassento, Frio Ocioso, Guarda Sol, Lote Puro,
  Forja Clara, Reserva SAF, Safra Noturna, Revez, Testemunha.

**Apostas arriscadas.** O Claude apostou na Molde, uma fábrica de peptídeos
movida por uma lei americana. O Codex, na Última Órbita, a retirada de
satélites vendida antes do lançamento.

**O que nenhuma das duas viu.** O isolamento social. Ele não estava no mapa, e
as IAs só recombinaram o que receberam: tudo o que propuseram tem origem
rastreável em A, B ou C. A única ideia sobre pessoas estarem juntas veio do
proprietário (L36). É o limite de uma ideação ancorada num mapa — e o motivo
de o mapa não ser a única entrada.

### Críticas da banca às finalistas — 29/11/2026

Comparação dos [pareceres do Claude](evidencias/fase-1/04-banca-claude.md)
com os [pareceres do Codex](evidencias/fase-1/04-banca-codex.md), sem expor
as instâncias válidas do Codex às notas anteriores ou às outras críticas.

**Convergência:** ambas pedem uma mudança nas quatro ideias. Religa depende
da capacidade elétrica aproveitável; Contraprova, de um único serviço e revisão
defensável; Última Órbita, de diferenciação e economia da retirada; L36, de um
argumento de 2035 além de mais isolamento e mais variedade. Nenhuma banca
escolheu a empresa pelo proprietário.

**Diferenças que mudam a discussão:**

- **Religa:** Claude dá mais originalidade (4 contra 3) e menos potencial de
  cuidado (3 contra 4). Propõe compra antecipada com arrendamento de volta;
  Codex pede reconversão com capacidade validada. São propostas condicionais:
  antecipar a compra não demonstra, por si, a capacidade que poderá ser vendida.
- **Contraprova:** as notas coincidem. Claude quer fazer da aceitação da
  amostragem por um conselho o marco de 2035; Codex pede demonstrar economia e
  responsabilidade antes de depender dessa aceitação. Nenhuma aceitação
  futura foi incorporada como fato.
- **Última Órbita:** Claude dá 3 em originalidade; Codex dá 2 e aponta no seu
  parecer um comunicado de concorrente que já discute o ciclo de vida da
  computação orbital. Claude concentra o teste na necessidade física de
  retirada por altitude; Codex, na escolha do fornecedor e nos limites e
  custos da garantia. Vender saída antes do lançamento, sozinho, não responde
  à crítica de diferenciação de nenhuma das duas.
- **L36:** originalidade 2 nas duas; cuidado 2 no Claude e 3 no Codex. Claude
  recomenda abandonar a amplitude e vender a vaga que sobra a quem tem folga
  fora de sincronia com os amigos, apoiando-se em B3 e D5. Codex preserva o
  mercado amplo do proprietário e propõe coordenação por agentes como hipótese
  de viabilidade da oferta ocasional, sem adotar como fatos as normas e
  estatísticas não verificadas do mapa. Também questiona a exclusividade de
  misturar conhecidos e desconhecidos. As mudanças de mecanismo ou escopo
  sugeridas por qualquer banca continuam sem aprovação.

**Limites da comparação:** os pareceres brutos do Claude sobre Religa e Última
Órbita registram exposição incidental a notas das seções vetadas; portanto,
a comparação entre IAs não é inteiramente cega. No Codex, duas rodadas com
exposição incidental foram descartadas e substituídas antes da entrega por
novas instâncias com recortes exatos. Os quatro pareceres gravados confirmaram
isolamento. As buscas foram limitadas; não encontrar concorrente não prova
exclusividade, e fonte comercial descreve uma oferta, não comprova desempenho.

## Decisão

**L09 Religa**, escolhida pelo proprietário em 29 de novembro de 2026.

- **A versão:** a de Finalistas e crítica › Recomendação para a decisão, que
  soma as mudanças das duas bancas. A Religa compra sítios industriais com
  conexão de alta tensão anos antes do fim do incentivo fiscal, arrendando-os
  de volta ao fabricante até ele sair, e vende a data centers só a capacidade
  de rede validada.
- **O nome:** Religa é provisório. O definitivo, em inglês, sai na Fase 3.
- **Por quê:** é a mais original nas duas críticas, tem o "por que 2035" mais
  datado — temporadas de acesso a partir de 2027 e fim do ICMS em 2033 —, põe
  a IA como demanda sem cair em "X com IA", e infraestrutura é área do
  proprietário.
- **Condição herdada:** a regra de troca de titular do contrato de uso da rede
  (Procedimentos de Rede do ONS, Submódulo 15) é conferida no início da Fase 2.
  Se ela impedir que a capacidade passe ao comprador, a ideia cai, e a reserva
  é a L03 Contraprova, com a ART de engenharia.
- **A condição, conferida em 29/11/2026:** o veredito é "só se", e a Religa
  segue. Na distribuição, onde está a fábrica típica, o contrato vigente muda
  de titular com a mesma demanda se o titular antigo e o novo assinarem um
  acordo (REN 1.000, art. 139). Se o contrato acabar antes, a capacidade se
  perde. Na rede básica, a regra de cessão é lacuna, e o caminho é comprar a
  empresa que assina o contrato, como premissa. O detalhe e as fontes estão
  em [evidencias/fase-2/01-conexao.md](evidencias/fase-2/01-conexao.md).

## Descartadas

Cada ideia descartada, com o motivo em uma linha. As notas citadas são as de
Filtro aplicado: O originalidade, P por que 2035, D dor e pagador, M lógica
de domínio, V demonstrável em pranchas, C convicção.

| ID  | Nome                                  | Saiu em          | Motivo                                                                                                                     |
| --- | ------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------- |
| L03 | Contraprova, refundada                | crítica da banca | **reserva**: notas iguais nas duas bancas e sem bloqueio externo, mas seguro de IA já existe em 2026 e o 2035 dela é fraco |
| L34 | Última Órbita                         | crítica da banca | Starfish e Astroscale já ocupam o recorte, e nenhuma banca respondeu por que o operador compraria de uma entrante          |
| L36 | ideia do proprietário                 | crítica da banca | as duas bancas a puseram em último: sem virada até 2035 e com Airbnb Experiences e Timeleft já no mercado                  |
| L05 | Apoio · Resguardo                     | lente de IA      | a maior soma do filtro, mas sem a IA no centro que o proprietário pediu                                                    |
| L24 | Gatilho · Cota d'Água                 | lente de IA      | a dor mais bem medida, mas sem a IA no centro                                                                              |
| L08 | Vertedouro · Sesta Compute            | lente de IA      | O 2: computação com energia cortada já existe fora do Brasil; nem como módulo da Religa — uma empresa, um problema         |
| L04 | Presença                              | lente de IA      | soma 20 mesmo com a lente de IA, abaixo das finalistas                                                                     |
| L35 | Testemunha                            | lente de IA      | soma 16 mesmo com a lente de IA                                                                                            |
| L01 | Perene · Relicário                    | convergência     | forte, mas a prancha mais difícil de tornar visível                                                                        |
| L20 | Ferra · Primeiro Brinco               | convergência     | a mesma prova de campo por satélite do Gatilho, com dor menor                                                              |
| L25 | Refúgio · Um Cômodo                   | convergência     | ocupa a mesma vaga demográfica do Apoio                                                                                    |
| L26 | Ramal                                 | convergência     | lógica de domínio de empreiteira, não de quem ficou com o mercado                                                          |
| L11 | Frio Ocioso                           | convergência     | sólida, sem nada que a Religa não faça melhor no setor de energia                                                          |
| L30 | Recreio · Pátio de Dia · Leito Escola | convergência     | sólida, sem nada que o Apoio não faça melhor no setor demográfico                                                          |
| L22 | Rastro · Faixa Limpa                  | convergência     | dor e pagador difusos                                                                                                      |
| L32 | Consórcio                             | convergência     | dor e pagador difusos                                                                                                      |
| L16 | Pegada                                | filtro, soma 21  | V 3 e C 3: verificadora de emissão, com valor pouco visível e longe das áreas do proprietário                              |
| L21 | Talhão                                | filtro, soma 21  | C 3, e a mesma lógica de atestado por satélite da Ferra                                                                    |
| L02 | Enxerto · Muda                        | filtro, soma 20  | V 2: trocar a criptografia de equipamento legado não se vê em prancha                                                      |
| L28 | Força · Prato Forte                   | filtro, soma 20  | C 2: longe das áreas do proprietário                                                                                       |
| L07 | Lastro · Caixa Claro                  | filtro, soma 19  | M 2 e C 2: antecipar crédito tributário não dá fosso                                                                       |
| L13 | Lingote                               | filtro, soma 19  | V 2: uma fundição é difícil de mostrar como produto                                                                        |
| L06 | Compasso Breve                        | filtro, soma 18  | M 2 e C 2, e a dor é a mesma que o Apoio cobre                                                                             |
| L10 | Reassento                             | filtro, soma 18  | M 2: serviço de mudança, sem lógica de domínio                                                                             |
| L12 | Guarda Sol                            | filtro, soma 18  | O 2 e M 2                                                                                                                  |
| L14 | Segunda Carga                         | filtro, soma 17  | O 2 e M 2                                                                                                                  |
| L15 | Lote Puro                             | filtro, soma 17  | O 2 e C 2                                                                                                                  |
| L18 | Ajuste                                | filtro, soma 17  | V 2 e C 1: registro de carbono florestal, invisível em prancha                                                             |
| L23 | Safra Noturna                         | filtro, soma 17  | M 2 e C 2                                                                                                                  |
| L31 | Revez                                 | filtro, soma 17  | O 2 e M 2                                                                                                                  |
| L17 | Forja Clara                           | filtro, soma 16  | M 2, V 2 e C 2                                                                                                             |
| L27 | Gasômetro                             | filtro, soma 16  | O 2, M 2 e V 2                                                                                                             |
| L29 | Molde                                 | filtro, soma 16  | V 1 e C 1: uma fábrica de peptídeos não se mostra em prancha                                                               |
| L19 | Reserva SAF                           | filtro, soma 15  | O 2, M 2, V 2 e C 2                                                                                                        |
| L33 | Laudo                                 | filtro, soma 14  | a menor soma do filtro                                                                                                     |
