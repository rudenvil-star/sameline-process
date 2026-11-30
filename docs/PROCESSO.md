# Processo

O diário do case. Alimenta duas coisas do envio: o vídeo de até 3 minutos — o
que tentamos, o que não funcionou, como usamos IA — e o campo "AI tools you
used" do formulário.

## Ferramentas de IA usadas

Só o que foi de fato usado. Uma linha por ferramenta, atualizada a cada entrada
nova do diário.

| Ferramenta                    | Para quê                                                                                                                                                                                                                                                                                                                                                                                                                 | Fases   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| Claude Code (Claude Opus 5.5) | análise do modelo de operação, roadmap, documentos-guia, templates, script de captura; pesquisa de tendências com três subagentes em paralelo e busca na web; consolidação; evidências finais e dossiê das candidatas; pesquisa normativa e de mercado com agentes de leitura; o cânone e as contas dele; crítica do cânone com a banca isolada, conferência dos achados nas fontes, correções e síntese das duas bancas | 0, 1, 2 |
| Codex                         | geração independente de 25 empresas, registro bruto e organização da lista longa; crítica independente das quatro finalistas com pesquisa web, síntese e comparação dos pareceres das IAs; crítica independente do cânone com banca isolada, contas refeitas e conferência de fontes e concorrentes                                                                                                                      | 1, 2    |

## Como registrar

Uma entrada por tarefa, de três a oito linhas, no fim do arquivo:

```markdown
### AAAA-MM-DD — Fase N — título curto

- **Fiz:** o que foi feito.
- **IA:** ferramenta — para quê.
- **Funcionou:** o que deu certo.
- **Não funcionou:** o que falhou ou foi descartado, e por quê.
- **Decidiu:** o proprietário, ou uma proposta da IA que ele aceitou.
```

Falha honesta vale mais que sucesso arrumado: é o que o vídeo pede.

## Diário

### 2026-11-27 — Fase 0 — Ordem do trabalho e base do workspace

- **Fiz:** li o enunciado; analisei o repositório do Plotopus, outro projeto do
  proprietário, como modelo de operação — `AGENTS.md` mestre, templates de
  prompt, pranchas HTML/CSS; decidi a ordem e montei a base do workspace.
- **IA:** Claude Code (Claude Opus 5.5) — análise do modelo do Plotopus,
  proposta de ordem e roadmap, redação dos documentos-guia e templates, script
  de captura.
- **Funcionou:** herdar do Plotopus o `AGENTS.md` mestre, a estrutura de prompt
  Âncora · Tarefa · Restrições · Referências, o template de correção que
  reproduz antes de corrigir, e as pranchas estáticas sem build.
- **Não funcionou:** a maquinaria de qualidade do Plotopus — matriz
  critério → prova, gates de teste, ADRs, executores paralelos. Ela existe para
  proteger código de produção e dados de autor; aqui seria custo sem retorno.
  O risco deste case é outro — a ficção se contradizer e o prazo — e as regras
  foram reescritas para ele: o cânone único em `EMPRESA.md` e a revisão por
  captura.
- **Não funcionou:** a captura simples do Edge em modo headless fotografa só a
  primeira tela e não avisa imagem quebrada. Foi trocada por
  `scripts/captura.mjs`, sem dependência, que fotografa a página inteira em
  desktop e mobile e avisa recurso ausente, erro de script e rolagem
  horizontal. No primeiro teste, já pegou um título transbordando em 390px.
  O script levava 18s porque um timer de segurança prendia o processo; agora
  leva cerca de 5s.
- **Travas:** a regra que proíbe `rm -rf`, recém-escrita em
  `.claude/settings.json`, barrou o próprio agente ao limpar os arquivos de
  teste; o classificador do modo automático barrou também a tentativa
  equivalente no PowerShell. As travas funcionam. A limpeza de `tmp/`, que
  está fora do Git, ficou com o proprietário.
- **Decidiu:** o proprietário — ordem "base antes da ideia", limitada à Fase 0,
  porque o processo é um terço da avaliação e a ideação precisa ser registrada
  desde o início; site em inglês; Claude Code e Codex com `AGENTS.md` mestre.
  Hospedagem: Cloudflare Pages publicando a partir do GitHub — proposta da IA,
  aceita pelo proprietário. O motivo decisivo foi o endereço:
  `<empresa>.pages.dev` sustenta a empresa "como se existisse", e
  `<usuario>.github.io` a desmente; de quebra, o repositório pode ficar
  privado.

### 2026-11-27 — Fase 1 — Mapa de tendências de 2026 a 2035

- **Fiz:** escrevi os prompts 01 (tendências) e 02 (lista longa). Executei o
  01 com três agentes de pesquisa em paralelo, um por frente — tecnologia;
  pessoas e economia; planeta e regras —, cada um lendo o `AGENTS.md` e o
  prompt como qualquer agente do repositório. Consolidei 32 mudanças, 7
  cruzamentos e as dez tensões mais promissoras em `IDEIAS.md` › Tendências.
- **IA:** Claude Code (Claude Opus 5.5) — três subagentes com busca na web,
  cerca de 190 chamadas de ferramenta e 11 a 13 minutos cada, em paralelo; o
  agente principal consolidou e escolheu as dez tensões.
- **Funcionou:** dividir por frente. Cada agente trouxe viradas datadas que não
  estavam no radar: certificados TLS de 47 dias em 2029, trânsito de bovino
  sem brinco proibido em 1/1/2033, a licença da FCC que exige 15 mil satélites
  falando direto com o celular até outubro de 2035. Duas frentes chegaram, cada
  uma por seu lado, à semaglutida genérica (A10, B5) e ao seguro paramétrico
  medido por satélite (A3 × C7): convergência independente é sinal de tensão
  real.
- **Não funcionou:** os agentes marcaram como `[agendado]` coisas apoiadas em
  notícia, não no texto da norma (B2, B7, B10), e um ano de cruzamento
  demográfico (B1) era conta do próprio agente. Eles mesmos declararam isso,
  porque o prompt exigia separar fato de premissa — mas os links não foram
  reverificados um a um. Regra nova: todo fato reabre na fonte antes de entrar
  no cânone, na Fase 2. A pesquisa também derrubou uma virada que parecia certa:
  a CVM revogou a obrigatoriedade do relatório climático no padrão ISSB.
- **Observação guardada:** sete das dez tensões são a mesma mudança vista de
  lados diferentes — a passagem da **declaração** para a **prova**: prova de
  autenticidade (1), de carbono (2), de origem (3), de vontade e identidade (5),
  do evento (6), de recolhimento (7) e de revisão humana (10). A leitura ficou
  fora do mapa de propósito: o mapa é colado nas outras IAs no prompt 02, e ela
  ancoraria todas na mesma direção. Entra no prompt 03, na convergência.
- **Decidiu:** a IA propôs as dez tensões; o proprietário reordena. A versão
  Claude do prompt 02 roda num subagente sem o contexto do agente principal,
  para ser tão independente quanto as outras IAs. As respostas brutas de cada
  IA passam a ser guardadas em `docs/evidencias/`.

### 2026-11-27 — Fase 1 — Lista longa de empresas para 2035 com Codex

- **Fiz:** executei o prompt de lista longa; preservei a resposta original em `docs/evidencias/fase-1/02-codex.md` e incorporei as 25 propostas completas em `IDEIAS.md` › Lista longa, com origem individual e conferência de diversidade.
- **IA:** Codex — ideação a partir do mapa fornecido, sem busca nova, subagentes ou leitura de outra resposta de lista longa; organização dos registros e conferência estrutural por Python local.
- **Funcionou:** 25 empresas com todos os campos, 23 cruzamentos, nove mercados externos explícitos mais um global, 18 produtos claramente não centrados em software e no máximo quatro propostas por setor; separar A10/B5 evitou contar a mesma virada duas vezes.
- **Não funcionou:** a primeira leitura no terminal exibiu acentos corrompidos e a incorporação via pipe do PowerShell falhou por codificação antes de gravar os documentos; leitura em UTF-8 e um script temporário em arquivo resolveram. Não houve descarte de ideias nesta rodada.
- **Limites:** preços, perdas, desempenho e condições de escala são premissas; as fontes do mapa não foram reverificadas. Só havia uma resposta à lista longa, portanto a comparação entre IAs ainda não tem segundo insumo. A resposta bruta foi mantida intacta.
- **Decidiu:** o proprietário pediu a exploração; Codex recomenda Resguardo, Frio Ocioso e Segunda Carga, e destaca Última Órbita como aposta mais arriscada. São recomendações: nenhuma escolha, nota de filtro ou mudança no cânone; sem commit ou publicação.

### 2026-11-28 — Fase 1 — Lista longa consolidada e convergência

- **Fiz:** o prompt 02 rodou em duas IAs, sem que uma visse a outra — num
  subagente do Claude Code sem o contexto do agente principal, e no Codex,
  rodado pelo proprietário. O proprietário trouxe uma ideia própria e declarou
  as suas áreas. Consolidei 51 entradas em 36 famílias, escrevi a divergência
  entre IAs, e escrevi e executei o prompt 03: notas para as 36 famílias,
  justificativa para as 12 de soma 22 ou mais, leitura transversal e
  recomendação de finalistas.
- **IA:** Claude Code (Claude Opus 5.5) — subagente para o prompt 02, cerca de
  18 minutos; agente principal para a consolidação e a convergência. Codex —
  prompt 02, rodado no repositório.
- **Funcionou:** o `AGENTS.md` mestre funcionou no Codex sem nenhum ajuste: ele
  leu o prompt, guardou a resposta bruta, incorporou a lista e escreveu a
  própria entrada no diário. E a leitura da "prova", guardada fora do mapa,
  reapareceu sozinha na lista do subagente que não a conhecia.
- **Não funcionou:** o mapa conduziu demais. Das 25 ideias de cada IA, 14
  caíram nas mesmas famílias, duas com o mesmo nome. E nenhuma IA saiu do mapa:
  o isolamento social, que o proprietário trouxe, não apareceu em 50 ideias.
  Ideação ancorada num mapa recombina, não descobre — a entrada humana de fora
  do mapa tem lugar próprio no método. Também: o prompt 02 não dizia em que
  formato incorporar a lista, e o Codex a incorporou por extenso; na
  consolidação as ideias viraram linhas de tabela, e o texto completo ficou nas
  respostas brutas.
- **Decidiu:** o proprietário dispensou o Gemini e trouxe a L36. A IA
  recomendou Gatilho, Apoio e Religa como finalistas, mais a ideia do
  proprietário para a crítica da banca. A escolha das finalistas é do
  proprietário.

### 2026-11-28 — Fase 1 — Evidências finais, com a IA no centro

- **Fiz:** o proprietário não gostou da maior parte das 50 ideias e pediu a IA
  no centro — data centers, o uso intenso de IA nos negócios —, trazendo dois
  relatórios anteriores dele, do Projeto V. Escrevi e executei o prompt 03b:
  li os relatórios pela pergunta do case, acrescentei ao mapa a frente D (IA e
  data centers), montei o dossiê de quatro candidatas em
  `docs/evidencias/fase-1/03b-evidencias-finais.md` e revi as notas e a
  recomendação em `IDEIAS.md`.
- **IA:** Claude Code (Claude Opus 5.5) — leitura dos dois relatórios, oito
  buscas na web (computação em órbita, regra da FCC, solidão e IA) e o
  dossiê. Os relatórios do Projeto V foram feitos antes do case, pelo
  proprietário, com o Claude.
- **Funcionou:** o próprio Projeto V deu o argumento contra transplantar as
  ideias dele: em um mês, duas das três apostas perderam nota porque o espaço
  de "IA aplicada a um processo" já tinha dono ou tinha virado commodity. Daí
  saiu a lente dos quatro lugares onde a IA não resolve sozinha — ativo físico,
  responsabilidade, presença humana e prova —, que reorganizou a lista sem
  inventar ideia nova: a Religa já era a ideia de data centers, e a
  Contraprova, a do uso intenso de IA.
- **Não funcionou:** nenhuma das ideias do Projeto V sobreviveu sozinha como
  empresa de 2035: todas respondem "onde a IA ainda não chegou em 2026", e em
  2035 isso se lê como "X com IA". E a lista longa já tinha as respostas de IA
  com nota baixa, porque o critério de convicção não conhecia o foco em IA: a
  preferência declarada mudou as notas, e isso fica registrado. A pesquisa
  brasileira de 2026 sobre solidão foi lida em notícia, não na fonte primária.
  Os PDFs ficaram fora do repositório, porque trazem o plano de outro projeto.
- **Decidiu:** o proprietário pediu o foco em IA e trouxe os relatórios. A IA
  recomenda à banca Religa, Contraprova refundada, a ideia do proprietário com
  a lente de IA e a Última Órbita; a escolha das finalistas é do proprietário.

### 2026-11-29 — Fase 1 — Crítica da banca às quatro finalistas

- **Fiz:** o proprietário confirmou as quatro finalistas e corrigiu a L36. A
  versão do dossiê, com o agente que combina encontros e o empregador como
  pagador, não era a ideia dele: ele quer um aplicativo de experiências em
  grupo, ofertadas por pessoas comuns, artistas e instituições. Registrei a
  versão dele em `IDEIAS.md`, escrevi o prompt 04 e rodei a `banca`. As
  críticas brutas estão em `docs/evidencias/fase-1/04-banca-claude.md`; a
  síntese, em `IDEIAS.md` › Finalistas e crítica.
- **IA:** Claude Code (Claude Opus 5.5) — quatro instâncias da `banca` em
  paralelo, uma por finalista, cada uma com três buscas na web; o agente
  principal escreveu o prompt e a síntese.
- **Funcionou:** com a crítica isolada por finalista, cada `banca` achou um
  concorrente real que o dossiê não tinha — Starfish, AIUC, TeraWulf, Airbnb —
  e um furo concreto: na Religa, o decreto da temporada de acesso não trata da
  cessão do contrato de uso. Nenhuma finalista morreu, e as quatro pediram o
  mesmo remédio: recortar.
- **Não funcionou:** a IA tinha trocado o mecanismo da ideia do proprietário
  na rodada anterior, e só ele percebeu; uma ideia "melhorada" pela IA deixou
  de ser dele. As notas não ficaram calibradas entre as instâncias. E o veto
  às notas vazou: duas instâncias viram, numa busca no arquivo, linhas das
  seções vedadas. Uma ordem de "não leia" não isola um agente que pode buscar
  no arquivo; o isolamento de verdade seria uma cópia só com o que ele pode
  ler.
- **Decidiu:** o proprietário confirmou as finalistas e corrigiu a L36. A
  escolha da ideia é dele e está pendente.

### 2026-11-29 — Fase 1 — Crítica independente das quatro finalistas com Codex

- **Fiz:** executei `fase-1-ideia/04-banca.md`; gravei os quatro pareceres brutos em `docs/evidencias/fase-1/04-banca-codex.md` e acrescentei a síntese, as notas e a comparação com o Claude em `IDEIAS.md`, preservando a síntese recebida durante a execução.
- **IA:** Codex — quatro instâncias independentes do papel `banca`, somente leitura, uma por finalista; três consultas de busca web por parecer válido, com abertura de fontes primárias; agente principal responsável pela gravação e síntese.
- **Funcionou:** as quatro críticas trazem os oito itens e separam fatos, premissas e opiniões; a L36 foi lida na versão do proprietário de 29/11, preservando o mercado amplo e identificando como propostas da banca a comissão e a coordenação por agentes.
- **Não funcionou:** duas leituras iniciais por busca de texto/headings expuseram notas vetadas; descartei as rodadas da Religa e da Contraprova e refiz com instâncias novas e recortes exatos. Os pareceres existentes do Claude também registram exposição na Religa e na Última Órbita; essa limitação ficou explícita na comparação, sem editar os brutos.
- **Decidiu:** o proprietário confirmou as finalistas e pediu esta rodada. As mudanças sugeridas são recomendações das bancas; nenhuma empresa, recorte ou premissa foi escolhida ou incorporada ao cânone.

### 2026-11-29 — Fase 1 — Síntese das duas bancas e recomendação revista

- **Fiz:** a pedido do proprietário, comparei as críticas do Claude e do
  Codex às quatro finalistas e escrevi `IDEIAS.md` › Finalistas e crítica ›
  Recomendação para a decisão.
- **IA:** Claude Code (Claude Opus 5.5) — a síntese e três buscas na web sobre
  a cessão do contrato de uso da rede, a premissa que decide a Religa.
- **Funcionou:** a segunda banca mudou a recomendação. O achado do Codex — a
  Astroscale publicou em 26/11/2026 um texto sobre o fim de vida dos data
  centers orbitais — tirou a Última Órbita do primeiro lugar. A recomendação
  passou a ser a Religa, com a Contraprova de reserva, e convergiu com a do
  Codex.
- **Não funcionou:** a primeira recomendação do Claude se apoiou numa só banca
  e pesou demais a frase mais memorável. As três buscas não acharam a regra de
  troca de titular do contrato de uso, que está nos Procedimentos de Rede do
  ONS, e o fato decisivo da Religa continua aberto. Claude e Codex escreveram
  na mesma seção de `IDEIAS.md` com minutos de diferença. O Codex preservou o
  texto do Claude, mas a regra de um escritor por arquivo dependeu de sorte.
- **Decidiu:** o proprietário pediu a síntese. A escolha da ideia é dele e
  está pendente.

### 2026-11-29 — Fase 1 — Decisão: Religa

- **Fiz:** registrei a escolha em `IDEIAS.md` › Decisão e as 35 descartadas,
  cada uma com o motivo, em Descartadas; atualizei o Roadmap.
- **IA:** Claude Code (Claude Opus 5.5) — registro.
- **Funcionou:** a escolha saiu da convergência de duas IAs depois de a
  recomendação do Claude mudar com a crítica do Codex, e não da soma do filtro.
  A Religa liderava a lista desde a convergência, com a ideia mais original da
  lista e as datas mais duras.
- **Não funcionou:** a ideia escolhida carrega uma premissa regulatória que a
  Fase 1 não conseguiu fechar: a cessão do contrato de uso da rede. Ela passa
  para a Fase 2 como condição, com a Contraprova de reserva.
- **Decidiu:** o proprietário escolheu a Religa, na versão recomendada pela IA
  a partir das duas bancas; o nome definitivo, em inglês, fica para a Fase 3.

### 2026-11-29 — Fase 2 — A capacidade de rede passa a quem compra a fábrica

- **Fiz:** commit da Fase 1, autorizado pelo proprietário. Escrevi e executei
  o prompt `fase-2-canone/01-conexao.md`, a condição herdada da escolha da
  Religa. A resposta está em `docs/evidencias/fase-2/01-conexao.md`.
- **IA:** Claude Code (Claude Opus 5.5) — oito buscas na web e cinco agentes de
  leitura, que leram o Decreto 12.772/2025, a REN 1.000/2021 e resumos da
  Portaria MME 129/2026; o agente principal escreveu o veredito.
- **Funcionou:** o veredito é "só se", e a Religa segue. Na distribuição, onde
  está a fábrica típica, o contrato muda de titular com a mesma demanda se o
  titular antigo e o novo assinarem um acordo (REN 1.000, art. 139). A regra
  mudou o mecanismo: a Religa compra um contrato que não pode caducar, e o
  arrendamento de volta deixou de ser opção para virar o centro. Ler o texto
  primário corrigiu a banca do Claude: a vedação do decreto que ela apontou
  como bloqueio vale para pedidos pendentes, não para contratos vigentes.
- **Não funcionou:** a regra de cessão do contrato na rede básica não
  apareceu, e ficou como lacuna. A Portaria 129/2026 veio em PDF protegido e
  não foi lida. O site da ANEEL recusou a leitura automatizada, e a REN 1.000
  foi lida numa cópia de terceiro.
- **Decidiu:** o proprietário autorizou o commit e o prompt. As mudanças de
  mecanismo são propostas para o cânone; a decisão é dele.

### 2026-11-29 — Fase 2 — O cânone da Religa

- **Fiz:** escrevi e executei o prompt `fase-2-canone/02-canone.md`. O
  `EMPRESA.md` ficou completo, cada fato de 2026 foi reaberto em
  `docs/evidencias/fase-2/02-fontes.md`, e o formato e a lista de pranchas
  entraram no Roadmap, na Fase 4.
- **IA:** Claude Code (Claude Opus 5.5) — doze buscas na web e seis agentes
  de leitura em paralelo para as fontes; quatro buscas para conferir que os
  nomes fictícios não são de empresa ou executivo real; um script, fora do
  repositório, que fecha as contas do cânone.
- **Funcionou:** reabrir as fontes corrigiu dois números da Fase 1. Os 3,55
  GW de 2030 eram pico da rede básica, e a projeção subiu para 5,6 GW médios
  em agosto. Os 2,94 GW eram a disputa identificada no começo, e a final foi
  de 451 MW por 228 MW. A primeira disputa deu o preço de referência que
  faltava: lances médios de cerca de R$ 800 por kW. As respostas às bancas
  viraram números: um sítio completo, com uma recusa, rende 28% ao ano, e o
  portfólio de 2035 é 24% do mercado alcançável.
- **Não funcionou:** as projeções oficiais de 2026 divergem demais para
  sustentar sozinhas a demanda de 2035, de 3,4 GW médios a 20 GW. A carga de
  2035 virou premissa, com sensibilidade. Duas páginas recusaram a leitura
  automatizada, e os números delas não entraram. O preço da fundição
  americana está numa fonte só, e não achei preço de aluguel de data center
  no Brasil: o preço da Religa é premissa.
- **Decidiu:** o proprietário aceitou os quatro ajustes do prompt 01 e
  autorizou o 02. O modelo de cobrança, o preço, o tamanho do portfólio e a
  lista de pranchas são propostas da IA, aguardando o aceite dele.

### 2026-11-29 — Fase 2 — Aceite do cânone e prompt da banca

- **Fiz:** registrei o aceite do proprietário no cânone, no Roadmap e na fila
  de prompts, e escrevi o prompt `fase-2-canone/03-banca.md`, para ele
  executar em outra sessão. Commitei o cânone aceito antes da banca, para que
  as correções dela apareçam num diff separado.
- **IA:** Claude Code (Claude Opus 5.5) — o registro e o prompt.
- **Funcionou:** o prompt aplica duas lições da Fase 1. A `banca` lê uma pasta
  que só tem o que ela pode ler, em vez de receber uma ordem de "não leia". O
  Codex e o Claude recebem o mesmo pedido, palavra por palavra, e escrevem em
  arquivos separados, uma IA de cada vez.
- **Não funcionou:** o cânone foi aceito sem leitura de fora: o mesmo agente
  escreveu as contas e as conferiu. A banca do prompt 03 é a primeira
  conferência independente.
- **Decidiu:** o proprietário aceitou as quatro recomendações do prompt 02 —
  a venda do sítio validado a R$ 3.000 por kW, 560 MW entregues em 2035 e o
  site com cinco páginas no núcleo, com a `index.html` de piloto —, pediu o
  prompt 03 e autorizou o commit antes da banca. O desenho da rodada e o
  commit antecipado são propostas da IA.

### 2026-11-29 — Fase 2 — Crítica independente do cânone com Codex

- **Fiz:** executei somente a parte A de `fase-2-canone/03-banca.md`: preparei `tmp/banca-03/` com os três arquivos autorizados e gravei a resposta literal em `docs/evidencias/fase-2/03-banca-codex.md`, com modelo, data, pasta e hash do cânone; não fiz síntese nem correções.
- **IA:** Codex — uma instância do papel `banca`, modelo `gpt-6.1-sol`, esforço `high`, sem herdar a conversa principal; leitura e pesquisa, sem edição ou delegação. A skill `revisor` apoiou o agente principal, respeitando o formato específico do prompt.
- **Funcionou:** os três arquivos isolados conferem por SHA-256 com os originais; o parecer tem os nove itens e 818 palavras fora da tabela de contas, e sua gravação foi comparada literalmente à resposta final. A banca deu 3/5 em originalidade e 3/5 em pensamento e cuidado, com veredito de pronto depois dos dois bloqueios sobre validação e responsabilidade pelo ativo.
- **Não funcionou:** a configuração nativa do papel exigiu ler também `docs/CASE.md`, fora da pasta isolada; ele é idêntico à cópia autorizada, e a lista “Li” declara o desvio. Segundo o agente, nenhuma crítica anterior foi consultada. A primeira preparação com limpeza foi bloqueada automaticamente; a inspeção confirmou que a pasta ainda não existia, e ela foi criada sem exclusão.
- **Decidiu:** o proprietário pediu somente a parte A. Os achados são recomendações brutas da banca, ainda sem conferência pelo agente principal; a segunda leitura, a síntese, a validação dos achados e eventuais decisões ficam para as partes B e C no Claude Code. Cânone, Roadmap e fila permaneceram intactos; sem commit ou publicação.

### 2026-11-30 — Fase 2 — A banca do Claude e a síntese das duas

- **Fiz:** executei as partes B e C de `fase-2-canone/03-banca.md`. Copiei de
  novo os três arquivos para `tmp/banca-03/`, rodei o subagente `banca` com o
  pedido palavra por palavra e gravei o parecer bruto em
  `03-banca-claude.md`. Conferi os achados das duas bancas, reabri as fontes
  questionadas, corrigi no `EMPRESA.md` os erros de nove achados e escrevi
  `03-sintese.md`.
- **IA:** Claude Code (Claude Opus 5.5) — um subagente `banca`, isolado na
  pasta, com três buscas e cinco fontes; três agentes de leitura para reabrir a
  iNFRA, a REN 1.000, o Cenário Energia, a BDGD e o religa.me; um script, fora
  do repositório, que refez as contas.
- **Funcionou:** as duas bancas acharam coisas diferentes. O Codex atacou o
  mecanismo, a fábrica que sai sem comprador; o Claude atacou o mercado: a
  escassez provada é da transmissão, e a Religa vende distribuição. A
  conferência confirmou os dois lados, e a espera evitada caiu de 18 a 42 para
  4 a 28 meses. A sensibilidade, que o Codex deu como errada, estava certa com
  3,42 GW: só o texto arredondava.
- **Não funcionou:** a pasta isolada não isolou de todo. As definições do papel
  mandam ler `docs/CASE.md`, e o Codex o leu, idêntico à cópia. O registro do
  subagente do Claude veio vazio, e a lista "Li" dele não pôde ser auditada. A
  primeira limpeza da pasta foi bloqueada; os arquivos foram sobrescritos e
  conferidos byte a byte. A REN 1.000 só foi lida na segunda tentativa, e o
  manual da BDGD recusou a leitura: o achado do dado público ficou sem
  conferência. O cânone escrito e conferido pelo mesmo agente usava quatro
  fontes além do que diziam: a iNFRA, o Cenário Energia, a eixos e a REN
  1.000.
- **Decidiu:** o proprietário pediu as partes B e C. As correções são erros
  confirmados, pela regra do prompt; as cinco decisões da síntese são
  propostas da IA e aguardam o aceite dele. Sem commit.

### 2026-11-30 — Fase 2 — Aceite das cinco decisões da banca

- **Fiz:** levei ao `EMPRESA.md` as cinco decisões aceitas: a regra do sítio
  sem comprador na saída e três riscos aceitos novos; o financiamento, com a
  dívida, os juros e o resultado de 2035; a sensibilidade aos 35% e o gatilho
  de 2029 a 2033; o dado de saída como vantagem; e o veto ao nome Religa,
  também no Roadmap › Decisões. Fechei a Fase 2 no Roadmap e o prompt 03 na
  fila.
- **IA:** Claude Code (Claude Opus 5.5) — a redação e um script, fora do
  repositório, que refez as contas novas.
- **Funcionou:** as contas novas fecham com as antigas. Os juros comem 47% do
  aluguel, o pico de capital de 2032 divide-se em R$ 483 mi de dívida e
  R$ 322 mi próprios, e Maracanaú rende 50% ao ano sobre o capital próprio.
  Com o recorte a 20%, a Religa ainda tem 42% do SAM.
- **Não funcionou:** o caso de um sítio que acaba mal, sugerido pela banca do
  Codex, ficou de fora: ele pede a tarifa de demanda de 2026 com fonte, e a
  recomendação aceita o deixava para quando sobrasse tempo. A TIR de 50% sobre
  o capital próprio depende da taxa de 7%, que é premissa sem âncora.
- **Decidiu:** o proprietário aceitou as cinco recomendações, D1 a D5. A
  redação de cada uma e os números de 60% e 7% são propostas da IA. Sem
  commit: aguarda autorização.
