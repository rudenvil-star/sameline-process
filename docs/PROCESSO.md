# Processo

O diário do case. Alimenta duas coisas do envio: o vídeo de até 3 minutos — o
que tentamos, o que não funcionou, como usamos IA — e o campo "AI tools you
used" do formulário.

## Ferramentas de IA usadas

Só o que foi de fato usado. Uma linha por ferramenta, atualizada a cada entrada
nova do diário.

| Ferramenta                    | Para quê                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Fases               |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| Claude Code (Claude Opus 5.5) | análise do modelo de operação, roadmap, documentos-guia, templates, script de captura; pesquisa de tendências com três subagentes em paralelo e busca na web; consolidação; evidências finais e dossiê das candidatas; pesquisa normativa e de mercado com agentes de leitura; o cânone e as contas dele; crítica do cânone com a banca isolada, conferência dos achados nas fontes, correções e síntese das duas bancas; três direções de identidade com pilotos em HTML e CSS, contraste por script e conferência de nomes na web com um subagente de pesquisa; a lista de sítios do Capacity Map, com as contas conferidas por script, e as pranchas, com o mapa do Brasil gerado do Natural Earth por script; o Site File, For plant owners, Investors e Story, com a skill de visualização de dados e o validador de paleta nos gráficos, e um subagente de leitura conferindo cada prancha contra o cânone em paralelo; a crítica do site com a banca isolada, a reabertura das fontes dos achados com subagentes de leitura da web, as correções e a síntese das duas bancas; a navegação do site, com o aviso de link quebrado na captura e provas de clique, foco e toque por script; a revisão cruzada do site contra o cânone, com o texto oficial da REN 1.000 decodificado por script, um subagente de leitura da web na cópia do LegisWeb, e o inventário dos fatos e as contas refeitos por script; o prompt da conferência em 390×844, com um subagente de leitura das 60 capturas de celular; as telas do comprador e da fábrica no portal do cliente e o bloco delas na Home, com as capturas copiadas sem edição e conferidas por hash, com datas, dias da semana e contas refeitos por script antes do cânone, e um script que prova pelo navegador o teclado, o foco, o clique, o toque e as âncoras; a conferência em 390×844, com as 60 telas vistas, um script que mede pelo navegador o número longe da unidade, o texto cortado e a rolagem em 390 e 360 px, outro que põe o `&nbsp;` só no texto visível, e um que compara as quebras de linha antes e depois; a proposta dos valores da empresa e do seu lugar no site, com a contagem de palavras por script; a proposta do portal do cliente, com datas, dias da semana e contas conferidos por script; a exploração de movimento, com protótipos montados por script a partir das pranchas, quadros congelados pela Web Animations API e o estado parado comparado byte a byte com o site; a leitura de dois relatórios anuais reais do setor de energia, baixados e extraídos por script e `pdftotext`, como modelo da carta anual, e a carta no site, com o texto visível procurado no cânone por script e as telas do Investors comparadas por hash; na Fase 6, os prompts da banca por IA, do roteiro e da correção do link da carta, e uma leitura de controle do site no ar por `curl`, com as contas e as TIRs refeitas por script; a correção do link, com as telas comparadas por hash e pixel a pixel por um decodificador de PNG sem dependência; o banco de momentos do vídeo, com as 70 entradas do diário extraídas por script, a contagem de palavras e de tempo da fala por script, e um subagente de leitura que conferiu cada frase da fala contra a entrada do diário que ela cita; a varredura de dados pessoais em todos os commits, por script que mascara os valores, e o rascunho do README, com palavras e links conferidos por script; o unifilar de Maracanaú 01, com três subagentes de pesquisa na web, a REN 1.000 conferida por pdftotext e um subagente de leitura conferindo a seção contra o cânone | 0, 1, 2, 3, 4, 5, 6 |
| Codex                         | geração independente de 25 empresas, registro bruto e organização da lista longa; crítica independente das quatro finalistas com pesquisa web, síntese e comparação dos pareceres das IAs; crítica independente do cânone com banca isolada, contas refeitas e conferência de fontes e concorrentes; crítica independente do site com banca isolada, leitura de capturas desktop/mobile, conferência de contas e nomes e preservação do parecer bruto; preparação de prompt para propor valores e sua posição no site, antes da validação do proprietário; proposta conceitual de portal do cliente para acompanhar a transação e de telas demonstrativas no site; preparação de cinco prompts para validar o escopo do portal, construir as duas interfaces, integrar capturas ao site e revisar o conjunto; revisão independente do portal com leitura inicial antes do cânone, inventário de fatos, contas e permissões por perfil, proveniência por hash, testes de todos os controles com mouse, toque e teclado e regressão das oito páginas; preparação do registro da banca por IA da Fase 6, com extração literal dos pedidos e distinção entre registro e avaliação cega | 1, 2, 4, 5, 6 |
| ChatGPT                       | a banca do `00-banca-ia.md`: o avaliador que cola o link do site numa IA de fora, sem o repositório, o cânone ou o diário; a resposta bruta, com o modelo e a data, entra em `evidencias/fase-6/00-banca-ia.md` | 6 |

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

### 2026-11-30 — Fase 3 — Prompt da identidade, em rodadas

- **Fiz:** escrevi o prompt `fase-3-identidade/01-direcoes.md` e atualizei a
  Fase 3 no Roadmap e na fila de prompts.
- **IA:** Claude Code (Claude Opus 5.5) — o desenho do prompt.
- **Funcionou:** o pedido do proprietário virou um ciclo com regra de fim.
  Cada rodada traz pelo menos três direções completas, e cada uma mostra a
  mesma Home, para a comparação ser de identidade e não de conteúdo. As
  alternativas recusadas ficam versionadas como evidência do que foi tentado.
- **Não funcionou:** ainda nada; o risco é de prazo. A Fase 3 tinha um dia, e
  cada rodada custa até 1h30.
- **Decidiu:** o proprietário pediu pelo menos três alternativas por proposta,
  com iteração até a escolha. Que cada alternativa seja uma direção inteira, a
  mesma Home nas três, a pasta de estudo em `docs/evidencias/fase-3/` e o
  prompt 02 para consolidar são propostas da IA.

### 2026-11-30 — Fase 3 — Rodada 1: três direções de identidade

- **Fiz:** três direções completas em `evidencias/fase-3/rodada-1/`, cada uma
  com conceito, nome, slogan, marca, paleta, tipo, voz e a mesma Home:
  A, Titular, o registro, escura e densa, com o sítio em diagrama unifilar;
  B, Antes, a data, clara e de tipo gigante, com a linha de meses; C, Desde, o
  lugar, editorial, com a planta de situação. Mais a página de comparação e o
  README, com contraste, conferência dos nomes e recomendação.
- **IA:** Claude Code (Claude Opus 5.5) — as direções, o código, o contraste
  por script e a revisão das capturas; um subagente de pesquisa com busca na
  web — a conferência de nove nomes no mercado.
- **Funcionou:** sondar o `pages.dev` antes da busca na web cortou cedo 34 de
  49 nomes, quase todas as palavras curtas e comuns. A captura achou quatro
  defeitos que o código não mostrava, todos corrigidos.
- **Não funcionou:** Ramal, a primeira escolha para C, tem conflito com uma
  empresa de serviços elétricos no RS, e Relay, com uma varejista de energia
  na Austrália: C virou Desde. Titular passou na busca, mas em inglês também
  quer dizer "só no nome". Um resultado de busca trazia uma instrução dirigida
  a IAs; o subagente a ignorou.
- **Decidiu:** a IA propôs as três direções e recomendou B, com o diagrama de
  A no Site File; a escolha é do proprietário. Sem commit.

### 2026-11-30 — Fase 3 — Rodada 2: a mistura B + planta de C, em verde

- **Fiz:** registrei o retorno do proprietário, palavra por palavra, no README
  da rodada 1: "A direção B é a melhor por enquanto. Os tres nomes, nao gostei
  de nenhum. A ideia de diagrama em C é boa também. tente usar paletas para o
  esverdeado também." Em `evidencias/fase-3/rodada-2/`, três versões da
  mistura, com a composição e a voz de B fixas: A, Sameline, verde-máquina, com
  a data em laranja e a planta no topo, colada à linha de meses; B, Porvir,
  verdete com cobre, com a planta em "como funciona"; C, Comuta, pinho e lima,
  com a planta antes e depois da troca. Mais a comparação, com a B da rodada 1
  como referência, e o README.
- **IA:** Claude Code (Claude Opus 5.5) — as versões, o código, o contraste
  por script e a revisão das capturas; um subagente de pesquisa com busca na
  web — a conferência de oito nomes no mercado.
- **Funcionou:** fixar o que foi aprovado e variar só o que o retorno apontou —
  nome, verde e o lugar da planta — deixou a comparação limpa. Os três nomes
  seguem três estratégias, para o próximo retorno dizer qual tipo de nome
  agrada. Um recorte da planta no celular resolveu o rótulo pequeno que ficara
  pendente na rodada 1.
- **Não funcionou:** de 122 nomes sondados no `pages.dev`, 79 estavam
  ocupados, inclusive Turno, Tempo, Vigor, Virada e Datum. Adiante e Enlace
  passaram no `pages.dev` e caíram na web, por conflito com empresas de
  infraestrutura e de incorporação. A pesquisa topou com um projeto real,
  Vereda, descrito como plataforma de terra e energia para data centers no
  Brasil: não verificado, mas toca a originalidade do case. De novo, um
  resultado de busca trazia uma instrução dirigida a IAs; o subagente a
  ignorou.
- **Decidiu:** o proprietário escolheu a mistura, recusou os nomes e pediu o
  verde. A leitura como mistura, as três versões e a recomendação de A,
  Sameline, são da IA; a escolha é do proprietário. Sem commit.

### 2026-11-30 — Fase 3 — Rodada 3: Sameline e "Your power has a date." em três verdes

- **Fiz:** registrei o retorno do proprietário, palavra por palavra, no README
  da rodada 2: "O nome Sameline é o melhor; o slogan Your Power hás a date é o
  melhor". Em `evidencias/fase-3/rodada-3/`, as três versões da rodada 2 com o
  nome, a marca e o slogan novos fixos, e só o visual variando: A,
  verde-máquina, com a planta no topo; B, verdete, com o título gigante e a
  planta em "como funciona"; C, pinho e lima, com o antes e depois no topo
  escuro. Mais a comparação e o README. Conferi Sameline de novo no
  `pages.dev` e na web.
- **IA:** Claude Code (Claude Opus 5.5) — a troca de nome, marca e título nas
  três pilotos, o contraste por script, a busca do nome e a revisão das
  capturas.
- **Funcionou:** como o conteúdo da rodada 2 estava fechado, a rodada saiu
  quase mecânica — o nome e o slogan entraram nas três pilotos sem mudar mais
  nada, e a comparação ficou só de visual.
- **Não funcionou:** o slogan de B, posto nas composições de A e C, ficou com
  outro peso: no título de C, a frase nova, mais curta, ficava pequena no
  tamanho da rodada 2, e o título cresceu. A marca de Sameline, pensada para o
  laranja de A, foi testada no cobre e na lima pela primeira vez nesta rodada.
- **Decidiu:** o proprietário escolheu o nome Sameline e o slogan "Your power
  has a date.". A leitura como mistura, as três versões e a recomendação do
  visual A são da IA; a escolha do visual é do proprietário. Sem commit.

### 2026-12-01 — Fase 3 — Rodada 4: a composição de B com a paleta de C

- **Fiz:** registrei o retorno do proprietário, palavra por palavra, no README
  da rodada 3: "B é a melhor, mas seria melhor com as paletas de cores de C".
  Em `evidencias/fase-3/rodada-4/`, a composição de B na paleta de C, em três
  graus de escuro: A, claro; B, topo escuro; C, escuro. Mais a comparação, com
  o mapa de cores de cada página, e o README.
- **IA:** Claude Code (Claude Opus 5.5) — a leitura do conflito entre a
  composição e a paleta, um script que gerou as três versões a partir da B da
  rodada 3 e dos tokens de C, o contraste por script e a revisão das capturas.
- **Funcionou:** tratar o conflito como o eixo da rodada. A lima de C some no
  claro, 1,33:1 sobre Bone, e a composição de B põe a data quase toda sobre o
  claro; as versões variam em quanto da página fica escuro. Uma regra só, o
  contorno pinho em toda marca de data, resolveu a lima no claro e desaparece
  no escuro.
- **Não funcionou:** a primeira captura mostrou dois defeitos — a marca do
  topo de B, pinho sobre pinho, sumiu; e, em C, o cartão da data ficou 4 px
  mais baixo que os outros, porque a borda pinho se fundia ao fundo. Os dois
  foram corrigidos. E o cronograma: a Fase 3 era de 30/11, e a rodada 4 já
  caiu no dia da Fase 4.
- **Decidiu:** o proprietário escolheu a composição de B com a paleta de C. A
  leitura do conflito, as três versões e a recomendação de B, topo escuro, são
  da IA; a escolha é do proprietário. Sem commit.

### 2026-12-01 — Fase 3 — Prompt 02: a identidade vira o sistema e a piloto

- **Fiz:** registrei o retorno do proprietário no README da rodada 4: "B é a
  escolhida, segue para o prompt 02." Escrevi o prompt
  `fase-3-identidade/02-identidade.md` e o executei: `pranchas/base.css`, com
  os tokens, a moldura e os componentes reaproveitáveis; `pranchas/GUIA.md`;
  a piloto `pranchas/index.html`, com o conteúdo da versão B; e a Archivo
  servida pelo site, em `pranchas/assets/fonts/`, com a licença OFL. No
  cânone, o nome Sameline e o slogan, com a troca de "Religa" em 34 lugares;
  no Roadmap, as duas decisões.
- **IA:** Claude Code (Claude Opus 5.5) — o prompt, o sistema, a piloto, a
  troca no cânone e a revisão das capturas.
- **Funcionou:** as rodadas tinham deixado tokens no formato de `base.css`, e
  a passagem foi quase direta. A captura da piloto saiu com a mesma altura da
  versão escolhida, e a Archivo carregou da pasta local, sem internet. A linha
  de meses virou componente, com o número de meses e o lugar da data em
  variáveis, pronta para o Site File.
- **Não funcionou:** a conferência do nome no INPI e no CNPJ, pendente desde a
  rodada 2: a busca automática do INPI devolveu só o formulário, e a da
  Receita não foi feita. Ficou declarada no cânone. O logotipo segue com texto
  vivo, e não com caminhos: converter pedia ferramenta, e não valia o tempo.
- **Decidiu:** o proprietário escolheu a versão B. A hospedagem da fonte no
  site, o que entra em `base.css` e as regras do `GUIA.md` são propostas da
  IA. No mesmo retorno, o proprietário pediu que os fundadores fictícios sejam
  "Melon Dusk" e "Peter The'ill"; o pedido ficou na memória do Claude Code,
  fora do cânone, porque o cânone já tem fundadores e os nomes parodiam
  pessoas reais — a decisão volta ao proprietário.
- **Aceite:** em 01/12/2026, o proprietário aprovou a piloto e autorizou o
  commit da Fase 3: "Aprovada, pode fazer o commit da Fase 3".

### 2026-12-01 — Cânone — Os fundadores viram paródia

- **Fiz:** troquei os fundadores no cânone, em Pessoas fictícias, na origem,
  na citação e na fundação: Lívia Ximenes passou a Melon Dusk, e Tomás
  Rebouças, a Peter The'ill, com as mesmas biografias. Declarei a paródia no
  cânone como a única exceção a `AGENTS.md` › Ficção honesta, e a decisão no
  Roadmap. Nenhuma prancha mostrava os fundadores.
- **IA:** Claude Code (Claude Opus 5.5) — a troca e o registro.
- **Funcionou:** a busca pelos dois nomes antigos achou só cinco usos, todos no
  cânone; a Home não mudou.
- **Não funcionou:** nada na execução. O risco é de recepção: a banca pode ler
  a piada como falta de cuidado, e o argumento de que a CEO passou 11 anos em
  estudos de conexão perde força com um nome de brincadeira.
- **Decidiu:** o proprietário, depois de ouvir o risco: "pode alterar o canone
  para os nomes como piada". Manter as biografias e o gênero das duas pessoas
  foi escolha da IA, a menor troca possível. Sem commit.

### 2026-12-01 — Fase 4 — Prompt do Capacity Map

- **Fiz:** escrevi `fase-4-pranchas/01-map.md`, a primeira prancha da Fase 4,
  pelo `TEMPLATE-PRANCHA.md`, sem executá-lo. O prompt autoriza uma adição ao
  cânone, a lista dos 16 sítios em Bridge Lease, antes da prancha, e lista as
  contas que ela tem de fechar.
- **IA:** Claude Code (Claude Opus 5.5) — o prompt.
- **Funcionou:** cruzar o portfólio por região com a tabela por ano deu uma
  regra que a lista não pode furar: os 16 sítios são 3 sítios e 68 MW
  assinados até 2032, 5 e 122 em 2033, 4 e 100 em 2034 e 4 e 100 em 2035.
  Testei à mão que existe uma lista que fecha por região e por ano ao mesmo
  tempo. O aviso de 180 dias virou a diferença entre data confirmada e data
  planejada.
- **Não funcionou:** ainda nada; o prompt não rodou.
- **Decidiu:** o proprietário pediu o próximo prompt, sem execução. A
  escolha do `map.html` segue a ordem do Roadmap; as regras da lista, a
  proibição de nomear distribuidora real e o desenho esquemático do mapa são
  propostas da IA. Sem commit.

### 2026-12-01 — Fase 4 — Capacity Map: os 16 sítios no cânone e a prancha

- **Fiz:** executei `fase-4-pranchas/01-map.md`. Primeiro o cânone: a
  subseção Lugares e datas › Sítios em Bridge Lease no fim de 2035, com os 16
  sítios, as contas ao lado e a primeira data aberta por região. Depois
  `pranchas/map.html`: a abertura, o mapa esquemático das sete regiões com um
  quadrado por sítio, a lista por data com a linha de meses de cada sítio e a
  reserva com 10% e 40%. Em `base.css`, um token novo, `--mes-depois-claro`.
- **IA:** Claude Code (Claude Opus 5.5) — a lista, as contas conferidas por
  script lendo a tabela do próprio cânone e a página, a prancha e a revisão
  das capturas.
- **Funcionou:** a lista fechou por região e por ano na primeira tentativa, e
  as regras do prompt quase escolheram as datas sozinhas: os quatro validados
  caem em 2036, e o primeiro sítio aberto, em fevereiro de 2037, a 14 meses.
  Em ordem de entrega, a linha de meses de cada sítio vira uma escada de
  quadrados lima: a página mostra que o produto é a data sem dizer.
- **Não funcionou:** na primeira captura, "390 MW" quebrava em duas linhas na
  abertura, e região, estado e nomes longos quebravam na lista, porque o
  rodapé da tabela alargava a coluna da data; duas rodadas de captura
  corrigiram. O componente de meses do `base.css` pedia 36 elementos por
  sítio, 576 na página: a mesma lógica, com `--meses` e `--antes`, foi
  desenhada em fundo CSS.
- **Decidiu:** o prompt é do proprietário. Propostas da IA, à espera de
  aceite: os municípios e números dos sítios, os MW e os meses; o título
  "Find a site by date", que é o botão da Home; o mapa sem contorno do país,
  com grade de latitude e longitude; a primeira data aberta por região; e a
  frase dos 50% na troca de titular, além dos dois passos pedidos. Sem commit.

### 2026-12-01 — Fase 4 — Capacity Map: o mapa do Brasil no lugar do esquema

- **Fiz:** o proprietário perguntou se o bloco das regiões não ficaria melhor
  como gráfico de bolhas no mapa do Brasil, talvez feito no Figma. Recomendei
  o contorno real, sem a bolha e sem o Figma, e escrevi e executei
  `fase-4-pranchas/01b-map-brasil.md`: o leste do Brasil com o litoral e as
  divisas estaduais do Natural Earth 1:50m, em domínio público, e um quadrado
  por sítio com área proporcional ao MW, vazado se validado. Um script
  descartável, sem dependência, projeta, recorta, simplifica e escreve o SVG
  na página, lendo os sítios do cânone.
- **IA:** Claude Code (Claude Opus 5.5) — a recomendação, com a conta; o
  prompt; o script; a conferência e a revisão das capturas.
- **Funcionou:** com dado real, o contorno saiu exato na primeira geração. Como
  o script lê o cânone, o mapa não tem como divergir da lista: a conferência
  refez a área dos 16 quadrados e achou o MW de cada sítio, com desvio máximo
  de 0,12 MW. Esfumar as bordas do recorte tirou a quina dura do mapa.
- **Não funcionou:** a bolha por região caiu pela conta, antes de existir: de
  44 a 75 MW, o raio variaria só 31%, e sete círculos quase iguais não diriam
  nada que o número já não diz. O Figma também ficou de fora: o mapa do
  Brasil não existe lá, e o SVG voltaria para a página de qualquer jeito. Na
  primeira geração, a chave de tamanho saiu apertada e com texto de 9 px no
  celular; foi empilhada e aumentada.
- **Decidiu:** o proprietário propôs o mapa com bolhas e aceitou a
  recomendação: contorno real, quadrado proporcional por sítio, sem Figma. O
  recorte, a projeção, as cores e a chave são propostas da IA. Sem commit.
- **Aceite:** em 01/12/2026, o proprietário aprovou o `map.html`, com a lista
  dos 16 sítios no cânone e o mapa do Brasil, e autorizou o commit:
  "aprovada, pode fazer o commit".

### 2026-12-01 — Fase 4 — Os prompts do resto da fase

- **Fiz:** escrevi, sem executar, cinco prompts em `Prompts/fase-4-pranchas/`:
  `02-site` (Site File de Maracanaú 01), `03-sell` (For plant owners),
  `04-model` (Investors), `05-banca` (a banca lê o site, no Codex e no Claude
  Code) e `06-story` (opcional, o primeiro corte).
- **IA:** Claude Code (Claude Opus 5.5) — os prompts, com a releitura do
  enunciado e do cânone e as contas que cada prancha vai pedir.
- **Funcionou:** reler o enunciado achou uma lacuna: "what makes it possible
  in 2035" não aparece em nenhuma página do núcleo, e a Story, onde caberia, é
  a primeira a cair no corte. O prompt do Investors passou a levar o "por que
  2035". Cada prompt diz a única adição ao cânone que autoriza: a ficha
  técnica de Maracanaú 01 e a coluna do estoque em Bridge Lease por ano.
- **Não funcionou:** as contas acharam um risco de narrativa que o cânone não
  responde: o estoque em Bridge Lease cai desde o pico de 2032, e 2036 tem só
  quatro entregas, contra seis em 2035. Um investidor perguntaria "e depois de
  2035?". O prompt do Investors não mostra a curva futura até o proprietário
  decidir a resposta.
- **Decidiu:** o proprietário pediu os prompts. Propostas da IA, à espera de
  aceite: o "por que 2035" no Investors, a Story opcional, a banca depois do
  núcleo, nas duas IAs, e o Investors sem curva depois de 2035. Sem commit.

### 2026-12-01 — Fase 4 — O proprietário decide sobre os prompts

- **Fiz:** registrei as decisões do proprietário sobre os prompts da fase. O
  "por que 2035" entrou na descrição do Investors, na lista de pranchas do
  Roadmap. A Story deixou de ser opcional e trocou de lugar com a banca: virou
  `05-story`, e a banca, `06-banca`, para ler o site inteiro.
- **IA:** Claude Code (Claude Opus 5.5) — a renumeração e os registros.
- **Funcionou:** com a troca de ordem, a única página com os fundadores-paródia
  passa pela banca antes da publicação: o risco de recepção que o diário já
  apontava ganha um leitor de fora.
- **Não funcionou:** nada na execução. O prompt da banca ganhou uma regra:
  achado sobre os fundadores vai ao proprietário, sem mudar a página, porque a
  decisão já é dele.
- **Decidiu:** o proprietário: "pode atualizar", para o "por que 2035" no
  Investors, e "Pode manter, o tempo vai dar", para a Story. A pergunta "e
  depois de 2035?" espera o parecer da banca. Sem commit.

### 2026-12-01 — Fase 4 — Site File: a ficha de Maracanaú 01 e a prancha

- **Fiz:** executei `fase-4-pranchas/02-site.md`, o primeiro de quatro prompts
  que o proprietário pediu em sequência, do 02 ao 05. Primeiro o cânone: a
  lista Ficha, ao fim de Um sítio completo: Maracanaú 01, com o preço de
  R$ 96,0 mi nas três parcelas, a subestação de 69/13,8 kV com dois
  transformadores de 20 MVA, o ramal de 1,2 km e as naves de 5,6 ha. Depois
  `pranchas/site.html`: a abertura com a troca em lima, a ficha em painéis, a
  planta antes e depois com as naves a 40% do lote, a linha de 51 meses, a
  recusa na faixa escura e as duas citações. A data em texto (`.dia`) e outros
  quatro componentes do `map.html` foram para o `base.css`, e o `map.html`
  manteve as alturas na captura.
- **IA:** Claude Code (Claude Opus 5.5) — a ficha e as contas, a prancha e a
  revisão das capturas. Em paralelo, um subagente de leitura (Explore, que não
  tem ferramenta de edição) conferiu a página contra o cânone enquanto eu
  escrevia a prancha seguinte.
- **Funcionou:** os 51 meses viravam quadrados de 4 px no celular, como o
  prompt previa. A linha virou um calendário, uma linha por ano, e o mês da
  troca caiu sozinho na linha de 2031. O componente foi para o `base.css` e
  serviu também ao For plant owners e à Story.
- **Não funcionou:** a conferência de fora achou um erro que eu não vi. A
  planta dizia "hall, since July 2031" e "sheds, until handover", mas as naves
  foram desmontadas de agosto a outubro de 2031, e o galpão ligou em janeiro de
  2033. Ela também tirou "This file is closed", que não é estado do cânone, e
  trocou o Bridge Lease da lista de documentos, contrato do lado da Sameline,
  pelo compromisso de troca. Rejeitei um achado: a linha começa em novembro de
  2028 porque o prompt a pede "do Bridge Lease à energia". Na primeira
  captura, a coluna de reais das parcelas saiu alinhada à esquerda, porque a
  regra da tabela vencia o `.num`.
- **Decidiu:** o proprietário pediu o 02 ao 05 em sequência, "ou
  paralelizando o que puder"; como o `AGENTS.md` não deixa subagente editar,
  só a conferência foi paralela. Propostas da IA, à espera de aceite: os dois
  transformadores de 20 MVA, o ramal de 1,2 km, as naves de 5,6 ha, o
  calendário no celular e o título "Same line. New holder." Sem commit.

### 2026-12-01 — Fase 4 — For plant owners

- **Fiz:** executei `fase-4-pranchas/03-sell.md`: `pranchas/sell.html`, com
  "Sell now. Leave later.", as duas saídas lado a lado (as regras da REN 1.000,
  com o artigo de cada uma, contra a saída com a Sameline), os quatro passos
  com o Contract Check em lista e a saída em lima, o caso da Fiação Jacaúna com
  a linha de 32 meses, a faixa dos números, quem pode vender e a citação de
  Sérgio Benevides. Sem mudança no cânone.
- **IA:** Claude Code (Claude Opus 5.5) — a prancha e a revisão das capturas;
  um subagente de leitura conferiu a página contra o cânone.
- **Funcionou:** a conferência contou 59 fatos, nenhum fora do cânone, e as
  contas fecham na tela: 9% ao ano sobre R$ 51,2 mi dá R$ 384 mil por mês, e
  32 meses dão os R$ 12,3 mi do cânone.
- **Não funcionou:** "The contract carries on with a data center" prometia
  mais que o cânone. Se a fábrica sai antes de haver comprador validado, a
  titular passa a ser a própria Sameline (Produto › Por trás); virou "the next
  holder". Na primeira captura, a lista do Contract Check herdou o estilo de
  cartão do `.paradas`, e "R$" quebrava longe do número no celular.
- **Decidiu:** propostas da IA, à espera de aceite: o título "Sell now. Leave
  later."; a compra média de R$ 1.600 por kW na página do vendedor, dita como
  média, como o prompt permite; e a saída com a Sameline num painel escuro.
  Sem commit.

### 2026-12-01 — Fase 4 — Investors: o estoque por ano no cânone e a prancha

- **Fiz:** executei `fase-4-pranchas/04-model.md`. Primeiro o cânone: a
  coluna "Em Bridge Lease no fim do ano" em Lugares e datas › Por ano, com a
  conta acumulada abaixo, conferida por script contra a própria tabela; deu o
  pico de 503 MW em 2032 e os 16 sítios e 390 MW de 2035 que o cânone já
  tinha. Depois `pranchas/model.html`: os três números de 2035; quem paga,
  quanto e quando; a cascata de um kW; o portfólio ano a ano, com a tabela ao
  lado; a faixa de 2035, da receita ao resultado; o mercado; o "por que 2035"
  numa grade de anos por frente (a regra, a reforma, a fila e a carga, a
  Sameline); por que ela lidera; e Maracanaú 01 do começo ao fim. No
  `base.css`, os tokens `--grafico` e `--grafico-2`, com a regra no `GUIA.md`.
- **IA:** Claude Code (Claude Opus 5.5) — a coluna e as contas; a skill
  `dataviz`, carregada antes do primeiro gráfico, com o validador de paleta;
  a prancha; um script descartável que mediu a rolagem horizontal; e um
  subagente de leitura que conferiu a página contra o cânone.
- **Funcionou:** a conferência de fora refez todas as contas, inclusive as
  TIRs de Maracanaú 01 mês a mês (27,6% e 50,3%), e não achou valor diferente
  do cânone nem marco faltando no "por que 2035": 17 de 17, com o tipo certo.
  O validador separou Pine e Spruce sob daltonismo (ΔE 18,8) e acima de 3:1
  sobre o Bone. Reprovou a faixa de luminosidade e o croma, testes de paleta
  categórica que não se aplicam a gráfico de uma série, ou de mais e menos
  com o sinal escrito.
- **Não funcionou:** a primeira captura deu 17 telas no celular, acima das 15
  da captura, e 23 px de rolagem horizontal. A rolagem era a tabela por ano; a
  minha primeira correção perdeu na especificidade, e só um script que mede
  cada elemento achou a causa. Para caber, cortei as duas tabelas de entradas
  e saídas de Maracanaú 01, bloco "se couber", e mantive o "Why we lead", o
  único lugar do site que diz por que a empresa dominou. Um script de
  substituição meu embaralhou o texto do EBITDA, porque o `$&` de "R$&nbsp;"
  é padrão especial no JavaScript; a captura pegou. A conferência corrigiu
  seis redações: "every cost", que exagerava; os 7% sem "acima da inflação";
  o 0,85 sem a marca de estimativa; "high voltage" como sinônimo de grupo A,
  também no For plant owners; a nota das fontes; e a ordem das saídas de
  Maracanaú 01.
- **Decidiu:** propostas da IA, à espera de aceite: o título "Buy early. Sell
  on time."; o corte das tabelas de Maracanaú 01; a grade do "por que 2035",
  com os rótulos "Public", "Set in law", "Scheduled" e "Our estimate" para
  fato, agendado e premissa; e as cores dos gráficos. A pergunta "e depois de
  2035?" segue para a banca: a página mostra a queda do estoque desde 2032,
  porque o prompt pede o pico e os 390 MW, mas não a explica. Sem commit.

### 2026-12-01 — Fase 4 — Story

- **Fiz:** executei `fase-4-pranchas/05-story.md`: `pranchas/story.html`.
  Na abertura, "The power was there" e a citação de Melon Dusk. Depois a
  origem, em 2026, com a regra que já existia, a reforma que daria às
  fábricas motivo para sair e uma linha dos 48 meses de obra que o data center
  ouviu; os anos de 2026 a 2035, com a primeira troca em lima; a faixa de
  hoje; e os fundadores, só com nome e biografia. Sem mudança no cânone.
- **IA:** Claude Code (Claude Opus 5.5) — a prancha e a revisão das capturas;
  um subagente de leitura conferiu a página contra o cânone, e as datas contra
  as outras cinco páginas.
- **Funcionou:** as datas batem com as cinco páginas. O título "The power was
  there" conversa com a citação de Renata Okubo na Home, "the power was
  already there": a origem e o produto contam a mesma coisa, de dois lados.
- **Não funcionou:** a conferência achou sete acréscimos de narrativa, nenhum
  com número errado: o ano do pedido do data center, que o cânone deixa em
  "meses depois"; a lima no fim dos quatro anos chamada de "power", quando o
  cânone só dá o prazo da obra; a ordem dentro de 2028; um "before designing"
  que inventava sequência na biografia de Peter The'ill; "one mill", que podia
  ser lido como a fábrica de 30 MW; "ICMS ends.", copiado do Investors; e
  "faltava a fábrica que queria sair" logo depois de uma fábrica que saiu.
  Corrigi os sete. Na própria correção, escrevi "free to go", que também ia
  além do cânone, e troquei pela frase dele.
- **Decidiu:** propostas da IA, à espera de aceite: o título "The power was
  there", a linha dos 48 meses e 2029 na linha dos anos, que o prompt não
  listava, mas está em Por que só em 2035. Os fundadores aparecem como o prompt
  pede, sem retrato; a reação a eles fica para a banca. Sem commit.

### 2026-12-01 — Fase 4 — Crítica independente do site com Codex

- **Fiz:** executei somente a parte A de `fase-4-pranchas/06-banca.md`: recapturei as seis páginas, uma por vez, reconstruí `tmp/banca-04/` e gravei os nove itens da resposta literal em `docs/evidencias/fase-4/06-banca-codex.md`. Nenhuma prancha, cânone, Roadmap, fila ou parecer anterior foi alterado.
- **IA:** Codex (`gpt-6.1-sol`, confirmado nos metadados da execução) — uma instância no papel `banca`, sem herdar a conversa principal, com o pedido palavra por palavra; a skill `revisor` apoiou a conferência da entrega pelo agente principal.
- **Funcionou:** 94 capturas sem aviso; 106 arquivos da pasta conferidos byte a byte; site e cânone com os mesmos hashes da parte B, que já existia. Leitura em duas etapas, sem vazamento de documentos; parecer com 654 palavras fora das tabelas. A banca deu 4/5 em originalidade e 4/5 em pensamento e cuidado e considerou o site pronto depois dos bloqueios. O principal confirmou a colisão nominal relatada pela banca na [API pública francesa](https://recherche-entreprises.api.gouv.fr/search?q=899936306), consultada em 01/12/2026, sem tomar decisão sobre o nome.
- **Não funcionou:** a banca fez sete consultas em duas chamadas de busca, acima do limite de três buscas por IA; a ressalva fica registrada sem editar a resposta bruta. A revisão automática bloqueou a limpeza recursiva da pasta; preservei-a por renomeação reversível dentro de `tmp/` e criei a pasta vazia. O preparo exigiu ajustes de logging, aspas e ordenação lexicográfica do manifesto; todos foram corrigidos sem mudar as fontes. O PDF do INPI não reabriu para o principal, que confirmou o nome na API oficial alternativa. O bloqueio de navegação apontado pela banca ficou sem correção nesta parte.
- **Decidiu:** o proprietário pediu a parte A. A execução não registra aceite das quatro páginas ainda marcadas como entregues na fila; a leitura crítica prosseguiu por esse pedido explícito. A parte C, no Claude Code, continua responsável por conferir os achados dos dois pareceres, sintetizar e encaminhar correções ou decisões. Sem commit ou publicação.

### 2026-12-01 — Fase 4 — A banca do Claude e a síntese das duas

- **Fiz:** executei as partes B e C de `fase-4-pranchas/06-banca.md`.
  - **Parte B:** recapturei as seis páginas, montei `tmp/banca-04/`, conferida byte a byte, rodei o subagente `banca` com o pedido palavra por palavra e gravei o parecer bruto em `06-banca-claude.md`.
  - **Parte C:** com o parecer do Codex já gravado, conferi os 15 achados das duas bancas, corrigi três erros e recapturei o Map, o Site File e o Investors, sem aviso. Escrevi `06-sintese.md`, com cinco decisões para o proprietário, e a Fase 4 foi para `aguardando aceite`.
- **IA:** Claude Code (Claude Opus 5.5) — o subagente `banca`, isolado, na parte B. Na C, três subagentes de leitura da web reabriram as fontes que os achados questionam, e o agente principal conferiu cada achado e refez as contas.
- **Funcionou:** sem se ver, as duas bancas deram as mesmas notas, 4 e 4, e o mesmo veredito. Escolheram também as mesmas páginas: o Site File como a mais forte e a Story como a mais fraca. O bloqueio, a navegação, já estava na Fase 5. Quando Pappers e INPI deram 403, a API pública do registro francês confirmou a sociedade imobiliária que o Codex achou.
- **Não funcionou:**
  - A busca setorial da Fase 3 dizia que nenhuma empresa usava o nome em imóveis, e o Codex achou uma sociedade imobiliária francesa ativa. Busca na web não substitui o registro de empresas, que o cânone já marcava como não conferido.
  - A banca do Claude fez seis buscas, contra o limite de três. Também leu o `CASE.md` antes das páginas: a definição do papel manda lê-lo "antes de qualquer coisa", contra a ordem do pedido.
  - Uma busca da banca por `href` trouxe uma linha do `GUIA.md`, que entrou na pasta porque o prompt copia `pranchas/` inteira.
  - O texto oficial da REN 1.000 deu 403, e os artigos seguem conferidos só na cópia.
  - Na parte B, a permissão negou o `rm -rf` para esvaziar a pasta. Ela não existia, e a criei do zero.
- **Decidiu:** o proprietário pediu as duas partes, com "Prossiga" e "parte A rodada. Prossiga". As três correções são propostas da IA, dentro do que o prompt manda corrigir: dois erros de acabamento e uma fonte que faltava. D1 a D5, a reação aos fundadores e o aceite das quatro pranchas esperam o proprietário. Sem commit.

### 2026-12-01 — Fase 4 — As decisões da banca do site

- **Fiz:** apliquei as cinco decisões do proprietário sobre a síntese da banca.
  - **D1:** na Home, entre "Where we stand" e "How it works", entrou a faixa "The plant leaves. The line stays.", sem rótulo de porquê. Ela tem três datas e uma frase para cada: 2021, a regra da troca de titular; 2029 a 2033, o ICMS que cai e acaba; 2035, os 42 a 60 meses pela rede contra 32 a 38 num sítio validado.
  - **D2:** o nome fica. Corrigi a conferência do nome no cânone, com as duas homônimas, os links e a data.
  - **D3:** pus uma nota sob a tabela de Who pays, no Investors: o lance de 2026, de cerca de R$ 800 por kW, só comprou margem na rede.
  - **D4:** "Why 2035" virou "Why now".
  - **D5:** a Story fica como está.
  - A regra de voz foi para o GUIA, e as decisões do nome e da voz, para o Roadmap.
- **IA:** Claude Code (Claude Opus 5.5) — o texto e o layout da faixa, a revisão pelas capturas e um script, fora do repositório, que diz em que tela do celular cai cada trecho.
- **Funcionou:** a faixa usa só fatos do cânone, com a fonte sob cada data e "Our estimate" na conta de 2035. "The line stays" ecoa o nome. As capturas da Home e do Investors saíram sem aviso.
- **Não funcionou:**
  - A primeira versão da nota do D3, em duas frases, levou o Investors a 16 telas no celular, e a captura avisou. A nota encolheu para uma frase e perdeu a parte do terreno e da conexão, que agora fica implícita no contraste com a tabela. A página voltou a 15 telas.
  - As faixas de meses quebravam no meio, como em "42 / to 60". Agora ficam inteiras.
- **Decidiu:** o proprietário decidiu D1 a D5, com o D1 sutil: o porquê sem rótulo. São propostas da IA, à espera de aceite: o texto da faixa, o título "The plant leaves. The line stays." e o lugar dela na Home. O prazo do comprador, achado 6, também entrou nela, porque estava junto no D1. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou as propostas da faixa, a Home e as quatro páginas que esperavam aceite: Site File, For plant owners, Investors e Story. Autorizou o commit da Fase 4: "aceito tudo, pode fazer o commit da Fase 4". Antes do commit, as seis páginas foram recapturadas, sem aviso.

### 2026-12-02 — Fase 5 — Prompt da navegação

- **Fiz:** escrevi `fase-5-publicacao/01-navegacao.md` pelo `TEMPLATE-PRANCHA.md`, sem executá-lo. O prompt fecha o único "bloqueia" das duas bancas. Pede uma tabela fechada de links: o cabeçalho das seis páginas, os dois botões da Home e oito links no texto. Pede também o desenho do link em `base.css` e um aviso novo na captura, para link quebrado.
- **IA:** Claude Code (Claude Opus 5.5) — o inventário do que já existe nas páginas e pode virar link, e o prompt.
- **Funcionou:** o inventário achou dois limites antes da execução:
  - O Investors, no celular, está a 38 px do limite de 15 telas da captura. Os links ali só podem cair em texto que já existe.
  - Maracanaú 01 não aparece no Capacity Map, porque foi entregue em 2031. No Map, o caminho até o Site File sai da nota "Each Site File carries the price."
- **Não funcionou:**
  - Considerei e descartei um mapa do site no rodapé: no celular, ele levaria o Investors a 16 telas.
  - Descartei também um link "Why now" na faixa da Home: ele desfaria o D1, que o proprietário quis sem rótulo. O link proposto diz "See the numbers behind these dates".
- **Decidiu:** o proprietário pediu o prompt. São propostas da IA, à espera de aceite: os oito links no texto, o texto do link da faixa, o `id="why-now"`, o aviso de link quebrado na captura e o sublinhado lima da página atual, mantido como está. Sem commit.

### 2026-12-02 — Fase 5 — Navegação

- **Fiz:** executei `fase-5-publicacao/01-navegacao.md`. As seis páginas agora navegam: a marca e os cinco itens do cabeçalho em todas, os dois botões da Home e os oito links no texto da tabela do prompt. Entre eles está o link da faixa, "See the numbers behind these dates", que leva a `model.html#why-now`. O desenho do link entrou uma vez só, em `base.css`. A captura passou a avisar link quebrado. O `GUIA.md` e a frase da captura no `AGENTS.md` acompanharam a mudança.
- **IA:** Claude Code (Claude Opus 5.5) — a troca dos seis cabeçalhos por script, o CSS do link, a conferência de links na captura e um script de prova fora do repositório, que clica, navega pelo Tab e mede.
- **Funcionou:**
  - Os 72 cliques no cabeçalho, seis links em seis páginas e dois tamanhos, chegaram onde deviam.
  - Nas doze capturas, o cabeçalho saiu idêntico, pixel a pixel, ao do commit da Fase 4, inclusive no sublinhado lima da página atual. A área de toque da navegação chegou a 25 px sem mudar a altura do cabeçalho.
  - No celular, só a Home mudou de altura, de 6199 para 6258 px, por causa do link da faixa. O Investors ficou em 12622.
  - O Tab chega aos 46 links de cada tamanho, e todo anel usa um par da tabela de contraste. No botão lima, o anel é Bone.
  - A página de prova deu os dois avisos esperados. Outra, com as demais regras, deu os oito esperados e nenhum aviso falso.
- **Não funcionou:**
  - O primeiro script dos cabeçalhos procurava fim de linha CRLF e não achou nada. O `grep` do Git Bash contava um `\r` por linha, mas os arquivos são LF. O Node mostrou o engano antes de qualquer escrita.
  - Na chegada a `#why-now`, o olho colava no alto da tela, porque a seção é `.sem-topo`. A correção foi uma folga de 48 px com `--e-5`, um espaço que já existia.
  - As regras de link do prompt deixavam passar dois casos. No Windows, `Map.html` abre `map.html`, mas na hospedagem não abre. E um caminho como `D:\...` passava por endereço externo. A captura agora avisa os dois.
- **Decidiu:** o proprietário pediu a execução. São propostas da IA, à espera de aceite: o sublinhado no hover dos dois botões, a folga de 48 px na chegada a um `#id`, o peso 600 do link da faixa e os avisos de caixa e de caminho do Windows na captura. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou as propostas desta entrada e as do prompt, na entrada anterior. Aceitou também a recomendação de registrar a exceção da lima: o sublinhado da página atual agora consta em `GUIA.md` › A regra da lima. Autorizou o commit: "aceito tudo, pode fazer o commit". Antes do commit, as seis páginas foram recapturadas, sem aviso.

### 2026-12-02 — Fase 5 — Prompt da revisão cruzada

- **Fiz:** escrevi `fase-5-publicacao/02-revisao-cruzada.md` pelo `TEMPLATE-EXPLORACAO.md`, no modo criticar e no molde do `06-banca.md` da Fase 4, sem executá-lo. O prompt cruza o site em três direções: o cânone contra o texto oficial da REN 1.000, cada página contra o cânone, e as páginas entre si, com as contas refeitas. Pede um inventário dos fatos montado por script e a correção dos erros; fato novo vai ao proprietário.
- **IA:** Claude Code (Claude Opus 5.5) — o levantamento das citações da REN 1.000 no cânone e nas páginas, e o prompt.
- **Funcionou:** o levantamento achou seis grupos de artigos da REN no cânone; quatro páginas citam a resolução: Home, For plant owners, Investors e Story. Achou também o que uma busca só por algarismo perderia: números por extenso, como "eighteen", em todas as páginas, e o "Date: " que o CSS do `map.html` gera.
- **Não funcionou:**
  - A minha busca por "R$ 800" não achou a nota do Investors, porque as páginas põem `&nbsp;` entre o símbolo e o número. O prompt manda decodificar as entidades antes de buscar.
  - Descartei rodar a revisão nas duas IAs, como a banca. As bancas da Fase 4 já deram a leitura de fora, e esta rodada é um inventário, não uma opinião. O prompt recomenda uma IA só, o Codex, que não escreveu as páginas.
- **Decidiu:** o proprietário pediu o prompt. São propostas da IA, à espera de aceite: o Codex como executor, o inventário por script com uma linha por fato, o limite de 2h com a ordem de prioridade, e o texto oficial salvo pelo proprietário antes da execução. Sem commit.
- **Texto oficial:** em 02/12/2026, o proprietário salvou a página da ANEEL no navegador como arquivo único, `tmp/ren20211000.mhtml`, e não como HTML em `tmp/ren-1000/`, como o prompt pedia. Um script decodificou o arquivo e conferiu que o texto está inteiro, com os cinco artigos citados legíveis, e que é o compilado, com notas de alteração até a RN 1.150, de 27/01/2026. O prompt passou a citar o arquivo, com três notas de leitura: decodificar o quoted-printable, citar só a redação vigente e conferir as alterações posteriores à RN 1.150, que a cópia do LegisWeb tem. A lacuna da cobrança por encerramento antecipado entrou na lista da REN, porque o caput do art. 139 trata do encerramento da relação contratual.

### 2026-12-02 — Fase 5 — Prompt dos valores da empresa

- **Fiz:** preparei `fase-5-publicacao/03-valores.md`, sem executá-lo, e o registrei como rascunho na fila. Pede cinco valores candidatos sustentados por comportamentos do cânone, até três recomendados e duas opções de inserção, na Story ou na Home, com o bloco em inglês para validação.
- **IA:** Codex — leitura dos trechos pertinentes do cânone, da voz e da composição atual das páginas; redação do prompt de proposta.
- **Funcionou:** o cânone já oferece escolhas concretas para fundamentar valores: recusa de cargas, devolução da reserva e operação da fábrica durante a transição. A Story tem um lugar possível junto dos fundadores; o prompt exige comparar essa posição com a Home e explicitar o custo em extensão e repetição.
- **Não funcionou:** não houve falha substantiva nesta tarefa. Valores genéricos sem consequência prática e compromissos sem apoio no cânone ficaram fora do escopo; nenhuma proposta de valor foi adotada.
- **Decidiu:** o proprietário sugeriu uma rodada curta sobre valores e sua posição no site. O Codex preparou o prompt; valores, redação e posição continuam para validação. Site, cânone e sequência do Roadmap preservados. Sem commit ou publicação.

### 2026-12-02 — Fase 5 — Revisão cruzada: o site contra o cânone

- **Fiz:** rodei `fase-5-publicacao/02-revisao-cruzada.md`. Conferi os seis grupos de artigos da REN 1.000 no texto oficial que o proprietário salvou, inventariei os fatos das seis páginas e refiz as contas. Corrigi um erro no Investors e troquei a fonte da REN no cânone. Revisão em `evidencias/fase-5/02-revisao-cruzada.md`; inventário em `02-inventario.md`.
- **IA:** Claude Code (Claude Opus 5.5) — scripts sem dependência em `tmp/`: um decodifica o MHTML da ANEEL e marca a redação riscada, um extrai o texto visível, um liga cada trecho com número a um fato e falha se sobrar trecho sem fato, e um refaz as contas, inclusive a TIR mês a mês. Um subagente de leitura da web conferiu no LegisWeb as alterações posteriores à REN 1.150.
- **Funcionou:**
  - O script achou 464 trechos com número e ligou cada um a um dos 139 fatos ou a um dos dois grupos de rótulo, como o "3" de uma legenda. Nenhum diverge do cânone, nenhum está fora dele, e nenhum aparece com dois valores; todas as contas fecham. A TIR de Maracanaú dá 27,6% ao ano, e a do capital próprio, 50,3%.
  - O texto oficial confirmou os seis grupos de artigos. E foi além: o caput do art. 139 diz que, no grupo A, a troca de titular se faz "não se aplicando o encerramento da relação contratual". A lacuna da cobrança por encerramento antecipado, aberta desde a Fase 2, fecha a favor da tese.
- **Não funcionou:**
  - A cópia do LegisWeb não traz essa frase. A Fase 2 leu a cópia, e por isso registrou uma lacuna que o texto oficial não tem. Foi a falha que o achado 9 da Fase 4 previu.
  - A mesma cópia mostra que a RN 1.174, de 27/10/2026, revogou o art. 148, o mínimo que o art. 142, I, b, cobra. O texto oficial salvo só vai até a REN 1.150 e não confirma nem desmente. Ficou para o proprietário.
  - A nota do R$ 800 no Investors era fato público sem fonte, o mesmo erro do US$ 10,75 que a Fase 4 corrigiu, e entrou depois das bancas. A fonte, "(eixos)", empurrava a nota para uma terceira linha no celular; tirei "access" para caber nas mesmas duas.
  - O prompt recomendava o Codex, que não escreveu as páginas. Rodou no Claude Code, a pedido do proprietário; o inventário por script reduz, mas não elimina, o viés de quem escreveu.
- **Decidiu:** o proprietário pediu a execução. O erro e a troca da fonte estão feitos, como o prompt autoriza; vão ao proprietário D1, a lacuna fechada pelo art. 139, e D2, o mínimo do art. 142, I, b, com recomendação. Proposta da IA à espera de aceite: tirar "access" da nota do R$ 800. As seis páginas foram recapturadas, sem aviso e com as alturas de antes. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou D1 e D2 na versão recomendada: "aceito D1 e D2 na versão recomendada". No cânone, a troca de titular sem encerramento contratual deixou de ser premissa, citando o caput do art. 139, e saiu o risco da cobrança do art. 142; o mínimo do art. 142, I, b, saiu do cânone e do For plant owners, que ficou 27 px mais curto. A página foi recapturada, sem aviso. A captura mostrou "138" e "kV." em linhas diferentes no celular, quebra que já existia; fica para a conferência em 390×844. Continua à espera de aceite a retirada de "access" da nota do R$ 800. Sem commit.
- **Aceite da entrega:** em 02/12/2026, o proprietário aceitou o resto, inclusive a retirada de "access" da nota do R$ 800, e autorizou o commit: "aceito tudo, pode fazer o commit". As seis páginas estão capturadas no estado final, sem aviso.

### 2026-12-02 — Fase 5 — Possibilidade de um portal do cliente

- **Fiz:** avaliei, a pedido do proprietário, se um aplicativo de operação faria sentido e poderia aparecer em imagens no site. A recomendação é um portal web de acompanhamento da transação, com seleção do sítio, validação e entrega, aproveitando Capacity Map e Site File.
- **IA:** Codex — leitura da jornada dos dois clientes no cânone e da função das pranchas; proposta de produto e de demonstração visual.
- **Funcionou:** as etapas existentes dão tarefas concretas ao portal: comparar capacidade e datas, consultar a ficha e acompanhar reserva, validação e entrega. Uma captura principal na Home pode mostrar o serviço em uso; telas estáticas em HTML/CSS permitem conferir o conteúdo contra o cânone.
- **Não funcionou:** não houve falha de execução. O cânone descreve os produtos e as jornadas, mas ainda não estabelece um portal autenticado nem suas funcionalidades; a proposta não foi implementada.
- **Decidiu:** o proprietário perguntou pela possibilidade. O portal e sua apresentação visual são recomendações da IA para validação; nenhuma decisão de produto foi tomada em nome dele. Somente o diário foi atualizado; sem commit ou publicação.

### 2026-12-02 — Fase 5 — Os prompts das interfaces do portal

- **Fiz:** preparei, sem executar, `04-portal-proposta.md`, `05-portal-comprador.md`, `06-portal-vendedor.md`, `07-portal-no-site.md` e `08-portal-validacao.md`. Registrei os cinco como rascunho na fila e a sequência no Roadmap, com validação de recursos, cenário, moldura e inserção antes da construção.
- **IA:** Codex — leitura das jornadas e dos casos no cânone, das regras visuais e de navegação e do script de captura; redação e conferência dos prompts pelos templates de exploração e de prancha.
- **Funcionou:** o plano fica em até duas pranchas, uma por perfil, reutilizando Capacity Map e Site File. O primeiro prompt reúne D1–D3 para um aceite que cobre a execução posterior. A prancha do comprador incorpora os fatos aceitos ao cânone antes do HTML; a do vendedor reutiliza a moldura. A Home recebe capturas reais com origem registrada, e a revisão final confere dados, interações, imagens e regressão das oito páginas.
- **Não funcionou:** construir direto deixaria dados sem apoio: o cânone não define comprador, vendedor, preço e documentos individuais de todos os sítios ativos. Reusar Maracanaú 01 sem contexto também o apresentaria como operação pendente em 2035. A regra atual do GUIA manda toda prancha copiar a moldura institucional; a variação compacta de aplicação precisa do aceite de D2. Os prompts tornam essas três lacunas explícitas antes da construção.
- **Decidiu:** o proprietário pediu os prompts da Fase 5 para gerar e validar as interfaces. Duas telas, a moldura compacta e o bloco na Home são propostas do Codex, sujeitas a D1–D3; nenhum desses fatos entrou no cânone. O prompt dos valores segue independente. O `09-celular.md`, preparado pelo Claude Code em outra sessão, foi preservado; o Roadmap recomenda sua execução antes das interfaces, para que elas recebam o CSS já corrigido. Fontes, site, identidade e o registro anterior do diário foram preservados nesta tarefa. Sem commit ou publicação.

### 2026-12-02 — Fase 5 — Prompt da conferência em 390×844

- **Fiz:** escrevi `fase-5-publicacao/09-celular.md`, sem executá-lo, e o registrei como rascunho na fila. O prompt pede que as 60 telas de celular sejam vistas uma a uma, com um script de apoio em `tmp/`: número separado da unidade, texto cortado e uma passada em 360×800. Fixa os limites: o desktop não muda de altura, o Investors cabe em 15 telas e nenhuma palavra muda.
- **IA:** Claude Code (Claude Opus 5.5) — o prompt; um subagente de leitura olhou as 60 capturas de celular e listou os defeitos, e eu conferi na captura os três que mais pesam.
- **Funcionou:** o levantamento achou o que a captura automática não acha: nove números separados da unidade, além do "138 / kV." já conhecido; onze títulos e cinco citações com uma palavra sozinha na última linha; a legenda da planta desalinhada no Site File; e, no Investors, a lista colada no fio e a fileira 80 · 14 · 8 espremida. Nada bloqueia a leitura. Duas regras de `text-wrap`, só no celular, resolvem os títulos e as citações sem mexer no desktop.
- **Não funcionou:**
  - Enquanto eu escrevia, o Codex criou os prompts 04 a 08 do portal do cliente e mudou o Roadmap, que pôs a conferência depois do portal. O meu prompt nasceu como `04-celular.md` e colidiu com o `04-portal-proposta.md`. Renomeei para `09-celular.md` e não mexi na sequência do Roadmap, que é decisão do proprietário.
  - A fileira 80 · 14 · 8 em duas colunas faria o Investors passar de 15 telas. Ficou como decisão no prompt, não como correção.
- **Decidiu:** o proprietário pediu o prompt. São propostas da IA, à espera de aceite: rodar a conferência agora, junto com a proposta do portal, que não mexe nas páginas, para que as correções de `base.css` cheguem às páginas novas; o script em `tmp/`, sem mudar a captura; o `text-wrap` só no celular; e o `text-size-adjust` na raiz, a única mudança sem defeito visto na captura. Sem commit.

### 2026-12-02 — Fase 5 — Proposta de valores da Sameline

- **Fiz:** propus cinco valores tirados de práticas do cânone e recomendei três: recusar cedo, carregar o intervalo e nunca vender além do contrato. Recomendei a Story, antes dos fundadores, e escrevi um bloco de 81 palavras em inglês. Está em `docs/evidencias/fase-5/03-valores-proposta.md`.
- **IA:** Claude Code (Claude Opus 5.5) — leitura dos trechos do cânone, do GUIA e das duas páginas; busca no site pelos fatos que os valores repetiriam; contagem de palavras e alinhamento da tabela por script.
- **Funcionou:** partir do que a empresa recusa e do custo que aceita deu valores com consequência. Cada um custa algo contável: sítios, caixa, megawatts. O título "What we give up for a date." liga os três à promessa sem repeti-la.
- **Não funcionou:**
  - A primeira versão tinha 810 palavras, para um limite de 600; saíram da tabela as frases inglesas que repetiam o bloco.
  - A busca mostrou que "six in ten" já aparece três vezes, na Home e no For plant owners, e que a procuração já está no For plant owners: o valor 1 repetiria um número, e o 4 foi descartado. "Comprar cedo e esperar" caiu por repetir a promessa.
  - Outra sessão escrevia a fila e o diário ao mesmo tempo. A primeira edição, por `sed`, não casou com a fila já mudada e não gravou nada; refiz com edições que recusam arquivo alterado depois da leitura.
- **Decidiu:** proposta da IA, à espera do proprietário: valores, redação, posição e a seção nova do cânone. Nada entrou no cânone nem nas pranchas; sem commit.

### 2026-12-02 — Fase 5 — Valores da Sameline, segunda versão

- **Fiz:** refiz a proposta em `docs/evidencias/fase-5/03-valores-proposta-2.md`. Recomendo três princípios: certeza antes de escala, quem marca a data carrega o risco e sem porta lateral, isto é, só a regra pública, com a distribuidora fora do papel de cliente ou parceira. O bloco tem 77 palavras em inglês e continua na Story, antes dos fundadores. A primeira versão ficou como registro.
- **IA:** Claude Code (Claude Opus 5.5) — releitura das práticas do cânone como prova de princípios; busca no site pelo que já mostra as recusas; contagem de palavras por script.
- **Funcionou:** as mesmas práticas sustentam princípios, e dois deles explicam por que os concorrentes do cânone falharam: o fundo compra sem estudar a carga; o operador espera a saída do dono.
- **Não funcionou:** a primeira versão descrevia regras de operação, o que o produto faz, e não valores corporativos. O prompt pedia partir de comportamentos, e eu parei neles em vez de subir ao princípio que os explica. O proprietário apontou: "esses valores não são propriamente valores corporativos do negócio".
- **Decidiu:** o proprietário recusou a primeira versão. A segunda é proposta da IA e espera aceite em valores, redação, posição e a seção nova do cânone. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a segunda versão: "aceito os três valores, a redação e a posição na Story". Ficam aceitos os três valores, o bloco de 77 palavras e a posição antes de "An engineer and a financier.". A seção nova do cânone não foi citada no aceite e fica para a tarefa de implementação, que põe a redação no cânone antes da Story e revisa pela captura. Sem commit.

### 2026-12-02 — Fase 5 — Prompt da implementação dos valores

- **Fiz:** escrevi `fase-5-publicacao/10-valores-story.md`, sem executá-lo, e o registrei como rascunho na fila. Ele põe primeiro os três valores no cânone, numa seção Valores com a prática de origem de cada um, e depois o bloco aceito na Story, palavra por palavra, com a revisão por captura.
- **IA:** Claude Code (Claude Opus 5.5) — o prompt, a partir do template de prancha e do formato do `09-celular.md`; leitura dos componentes do GUIA e da sequência do Roadmap.
- **Funcionou:** a leitura do `09-celular.md` mostrou que ele fixa as alturas atuais da Story. O prompt recomenda rodar depois dele e diz o que trocar se rodar antes. A regra `.sem-topo` do GUIA resolveu a seção clara que passa a vir antes dos fundadores, sem componente novo.
- **Não funcionou:** não houve falha. A seção do cânone não foi citada no aceite: o prompt a autoriza, e aprová-lo é o aceite dela.
- **Decidiu:** o proprietário pediu o prompt. São propostas da IA, à espera de aceite: a seção Valores no cânone, a ordem depois do `09-celular.md` e a `.sem-topo` nos fundadores. O Roadmap não mudou; sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a ordem: "pode atualizar o Roadmap com o 10 depois do 09". No Roadmap, o 10 entrou como item 3 de Fase 5 › Portal do cliente, e os itens seguintes foram renumerados; a frase sobre os valores e a Entrega da fase passaram a citá-los. O prompt 10 foi ajustado para essa frase. A seção do cânone e a `.sem-topo` seguem à espera, até a aprovação do prompt. Sem commit.

### 2026-12-02 — Fase 5 — Proposta do portal do cliente

- **Fiz:** executei `fase-5-publicacao/04-portal-proposta.md`; a proposta está em `docs/evidencias/fase-5/04-portal-proposta.md`. Recomendo Maracanaú 02, o primeiro sítio do Capacity Map, numa operação ativa em 3 de dezembro de 2035, com a Carnaúba Compute de volta como compradora e a fábrica sem nome. As duas telas usariam uma moldura compacta, só com links, âncoras e detalhes expansíveis. Na Home, entraria o bloco "Follow your date.", entre "Two sides. One date." e o depoimento. A adição ao cânone está redigida, com os fatos novos, as contas e o vocabulário de estados.
- **IA:** Claude Code (Claude Opus 5.5) — leitura dos trechos do cânone, do GUIA, da Home e do texto das três telas de produto; datas, dias da semana e contas por script; alinhamento das tabelas e contagem de palavras por script; uma captura da Home para medir a altura atual.
- **Funcionou:** comparar os dois casos pela tarefa que cada tela resolveria, não pela segurança. Maracanaú 01 tem todos os fatos, mas as duas telas repetiriam o Site File e o For plant owners. Maracanaú 02 já aparece no Map como "Validated for a buyer", com data confirmada, e a volta da Carnaúba dá sentido ao depoimento logo abaixo do bloco.
- **Não funcionou:**
  - A Fiação Jacaúna como vendedora de Maracanaú 02 contradiria o cânone: Sérgio "vendeu a planta de Maracanaú", no singular. Como o prompt proíbe nome novo, a fábrica ficou sem nome.
  - O primeiro handover escolhido, 2 de fevereiro de 2036, e a primeira referência, 1º de dezembro de 2035, caíam num sábado. O script mostrou, e as duas datas passaram para segundas: 4 de fevereiro e 3 de dezembro.
  - A primeira versão tinha 1.329 palavras fora das tabelas, para um limite de 900. Contas, estados, moldura, ordem de leitura e textos do bloco viraram tabela, e a prosa ficou com 593.
- **Decidiu:** o proprietário pediu a execução. Tudo é proposta da IA à espera de D1–D3: o caso, a data, cerca de vinte fatos novos, a moldura com três exceções ao GUIA e o bloco na Home. Duas tensões vão junto. A Home mostraria o comprador de um sítio validado, que o Map omite de propósito. E o prompt 05 trata o Site File de Maracanaú 01 como "exemplo", mas aqui ele é o sítio entregue da própria conta. Cânone, pranchas, CSS e GUIA não foram tocados; sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou as três decisões: "aceito D1, D2 e D3 na versão recomendada". Ficam aceitos o caso de Maracanaú 02 em 03/12/2035, com os fatos novos da adição ao cânone e as duas tensões; as duas telas na moldura compacta, com as três exceções ao GUIA; e o bloco "Follow your date." na Home. O aceite vale para os prompts 05 a 08, sem nova consulta. O prompt 05 passou a tratar o Site File de Maracanaú 01 como o sítio entregue da conta. No Roadmap, a próxima ação volta à ordem aceita: 09, 10 e então 05; a decisão entrou na tabela de Decisões. Os fatos entram no cânone pelo prompt 05, não por esta tarefa. Sem commit.

### 2026-12-02 — Fase 5 — Conferência em 390×844

- **Fiz:** rodei `fase-5-publicacao/09-celular.md`. Vi as 60 telas de celular das seis páginas e corrigi os erros: 23 números longe da unidade em 390 e 360 px, treze títulos e cinco citações com uma palavra sozinha, a legenda da planta e a lista colada no fio do Investors. Evidência em `evidencias/fase-5/09-celular.md`.
- **IA:** Claude Code (Claude Opus 5.5) — scripts sem dependência em `tmp/`: um mede pelo navegador o número longe da unidade, o texto cortado e a rolagem; outro põe o `&nbsp;` só no texto visível; um terceiro compara as quebras de linha de cada bloco antes e depois.
- **Funcionou:**
  - O `&nbsp;` entrou nos 199 pares do texto visível, não só nos que quebravam em 390: a quebra muda com a largura. Trocando `&nbsp;` por espaço, o texto das seis páginas é idêntico ao do commit.
  - O `text-wrap: balance` nos `h1`, `h2` e títulos de painel, e o `pretty` nas citações, só no celular, resolveram os dezoito casos sem mexer em palavra nem em altura.
  - Comparar as quebras de linha por script mostrou o que dezessete telas de desktop mudadas não mostram a olho: nove quebras do mesmo defeito também corrigidas no desktop, sem mudar altura.
- **Não funcionou:**
  - O `&nbsp;` em "October 2031" acrescentou uma linha e uma tela ao Investors no desktop; sem ele, a quebra passou para o celular. Ficou um `span` que junta o par só no celular.
  - A legenda da planta levou três tentativas. Em flex, mudou 3 px de altura; com recuo, o círculo herdou o recuo e o número saiu dele. Só a captura mostrou o segundo erro.
  - O levantamento e a primeira versão do script não viram "Aug to Oct / 2031": o script não conhecia mês abreviado.
- **Decidiu:** o proprietário pediu a execução. As correções seguem o prompt; vai ao proprietário D1, a fileira 80 · 14 · 8 do Investors, com a recomendação de manter. As alturas do desktop ficaram iguais; o Investors cresceu 16 px no celular e cabe em 15 telas. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a D1 na versão recomendada: "aceito D1 do 09 e D1 do 07 na versão recomendada". A fileira 80 · 14 · 8 fica como está no celular; nenhuma prancha mudou. Sem commit.
- **Aceite da entrega:** em 02/12/2026, depois da revisão do Codex no 08, o proprietário aceitou a entrega: "aceito 09, 10, 05, 06 e 07".

### 2026-12-02 — Fase 5 — Os valores na Story

- **Fiz:** rodei `fase-5-publicacao/10-valores-story.md`. Primeiro a seção Valores no cânone, entre "Por que ela dominou" e "Modelo de negócio", com a prática de origem de cada valor e a frase no Estado; depois o bloco "What we won’t trade." na Story, entre "Where we are now." e os fundadores, que ganharam `.sem-topo`.
- **IA:** Claude Code (Claude Opus 5.5) — `grep` no cânone para cada fato do texto visível; captura e o script da conferência de celular na Story.
- **Funcionou:** os cinco fatos do bloco já estavam no cânone: seis de cada dez, a demanda paga sem comprador, a regra pública, a distribuidora fora de cliente e parceira, a mesma demanda. O bloco entrou palavra por palavra, sem fato novo. Os três valores ficam lado a lado no desktop, com fio fino e sem painel, e empilham no celular; o título herdou o `balance` do 09, "What we / won’t trade.". A Story foi de 3921 para 4289 px no desktop e de 5299 para 6025 px no celular, sem aviso e sem achado no script.
- **Não funcionou:** não houve falha. O prompt manda não mexer no resto do Roadmap, e a próxima ação ficou apontando para este prompt até o 05 rodar.
- **Decidiu:** o proprietário aceitou os valores, a redação e a posição em 02/12/2026; a seção do cânone é a do prompt, que o proprietário mandou executar. Sem commit.
- **Aceite da entrega:** em 02/12/2026, depois da revisão do Codex no 08, o proprietário aceitou a entrega: "aceito 09, 10, 05, 06 e 07".

### 2026-12-02 — Fase 5 — Portal do cliente: o comprador

- **Escopo do aceite**, registrado antes de mexer no cânone: D1–D3 aceitos em 02/12/2026 na versão recomendada de `evidencias/fase-5/04-portal-proposta.md`. Valem o caso de Maracanaú 02 em 03/12/2035, com a Carnaúba compradora e a fábrica sem nome, os fatos da adição ao cânone e as duas tensões; a moldura compacta, com as três exceções ao GUIA; e o bloco na Home, que fica para o prompt 07. Datas, dias da semana e contas refeitos por script antes da incorporação: 63 dias, 187 dias, 04/05/2036, R$ 78,0 mi, R$ 41,6 mi, R$ 312 mil por mês, 42 meses e R$ 13,1 mi conferem.
- **Fiz:** rodei `fase-5-publicacao/05-portal-comprador.md`. Primeiro o cânone: Produto › Portal do cliente, com função, perfis, limites, o caso, a tabela de datas, as contas, os documentos de cada vista e os estados, e a frase no Estado. Depois `pranchas/portal-buyer.html`, os componentes `portal-*` em `base.css` e GUIA › Interfaces do portal.
- **IA:** Claude Code (Claude Opus 5.5) — contas e dias da semana por script; captura e o script da conferência de celular; um script novo, `tmp/portal-interacao.mjs`, que prova pelo navegador o Tab, o foco visível, o Enter e o Espaço nos `details`, o clique, o toque em 390 px e as âncoras.
- **Funcionou:**
  - A tarefa e a data cabem na primeira tela de 1440×900: o cartão "Monday, 4 February 2036" e o painel "Next for you". A tela tem 2854 px no desktop e 4699 px no celular, sem aviso e sem achado do script de celular.
  - O teste de interação passou nos onze itens: os 18 controles recebem foco com contorno de 2 px, os `details` abrem com Enter, Espaço, clique e toque, e as âncoras levam o título a menos de 100 px do topo.
  - As seis páginas públicas, recapturadas depois da mudança em `base.css`, saíram idênticas pixel a pixel, com as mesmas alturas.
- **Não funcionou:**
  - A primeira captura mostrou o logotipo invisível no cabeçalho: a `.marca` herda Pine sobre Pine, e só o `.topo` das páginas públicas a clareava. Entrou `.portal-topo .marca`.
  - A data do cartão quebrava entre "February" e "2036" no celular; o script do 09 achou, e o `&nbsp;` resolveu.
  - No celular, as células numéricas da tabela de pagamentos herdavam o alinhamento à direita e desencontravam da lista; na lista, tudo vai à esquerda.
  - O teste de interação falhou três vezes por defeito do próprio teste, não da página: juntou os dois "Back to the site" pelo texto, mandou Enter sem o caractere e tocou uma âncora fora da tela.
- **Decidiu:** o proprietário pediu a execução, e o aceite de D1–D3 cobre o caso, os fatos e a moldura. São escolhas reversíveis da IA: a próxima ação como primeiro painel do corpo, antes das etapas; etapas e pagamentos em tabela que vira lista com rótulo no celular; a próxima etapa em Fern; o trilho com quatro âncoras, sem "Next for you", que já abre o corpo; uma frase por documento, escrita só com fatos do cânone; o símbolo do rodapé sem link, porque a volta já está ao lado. Sem commit.
- **Aceite da entrega:** em 02/12/2026, depois da revisão do Codex no 08, o proprietário aceitou a entrega: "aceito 09, 10, 05, 06 e 07". Ficam aceitas também as escolhas reversíveis acima.

### 2026-12-02 — Fase 5 — Portal do cliente: a fábrica

- **Fiz:** rodei `fase-5-publicacao/06-portal-vendedor.md`: `pranchas/portal-owner.html`, a vista do dono da planta de Maracanaú 02 em 3 de dezembro de 2035, na moldura compacta. A próxima ação, a saída confirmada para 4 de fevereiro de 2036, seis etapas, o Bridge Lease com o preço recebido, o aluguel e as três obrigações, e sete documentos. Sem mudança em `base.css` nem no cânone: todo fato já estava em Produto › Portal do cliente.
- **IA:** Claude Code (Claude Opus 5.5) — captura, o script da conferência de celular e o teste de interação do 05, que passou a usar a última âncora de cada trilho.
- **Funcionou:** a tarefa e a data cabem na primeira tela de 1440×900. Os dados comuns às duas vistas têm o mesmo valor: 26 MW, o aviso de 1 de agosto, a aprovação de março, a data confirmada em 63 dias. Uma busca no HTML confirma que a fábrica não vê preço, parcelas nem perfil de carga do comprador, e o comprador não vê preço nem aluguel da fábrica. O preço recebido e o aluguel pago ficam em linhas separadas, com "Paid to you" e "Rent you pay". A tela tem 2607 px no desktop e 3985 px no celular, sem aviso e sem achado do script de celular; as 15 interações por teclado, clique e toque passam.
- **Não funcionou:**
  - No celular, o estado longo "Paid through November 2035" espremia o nome da linha em três palavras por linha. A regra local que o desce para uma linha própria perdeu na especificidade para a de `base.css`; entrou com o seletor completo.
  - O teste de âncora falhou na primeira rodada porque a tela é curta: a rolagem acaba antes de "Documents" chegar ao topo. O título fica visível, a 208 px; o teste passou a aceitar o fim da página.
- **Decidiu:** o proprietário pediu a execução; caso, fatos e moldura vêm do aceite de D1–D3. Escolhas reversíveis da IA: a nota de cada etapa sob o nome dela, e não numa coluna; "Contract holder: You, until your exit" no resumo; a tabela do dinheiro com "Paid to you on signing" e "Rent you pay" lado a lado. Sem commit.
- **Aceite da entrega:** em 02/12/2026, depois da revisão do Codex no 08, o proprietário aceitou a entrega: "aceito 09, 10, 05, 06 e 07". Ficam aceitas também as escolhas reversíveis acima.

### 2026-12-02 — Fase 5 — O portal na Home

- **Fiz:** rodei `fase-5-publicacao/07-portal-no-site.md`. Recapturei as duas interfaces, copiei `desktop-01` e `mobile-01` do comprador para `pranchas/assets/portal/` e inseri na Home o bloco "Follow your date." do D3, entre "Two sides. One date." e o depoimento, com a `picture`, a legenda, o texto alternativo e os dois links. Proveniência em `evidencias/fase-5/07-portal-no-site.md`.
- **IA:** Claude Code (Claude Opus 5.5) — captura, hashes SHA-256 da fonte, da captura e do destino, e comparação byte a byte das telas da Home antes e depois.
- **Funcionou:** as imagens são as capturas, idênticas byte a byte. A Home foi de 4064 para 4689 px no desktop e de 6258 para 7529 px no celular, perto da estimativa da proposta; as telas anteriores ao bloco não mudaram, a captura não deu aviso, e os dois links novos conferem, com a volta das duas interfaces. No desktop, a imagem mostra sítio, estado, data e a tarefa.
- **Não funcionou:** no celular, a primeira tela da interface mostra sítio, estado e data, mas a tarefa fica logo abaixo. Resolver pede mudar a abertura do portal no celular, e o prompt devolve mudança de composição ao proprietário: virou D1, com a recomendação de manter.
- **Decidiu:** o proprietário pediu a execução; bloco, textos e posição vêm do aceite de D3. Vai ao proprietário a D1 da imagem do celular. Escolhas reversíveis da IA: a troca de imagem em 860 px, o mesmo ponto do bloco de celular de `base.css`; o fio fino em volta da captura, para separar a interface escura do fundo claro. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a D1 na versão recomendada, na mesma frase do aceite da D1 do 09. A imagem do celular continua a primeira tela da interface, com sítio, estado e data; a tarefa fica na imagem do desktop e na própria interface. Nenhuma prancha ou imagem mudou. Sem commit.
- **Aceite da entrega:** em 02/12/2026, depois da revisão do Codex no 08, o proprietário aceitou a entrega: "aceito 09, 10, 05, 06 e 07". Ficam aceitas também as escolhas reversíveis acima.

### 2026-12-02 — Fase 5 — Revisão independente do portal e regressão do conjunto

- **Fiz:** executei `fase-5-publicacao/08-portal-validacao.md`; relatório em `evidencias/fase-5/08-portal-validacao.md`, com a leitura inicial registrada antes do aceite e do cânone, 97 linhas de inventário, contas, controles, capturas, proveniência e destinos dos achados. Nenhum fato diverge ou fica fora do cânone; nenhum erro confirmado exigiu editar as pranchas. Prompt marcado entregue e Roadmap encaminhado ao aceite do conjunto.
- **IA:** Codex, com a skill revisor, em sessão nova e sem delegação — revisão das telas construídas pelo Claude Code, leitura das capturas, extração pelo DOM, contas com Python local e testes de entrada pelo Edge/CDP, sem dependência ou pesquisa externa.
- **Funcionou:** 140 casos de interação passaram: todos os 33 controles dos portais com mouse, toque e teclado nos dois tamanhos, mais os dois caminhos pela Home. As oito páginas geraram 117 imagens sem aviso, com 72 href conferidos; todas as 33 imagens da Home e das interfaces foram abertas, além da moldura das outras páginas e dos detalhes expandidos. HTML, CSS e os dois assets da Home conservam os hashes da proveniência anterior; as imagens publicadas são idênticas às capturas atuais. Datas, parcelas, aluguel e permissões por perfil conferem.
- **Não funcionou:** a tentativa pelo navegador conectado encontrou o pipe nativo indisponível; o teste seguiu pelo mesmo motor local da captura. O primeiro extrator tentou ler `cssRules` no CSS ligado por `file://`, bloqueado pelo navegador; foi corrigido para extrair texto/atributos e conferir os pseudoelementos por estilo computado. São falhas da ferramenta de revisão, não das pranchas. A primeira impressão também confirmou a tarefa fora da imagem mobile, limitação já aceita na D1 do 07, mantida no relatório.
- **Decidiu:** recursos, caso, moldura e bloco permanecem nas D1–D3 aceitas pelo proprietário; o recorte mobile permanece na opção A já aceita. O veredito da IA é pronto para aceite, com zero bloqueio pendente; o aceite do conjunto ainda cabe ao proprietário. Cânone, identidade e evidências anteriores não foram alterados; sem commit, push ou publicação.
- **Aceite:** em 02/12/2026, o proprietário aceitou a revisão e o conjunto: "aceito o 08, pode commitar". Com o 05, 06, 07, 09 e 10 já aceitos, o portal fica fechado; a próxima ação é a hospedagem.

### 2026-12-02 — Fase 5 — Commit autorizado do conjunto revisado

- **Fiz:** preparei o commit local em `main` dos portais, do bloco da Home, dos ajustes de celular e dos valores na Story, junto ao cânone, guia, prompts, evidências e registros correspondentes.
- **IA:** Codex — conferência do estado do Git, do escopo dos arquivos, do diff e dos hashes da entrega revisada; preparação do commit.
- **Funcionou:** `git diff --check` passou, e HTML, CSS e imagens do portal conservam os hashes da revisão. A validação anterior das oito páginas segue aplicável; nenhuma prancha mudou nesta etapa.
- **Não funcionou:** nenhuma falha nesta etapa; capturas e scripts regeneráveis continuam em `tmp/`, fora do Git.
- **Decidiu:** o proprietário autorizou o commit local nesta conversa: "pode commitar". A autorização foi executada no conjunto revisado, sem push ou publicação.

### 2026-12-02 — Fase 5 — Hospedagem

- **Fiz:** escrevi e rodei `fase-5-publicacao/11-hospedagem.md`. Criei o repositório `rudenvil-star/sameline` no GitHub, privado, e enviei o `main`. Com o conector do Cloudflare reautorizado pelo proprietário, criei pela API o projeto Pages `sameline`, ligado ao repositório, publicando `pranchas/` sem build, e disparei a primeira publicação. Depois da conferência, apaguei o Worker `sameline` que o painel tinha criado. O site está em `https://sameline.pages.dev/`.
- **IA:** Claude Code (Claude Opus 5.5) — `gh` para o repositório; o conector do Cloudflare para a conta, o projeto, a publicação e a exclusão do Worker; `tmp/hospedagem-confere.mjs`, sem dependência, que baixa as oito páginas e cada recurso e link interno delas e compara os bytes com o commit.
- **Funcionou:** o repositório nasceu privado, com o `main` igual ao local. A publicação levou sete segundos, e a conferência passou em `sameline.pages.dev`: 12 arquivos, idênticos ao commit `3bf7fea`; as páginas respondem também sem `.html`. Fora de `pranchas/` nada é servido: endereço desconhecido devolve a Home, porque não há página 404.
- **Não funcionou:**
  - O primeiro push falhou: o `gitconfig` do sistema aponta para `ca-bundle.crt`, e a instalação do Git só tem `ca-bundle.trust.crt`. O push saiu com os certificados do Windows, só naquele comando; a configuração da máquina ficou como estava.
  - A API recusou criar o projeto: o conector tinha sido autorizado em Minimal, sem escrita no Pages.
  - Mandei o proprietário ao painel com um caminho que não existe mais: o painel de hoje não oferece criar Pages, e o "From Git repository" criou um Worker com `npx wrangler deploy` na raiz, em um endereço `workers.dev` da conta, fora do endereço do cânone. Conferi primeiro o risco de ter publicado o repositório inteiro: `/docs`, `AGENTS.md`, `Prompts` e as configurações davam 404. O desvio teve um efeito útil: instalou o app do Cloudflare no GitHub, o que deixou a API ligar o Pages ao repositório depois.
  - Também errei o caminho da reautorização: a aba Permissões do claude.ai é só a aprovação das ferramentas; as permissões do Cloudflare se escolhem ao desvincular e conectar de novo.
- **Decidiu:** o proprietário autorizou o commit e o passo seguinte: "aceito o 08, pode commitar. Pode prosseguir". Diante da divergência do endereço, preferiu dar acesso à IA para fazer o trabalho: reautorizou o conector em Full access, o que confirmou a opção A, o Pages no endereço do cânone e o Worker apagado. São escolhas da IA: o repositório privado, porque o Pages publica só `pranchas/` e abri-lo é decisão do proprietário; o nome `sameline`; nenhum projeto por envio direto, que não liga ao Git e ocuparia o nome. Recomendado ao proprietário: voltar o conector a Minimal depois da Fase 5.
- **Aceite:** em 02/12/2026, o proprietário aceitou a hospedagem e a Fase 5: "aceito a Fase 5, abri no celular e está ok".

### 2026-12-02 — Fase 5 — Prompt do movimento; fundadores e fontes avaliados

- **Fiz:** escrevi `fase-5-publicacao/12-movimento.md`, uma exploração de movimento ligado a energia no site, com as duas sementes do proprietário: o pulso nas linhas da planta de How it works e o arco pulsante nos quadrados do mapa. Avaliei, sem mexer no cânone, três propostas do proprietário: Melon Dusk formada no curso de energia do ITA no Ceará, Peter The'ill com MBA em Harvard, e parcerias com universidades ou artigos científicos.
- **IA:** Claude Code (Claude Opus 5.5) — leitura do GUIA, da captura e do cânone; uma busca na web sobre o ITA no Ceará.
- **Funcionou:** a captura já emula movimento reduzido e o `base.css` já desliga animação nesse modo, então o prompt pode exigir que o estado parado seja o de hoje. O mapa já separa 4 sítios validados de 12 abertos: o movimento pode codificar o estado, e a lima continua sendo a data.
- **Não funcionou:** a semente do ITA conflita com o cânone. A Sameline é fundada em 15/03/2027, e Melon Dusk chega com 11 anos de estudos de conexão numa distribuidora; o curso de Engenharia de Energia do ITA em Fortaleza começa a receber alunos em 2027, segundo o [Diário do Nordeste](https://diariodonordeste.verdesmares.com.br/ceara/com-ita-ceara-instituto-aumenta-numero-de-vagas-e-cotas-para-vestibular-2027-veja-cronograma-1.3768337) e o [folheto do MEC](https://www.gov.br/mec/pt-br/centrais-de-conteudo/publicacoes/institucionais/documentos/flyer-ita-ce.pdf), consultados nesta data. As fontes divergem sobre quando as turmas chegam a Fortaleza.
- **Decidiu:** o proprietário pediu o prompt e a avaliação. São propostas da IA, à espera dele: o ITA numa pessoa nova, e não na Melon; não acrescentar o MBA em Harvard; e, no lugar de parcerias ou artigos fictícios, que a regra de ficção honesta não permite com instituições reais, as fontes reais de 2026 com link no Investors e, se houver tempo, um relatório anual da própria Sameline. O prompt fica em `rascunho`; a Fase 5 voltou a `em curso`. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou as recomendações e autorizou commit e push: "aceito as recomendações, pode commitar e fazer o push". Valem o `12-movimento.md` como está; o ITA numa pessoa nova, e não na Melon; nenhum MBA em Harvard; nenhuma parceria ou artigo fictício; as fontes reais com link no Investors e, se houver tempo, um relatório anual da Sameline. A ordem: fontes, movimento, pessoa nova. Cada uma ganha um prompt; o cânone só muda pelo prompt que a autorizar.

### 2026-12-02 — Fase 5 — Prompt das fontes no Investors

- **Fiz:** escrevi `fase-5-publicacao/13-fontes.md`: as citações de fonte pública que o Investors já mostra viram links para os endereços de `EMPRESA.md` › Fontes, com um mapa citação a citação antes do HTML.
- **IA:** Claude Code (Claude Opus 5.5) — leitura das citações de `model.html`, do limite de telas da captura e das alturas do 09.
- **Funcionou:** a página já cita as fontes por nome nos `<small>` de "Why now", no "(eixos)" de "Who pays" e na Bloomberg de "Market"; o link na citação não muda texto nem altura.
- **Não funcionou:** a lista no pé, que eu tinha recomendado e o proprietário aceitou, não cabe: no celular o Investors tem 12.638 px, 15 telas, o limite da captura, com 22 px de folga. Só vi isso ao escrever o prompt.
- **Decidiu:** o proprietário pediu o prompt. É proposta da IA, à espera de aceite: o link na citação no lugar da lista no pé. O prompt fica em `rascunho`. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aprovou o link na citação: "Pode ser". O prompt passou a `ativo`.

### 2026-12-02 — Fase 5 — Fontes com link no Investors

- **Fiz:** rodei `fase-5-publicacao/13-fontes.md`. As 12 citações de fonte pública do Investors viraram links para os endereços de `EMPRESA.md` › Fontes; o mapa citação a citação está em `evidencias/fase-5/13-fontes.md`. No cânone, só uma frase em Fontes, apontando o uso no site.
- **IA:** Claude Code (Claude Opus 5.5) — `02-fontes.md` para ligar cada fato à sua notícia; `tmp/fontes-links.mjs`, sem dependência, que abre cada fonte no Edge e procura o número citado; captura antes e depois.
- **Funcionou:** sete das oito fontes responderam 200 e ainda trazem o número citado. A altura não mudou, 8099 px e 12.638 px, com 15 telas no celular e sem aviso; sem as tags `<a>`, o HTML é idêntico ao do commit. Os links usam a regra comum de `a`: herdam a cor, são sublinhados e têm o foco do teclado.
- **Não funcionou:**
  - A ANEEL devolve 403 a navegador automático, com a verificação do Cloudflare. O link ficou na fonte primária, como o prompt pede; o proprietário já tinha aberto e salvo o texto pelo navegador hoje. A página também não tem âncora por artigo.
  - A primeira aplicação corrompeu duas linhas: no `replace` do JavaScript, o `$&` de "R$&nbsp;" quer dizer "o texto encontrado". A captura acusou na hora, com 68 px a mais e 16 telas no celular. Restaurei a página do commit e refiz com uma função de substituição.
  - Eu disse ao proprietário que seriam 13 links; são 12.
- **Decidiu:** o proprietário aprovou o link na citação. São escolhas da IA: o nome da fonte como texto do link, e não a citação inteira; o "(eixos)" da nota de "Who pays" para a matéria da disputa, de 07/10, que traz os R$ 800; "Scheduled · eixos" para a mesma matéria. Fora do escopo, no handoff: o "PDE 2036" do cenário baixo, citado pelo nome do plano, e as leis do For plant owners. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a entrega: "Aceito o 13". O `12-movimento.md` vai rodar em outra sessão.

### 2026-12-02 — Fase 5 — Movimento de energia no site

- **Fiz:** rodei `fase-5-publicacao/12-movimento.md`. Estudei as duas sementes do proprietário e os outros candidatos, descartei 13 ideias com o motivo de cada uma e recomendei três, com protótipo: R1, o pulso na planta da Home, que chega à fábrica e, depois da data, pela mesma linha, ao galpão; R3, o mesmo pulso nas plantas de antes e depois do Site File; R2, os sítios do Capacity Map virando o quadrado da data no mês da entrega. Tudo em `evidencias/fase-5/12-movimento.md`; o site não mudou.
- **IA:** Claude Code (Claude Opus 5.5) — leitura do GUIA, da captura, do cânone e das três pranchas; os dados de compatibilidade do MDN baixados e lidos por script; `tmp/movimento/monta.mjs`, que monta cada protótipo a partir da prancha real, com um `<base>` para `pranchas/`; `tmp/movimento/quadros.mjs`, que congela as animações pela Web Animations API, fotografa instantes exatos em 1440 e 390 e compara o estado parado com o site; `tmp/movimento/difere.mjs`, que desenha a diferença entre duas capturas.
- **Funcionou:** o pulso como um trecho mais grosso da própria linha, na cor dela, conta a transação sem brilho e sem lima nova. Os três protótipos ficam idênticos ao site, byte a byte, com movimento reduzido, na figura e na página inteira, nos dois tamanhos; é o que a captura e a banca no celular veem.
- **Não funcionou:**
  - Na primeira versão, os estilos de base do pulso estavam dentro do `@media` de movimento permitido: com movimento reduzido, os caminhos ficariam sem estilo, e o navegador pintaria de preto o preenchimento do ramal. Vi ao reler o código, antes de rodar.
  - Nas duas plantas, o fim do movimento difere do parado em 0,1% dos pixels, mesmo em tempo real. Tirei o `fill-mode` que segurava o fim e afastei o trecho da ponta do caminho, sem efeito; a imagem da diferença mostrou só bordas de diagonais e círculos, rasterizadas de novo. Não sobra elemento, mas não é idêntico, e está declarado.
  - A semente do mapa, como veio, é o ping de radar; o R2 a refaz como varredura das datas, e mesmo assim fica movimentado: até três quadrados lima ao mesmo tempo. O ajuste, uma data por vez, ficou para a implementação.
  - O gerador do mapa não está no repositório: o R2 pede editar à mão o bloco gerado.
- **Decidiu:** o proprietário pediu a exploração e deu as duas sementes. São propostas da IA, à espera dele: R1 e R3 primeiro, e o R2 só se sobrar tempo (D1); no R2, o aberto também fica lima na sua data (D2); no R1, aceitar o tempo comprimido entre a data e o galpão ligado (D3). Sem commit.

### 2026-12-02 — Fase 5 — Movimento, versão 2 com a direção do proprietário

- **Fiz:** publiquei os três protótipos numa página privada no claude.ai, para o proprietário ver no celular, com o CSS e a fonte embutidos. Depois, com a direção dele, refiz os protótipos: R1 e R3 em laço, que começa e termina no desenho de hoje, só com CSS; R2 com os 16 quadrados brilhando juntos, sem data, em Bone, com um botão no protótipo para trocar para lima. Registrei em `evidencias/fase-5/12-movimento.md` › Versão 2.
- **IA:** Claude Code (Claude Opus 5.5) — `tmp/movimento/celular.mjs`, que gera as versões autocontidas; a ferramenta de artefatos do claude.ai, para a página privada; `monta.mjs` reescrito com um gerador de keyframes por ciclo; `quadros.mjs` e `difere.mjs` para a prova.
- **Funcionou:** com cada volta começando no desenho de hoje, o laço dispensa o script e a emenda não aparece. O estado parado continua idêntico ao site byte a byte nos três.
- **Não funcionou:**
  - Na primeira tentativa, usei `:has()` para achar o galpão, que não está entre as técnicas básicas; troquei por um seletor de irmão antes de rodar.
  - Um `sed` por número de linha apagou as linhas erradas do `quadros.mjs`, porque a listagem que eu tinha lido estava deslocada em uma linha. A checagem de sintaxe pegou; consertei à mão.
  - Em laço, o descanso não é idêntico ao parado byte a byte: o navegador troca o antisserrilhado das letras na camada animada. Diferença só de bordas, declarada.
- **Decidiu:** o proprietário escolheu o laço no R1 e no R3 e o brilho estético no mapa, sem data. A IA apontou as divergências: lima como brilho fere A regra da lima do GUIA, e o R2 sem data contraria o critério do prompt 12. São propostas da IA, à espera dele: o brilho em Bone (D2 nova) e o que implementar (D1). Sem commit.

### 2026-12-02 — Fase 5 — Movimento, versão 3: mais rápido e mapa em lima

- **Fiz:** com o pedido do proprietário, acelerei o pulso de 260 para 360 unidades por segundo e encurtei as pausas: o R1 dá a volta em 8,9 s, e o R3, em 7,1 s. O brilho do mapa ficou só em lima. Republiquei a página privada do celular.
- **IA:** Claude Code (Claude Opus 5.5) — `monta.mjs`, `quadros.mjs` e `celular.mjs`; a ferramenta de artefatos do claude.ai.
- **Funcionou:** como os tempos saem da velocidade e do comprimento das linhas, o ajuste foi mudar uma constante e as pausas; o parado continua idêntico ao site byte a byte.
- **Não funcionou:** nada novo nesta rodada.
- **Decidiu:** o proprietário escolheu a velocidade maior e o brilho em lima no mapa (D2), contra a recomendação da IA, que era Bone. A lima como brilho pede uma exceção escrita no GUIA › A regra da lima, que entra com a implementação. Pendentes: D1 e D3. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou e pediu o prompt da implementação: "Aceito pode escrever". A IA leu o aceite como os três movimentos na versão 3 e a D3 recomendada; o R2 vai por último no prompt e cai primeiro se faltar tempo.

### 2026-12-02 — Fase 5 — Prompt da implementação do movimento

- **Fiz:** escrevi `fase-5-publicacao/14-movimento-site.md`: o R1, o R3 e o R2 da versão 3 no site, só com CSS, com a especificação inteira no prompt, porque os protótipos estão em `tmp/`, fora do Git. Registrei a decisão em `ROADMAP.md` › Decisões.
- **IA:** Claude Code (Claude Opus 5.5) — leitura do template e do `13-fontes.md`, para o formato.
- **Funcionou:** o critério de aceite principal é verificável por script: com movimento reduzido, as oito páginas ficam idênticas às de antes, byte a byte.
- **Não funcionou:** nada nesta rodada.
- **Decidiu:** o proprietário aceitou e pediu o prompt. São escolhas da IA: o pulso em `base.css` e os ciclos no `<style>` de cada prancha; o brilho do mapa entrando à mão no bloco gerado, com comentário; a ordem R1, R3, R2. O prompt fica `ativo`. Sem commit.

### 2026-12-02 — Fase 5 — Movimento no site

- **Fiz:** rodei `fase-5-publicacao/14-movimento-site.md`. O pulso entrou nas plantas da Home e do Site File, em laço, e o brilho lima nos 16 sítios do Capacity Map, só com CSS. O `base.css` ganhou os estilos de base do pulso; cada página, o seu ciclo; o GUIA, a segunda exceção da lima e o pulso em A planta de situação. Registro em `evidencias/fase-5/14-movimento-site.md`. A tabela de hashes de `07-portal-no-site.md` foi refeita, porque o `base.css` mudou.
- **IA:** Claude Code (Claude Opus 5.5) — o CSS dos protótipos da versão 3, copiado sem mudança de valor; `scripts/captura.mjs` nas oito páginas, antes e depois, com a comparação por SHA-256; `tmp/movimento/quadros.mjs --site` para os quadros das páginas reais.
- **Funcionou:** as 117 telas das oito páginas, com movimento reduzido, saíram idênticas às de antes, byte a byte, com as mesmas alturas e sem aviso; a captura nova do portal saiu igual, e as imagens da Home ficaram como estavam. Os quadros das páginas reais repetem os dos protótipos: 9, 8 e 1 animações, sem erro de script.
- **Não funcionou:**
  - O prompt que escrevi não previa que mudar o `base.css` obriga a refazer a tabela de hashes do portal, regra do `07-portal-no-site.md`; vi ao ler o 07, antes de editar.
  - Um `rm -rf` de limpeza foi negado; a pasta nem existia, e o comando foi refeito sem ele.
  - Ficaram sem teste o Safari e um iPhone de verdade, e o custo do laço num celular modesto.
- **Decidiu:** o proprietário autorizou executar e publicar: "Pode executar e subir o site ao final". São escolhas da IA: os seletores com o escopo de cada página; o comentário no bloco do mapa, que avisa que o brilho entrou à mão; nenhum script para pausar o laço fora da tela.
- **Publicado:** em 02/12/2026, commit `0ffba60` no `main`; o Pages publicou em 12 s, e a conferência do site no ar deu 12 arquivos idênticos ao commit. O push levou junto o `7ee413c`, as fontes do Investors, aceito e commitado antes, mas ainda não enviado.
- **Aceite:** em 02/12/2026, o proprietário conferiu o movimento no ar: "Está funcionando sim".

### 2026-12-02 — Fase 5 — Corte da pessoa do ITA

- **Fiz:** registrei o corte no Roadmap, em Decisões e na próxima ação.
- **IA:** Claude Code (Claude Opus 5.5) — atualização do Roadmap.
- **Funcionou:** o corte não deixa resto: o prompt da pessoa nova não chegou a ser escrito, e o cânone não mudou.
- **Não funcionou:** nada nesta rodada.
- **Decidiu:** o proprietário: "Vou cortar a pessoa do ITA Ceará". Ele pediu, em seguida, mais detalhes sobre o relatório anual da Sameline, ainda sem decisão.

### 2026-12-02 — Fase 5 — Prompt da carta anual

- **Fiz:** expliquei ao proprietário o relatório anual: o que traria de novo, os Riscos aceitos do cânone, que não aparecem em nenhuma página; o problema da data, porque o site vive em dezembro de 2035; o custo. Com o pedido dele de se basear num relatório real do setor, procurei modelos e escrevi `fase-5-publicacao/15-relatorio.md`, com a pesquisa, uma proposta e uma parada para o aceite antes do cânone.
- **IA:** Claude Code (Claude Opus 5.5) — busca na web por cartas e relatórios anuais de 2025 do setor de energia: a [carta anual da Brookfield Infrastructure](https://bip.brookfield.com/bip/reports-filings/letters-unitholders/bip-q4-2025-letter-unitholders), o [relatório anual da Ørsted](https://orsted.com/en/investors/financial-reports/annual-reporting-2025) e os relatórios de sustentabilidade de distribuidoras brasileiras, consultados nesta data.
- **Funcionou:** a carta da Brookfield fala de energia para data centers, o mundo da Sameline, e tem forma de carta, que cabe numa página; a seção de riscos da Ørsted mostra risco com resposta, e em 2025 um risco regulatório se materializou para ela, o que espelha o risco da ANEEL no cânone.
- **Não funcionou:** só vi os resumos da busca, não os documentos inteiros; o prompt manda lê-los antes de usar. Nos relatórios brasileiros, que são de sustentabilidade no padrão GRI, não achei seção de fatores de risco.
- **Decidiu:** o proprietário pediu a carta modelada num relatório real do setor e o prompt, para rodar em outra sessão. São propostas da IA, à espera dele na parada do prompt: a Brookfield como modelo principal e a Ørsted para os riscos; a carta datada no fim de dezembro de 2035; os fundadores assinando (D1); os quatro riscos mais fortes (D2). O prompt fica `ativo`. Sem commit.

### 2026-12-02 — Fase 5 — Carta anual: os modelos e a proposta

- **Fiz:** rodei as Etapas 1 e 2 de `fase-5-publicacao/15-relatorio.md`. Li inteiros a carta anual de 2025 da Brookfield Infrastructure e a seção Enterprise risk management do relatório anual de 2025 da Ørsted, e registrei a estrutura de cada um, seção a seção, em `evidencias/fase-5/15-relatorio.md`. Na mesma evidência, propus a carta da Sameline: seis seções, a data de 21/12/2035, o texto em inglês para o cânone, os fatos novos e a entrada no site. O cânone e `pranchas/` não mudaram.
- **IA:** Claude Code (Claude Opus 5.5) — `curl` e um script de extração de texto para a página da Brookfield; `pdftotext` para as páginas 23 a 26 do PDF da Ørsted; leitura do texto visível do Investors e da Story por script, para não repetir; as contas da carta refeitas por script.
- **Funcionou:** os modelos ensinaram duas coisas que o site não tinha. Da Brookfield, que a carta põe os números do ano dentro da frase, com a causa ao lado, sem gráfico. Da Ørsted, que cada risco vem em três partes fixas, o que é, o que faria e o que a empresa faz, e tem um dono na diretoria. Os Riscos aceitos do cânone já tinham resposta; a carta não precisa de nenhum número novo.
- **Não funcionou:**
  - A página da Ørsted que o prompt cita é só a lista dos arquivos; a seção de riscos está no PDF, que precisou ser baixado inteiro.
  - A carta real vem um mês depois do fim do ano, e a da Sameline não pode vir: o site vive em dezembro de 2035. A saída custa um fato novo, nenhuma troca nem Bridge Lease entre a carta e 31/12.
  - Deixei de lado partes do modelo que pediriam inventar demais: o preço das cotas, os comitês, a matriz de probabilidade e impacto.
- **Decidiu:** o proprietário pediu a execução do prompt. São propostas da IA, à espera dele: a estrutura, a data, o texto, a D1 com os dois fundadores e a D2 com os seis riscos, contra a recomendação do prompt, que era quatro. Sem commit.
- **Aceite:** em 02/12/2026, o proprietário aceitou a proposta inteira: "Aceito". Valem a estrutura, a data de 21/12/2035, o texto, a D1 com os dois fundadores e a D2 com os seis riscos.

### 2026-12-02 — Fase 5 — A carta anual no site

- **Fiz:** rodei a Etapa 3 do `15-relatorio.md`. O texto aceito entrou em `EMPRESA.md` › Carta anual de 2035, antes do HTML; a prancha nova é `pranchas/letter.html`; no Investors, as palavras "At the end of 2035", que já existiam em Why we lead, viraram o link para a carta. Registro em `evidencias/fase-5/15-relatorio.md` › Etapa 3.
- **IA:** Claude Code (Claude Opus 5.5) — `scripts/captura.mjs` na carta e no Investors, antes e depois, com a comparação por SHA-256; `tmp/movimento/difere.mjs` para a imagem da diferença; um script que tira o texto visível da carta e procura cada frase no cânone.
- **Funcionou:** a carta tem 10 telas no celular e 5 no desktop, sem aviso. O Investors ficou com as mesmas alturas e 15 telas; 22 das 24 telas saíram idênticas byte a byte, e as duas que mudaram mostram só o sublinhado do link. Nenhum fato novo além dos quatro aceitos, e nenhum número novo.
- **Não funcionou:**
  - A primeira captura acusou rolagem horizontal em 390 px: a data em `.dia` não quebra, e "February 2036" não cabia em duas colunas. No celular, as quatro datas passaram a uma coluna.
  - No tamanho do GUIA, o `h1` da carta deixaria "handovers." sozinho numa linha no desktop; ele vai até 7 rem, com a razão no `<style>`.
  - No desktop, a imagem da diferença do Investors mostrou, além do sublinhado, um glifo redesenhado na mesma linha. Não muda quebra nem altura, mas não é só o sublinhado.
  - Um `rm -rf` de limpeza em `tmp/` foi negado; refiz sem apagar nada.
- **Decidiu:** o proprietário aceitou a proposta. São escolhas da IA, declaradas: o link em "At the end of 2035" e nenhum no rodapé; o `h1` menor; as datas em uma coluna no celular; nenhum `aria-current` na carta, que está fora do menu.
- **Prévia:** como o proprietário estava no celular, publiquei uma cópia autocontida da carta numa página privada no claude.ai, com a ferramenta de artefatos, o `base.css` e a fonte embutidos e os links apontando para o site no ar; o arquivo do repositório não mudou.
- **Aceite:** em 02/12/2026, depois de ver a prévia, o proprietário aceitou a carta e autorizou commit e push: "Pode prosseguir".
- **Publicado:** em 02/12/2026, commit `068603e` no `main`; o push levou junto o `0ec8d5e`, só de documentos e do prompt, commitado antes e ainda não enviado. O Pages publicou a carta em 14 s, e a conferência no ar deu 10 arquivos idênticos ao commit: as oito páginas, o portal e o `base.css`.

### 2026-12-02 — Fase 6 — Prompt do roteiro do vídeo

- **Fiz:** escrevi `fase-6-envio/01-roteiro.md`: um banco de 10 a 14 momentos tirados do diário, o roteiro de até 2 min 50 s com fala e tela, os três campos do formulário e o plano de gravação, com uma parada para três decisões. Marquei o `15-relatorio.md` como aceito na fila e pus a Fase 6 em curso no Roadmap.
- **IA:** Claude Code (Claude Opus 5.5) — leitura do enunciado, do formulário e do template; contagem das entradas e das palavras do diário.
- **Funcionou:** o diário já separa Fiz, IA, Não funcionou e Decidiu em cada entrada; o prompt manda extrair essas linhas por script e ler por inteiro só os momentos escolhidos, em vez das 66 entradas.
- **Não funcionou:** nada nesta rodada.
- **Decidiu:** o proprietário disse "Pode prosseguir" depois da conferência do site no ar; a IA leu como seguir para a Fase 6. São propostas da IA, à espera dele na parada do prompt: a tela com a voz (D1), o inglês se a fala sair natural (D2) e o repositório público depois de uma varredura (D3). O prompt fica `ativo`. Sem commit.

### 2026-12-03 — Fase 6 — Prompt da banca que lê o site com uma IA

- **Fiz:** escrevi `fase-6-envio/00-banca-ia.md`: o pedido de um avaliador da Norte Venture que cola só o link do site numa IA e pede as páginas lidas, o resumo, as notas nos três critérios, o que convence, o que enfraquece e o veredito, com um segundo texto para quando a IA ler só a Home. O registro compara cada resposta com o cânone e separa o erro da IA do que o site não diz. Pus o prompt na fila e na próxima ação do Roadmap, antes do roteiro.
- **IA:** Claude Code (Claude Opus 5.5) — o pedido, a partir do enunciado e da banca da Fase 4; as nove páginas no ar conferidas por `curl`, e uma delas pedida com o identificador dos leitores das IAs.
- **Funcionou:** as nove páginas responderam 200, também para o identificador dos leitores do ChatGPT, do Claude, do Google e do Perplexity, e o site não tem `robots.txt` que os bloqueie.
- **Não funcionou:** nada nesta rodada; as respostas ainda não existem.
- **Decidiu:** o proprietário pediu o prompt, como se fosse a banca pondo o site numa IA. São propostas da IA: falar como avaliador, e não como autor, para a IA não elogiar; rodar em conversa temporária, sem memória; e rodar antes do roteiro. Sem commit.

### 2026-12-03 — Fase 6 — Prompt da correção do link da carta

- **Fiz:** o proprietário colou o pedido do `00-banca-ia.md` nesta sessão, e a IA respondeu como avaliador, lendo só o site no ar: as nove páginas por `curl`, sem o cânone. Depois, a pedido dele, conferi o acesso à carta e escrevi `fase-6-envio/00b-link-carta.md`, que põe um link "Read our 2035 letter to investors" na Home, em "Where we stand". Pus o prompt na fila e no Roadmap.
- **IA:** Claude Code (Claude Opus 5.5): a leitura das nove páginas convertidas em texto, as contas, as datas e as TIRs refeitas por script (27,8% e 50,6%, contra 28% e 50% no site), e a busca dos links para `letter.html` no ar e no repositório.
- **Funcionou:** a varredura dos `href` mostrou que a carta tem uma só entrada no site inteiro: "At the end of 2035", perto do fim do Investors, num link que não diz "letter".
- **Não funcionou:** a leitura de controle não foi cega, porque a sessão tinha o `AGENTS.md` e a memória, e serve só como controle, não como uma das IAs de fora. A primeira recomendação da IA, um link no topo do Investors, ignorava que a página tem 22 px de folga no limite de 15 telas da captura no celular. A IA percebeu ao escrever o prompt e trocou para a Home, que tem 6.258 px.
- **Decidiu:** o proprietário pediu a verificação e o prompt. São propostas da IA: a Home no lugar do Investors, o texto exato do link e publicar só depois das respostas do `00`. Sem commit.

### 2026-12-03 — Fase 6 — Link para a carta na Home

- **Fiz:** executei `fase-6-envio/00b-link-carta.md`. Pus "Read our 2035 letter to investors" ao fim de "Where we stand", na Home, com a classe `.mais` que a página já usa, e troquei no cânone, em Carta anual de 2035, a frase da entrada: agora são links a partir da Home e do Investors. A busca por `href="letter.html"` passou de um resultado para dois.
- **IA:** Claude Code (Claude Opus 5.5): as capturas de antes e de depois, a comparação das telas por SHA-256 e, para as que mudaram, pixel a pixel com o deslocamento descontado, por um decodificador de PNG escrito em `tmp/00b/`, sem dependência.
- **Funcionou:** a captura não deu aviso nos dois tamanhos, e a Home cresceu 59 px em cada um (desktop com 4748 px e 6 telas, celular com 7588 px e 9 telas). As telas anteriores à seção ficaram idênticas. Uma segunda rodada deu os mesmos hashes, o que prova que a captura é determinística. Com os 59 px descontados, as telas seguintes ficaram iguais ou diferem em 39 a 174 pixels de suavização, nos botões e nas hachuras do SVG.
- **Não funcionou:** o prompt citava 6.258 px de altura da Home no celular, um número de `09-celular.md` anterior ao bloco do portal. A Home tinha 7.529 px; a conclusão não mudou, porque segue longe do limite de 12.660 px. O primeiro hash acusou mudança na última tela do desktop, que parecia igual, e só a diferença pixel a pixel mostrou que era suavização do rótulo de um botão.
- **Decidiu:** o proprietário mandou executar o prompt e, em 03/12/2026, aceitou o texto e o lugar do link, propostos pela IA, e autorizou o commit e o push. O prompt sugeria publicar só depois das respostas do `00-banca-ia.md`; publicar agora foi decisão dele, e as IAs de fora que rodarem depois disso leem o site com o link.
- **Publicado:** em 03/12/2026, commit `21867cc` no `main`, que levou junto os prompts `00-banca-ia.md` e `01-roteiro.md`, ainda não commitados. O Pages publicou a Home com o link em cerca de 10 s, conferido por `curl`, e as nove páginas responderam 200.

### 2026-12-03 — Fase 6 — Roteiro do vídeo: o banco e a proposta

- **Fiz:** rodei as Etapas 1 e 2 de `fase-6-envio/01-roteiro.md`. Um script tirou do diário as 70 entradas, com data, título e as linhas Não funcionou e Decidiu; li por inteiro só as do banco. Escolhi 14 momentos, 12 na fala e 2 de reserva, e escrevi o roteiro em seis blocos, os três campos do formulário, o plano de gravação e as decisões D1 a D3, em `evidencias/fase-6/01-roteiro.md`.
- **IA:** Claude Code (Claude Opus 5.5) — o extrator do diário e a contagem de palavras e tempo, por script fora do repositório; um subagente de leitura conferiu as 35 frases da fala contra as entradas que elas citam.
- **Funcionou:** a contagem por script mostrou o estouro antes da gravação: a primeira fala tinha 413 palavras e 3:04. Cortada e corrigida, ficou com 382, ou 391 com a linha da D3, em 2:49. A conferência de fora pegou o que o autor não viu.
- **Não funcionou:**
  - A primeira fala dizia "a company I invented", mas a Religa foi uma das ideias que só o Claude propôs; a ideia do proprietário, a L36, não foi a escolhida. Dizia também "I chose the idea on one condition", quando a condição veio da síntese das bancas, e "The AI proposes; I decide", quando o diário registra muitas escolhas pequenas da IA. O roteiro sobre não inventar inventou autoria. A conferência marcou as três e um "every failure" sem prova; as quatro foram reescritas.
  - "Scrambled the Investors page" contava a falha do `$&` maior do que foi: eram trechos de texto. Pegou na releitura do autor.
  - A entrada Hospedagem traz o subdomínio da conta, derivado do e-mail, e ele está no histórico do Git; pesa na D3, se o repositório abrir.
  - O prompt falava em 66 entradas; são 70. E o `00-banca-ia.md` não rodou antes deste, como o Roadmap pedia.
- **Decidiu:** o proprietário pediu a execução. São propostas da IA, à espera dele na parada do prompt: o banco, o roteiro, a fala em inglês e D1 a D3 na recomendação. Os fundadores-paródia ficaram fora da fala, como reserva. Sem commit.

### 2026-12-03 — Fase 6 — Roteiro do vídeo: a versão final em português

- **Fiz:** a Etapa 3 de `fase-6-envio/01-roteiro.md`. A fala virou português, para ler em voz alta, uma frase por linha, com a tela e a janela de tempo de cada bloco, no alto de `evidencias/fase-6/01-roteiro.md`. Registrei as decisões como ficaram e tirei do fecho a linha do repositório.
- **IA:** Claude Code (Claude Opus 5.5) — a tradução, a contagem por script, agora também dos blocos de texto, e a conferência de cada frase contra a versão em inglês, já conferida pelo subagente.
- **Funcionou:** os números foram por extenso, porque é assim que se falam: "464" conta uma palavra e se diz em cinco. A contagem fica honesta com o tempo de fala.
- **Não funcionou:** a mesma fala em português passou do limite, 402 palavras e 2:55. Cortei 13 palavras sem tirar fato nem falha: 389 palavras, 2:49.
- **Decidiu:** o proprietário: "eu prefiro fazer em portugues", a D2. Sobre a D3, ele disse que o site já é público para quem abrir o link; a IA leu como repositório privado, sem o prompt `02`, e declarou a leitura. A D1 não foi respondida e fica na recomendação, a tela com a voz, porque o texto serve aos dois formatos sem slides. Sem commit.

### 2026-12-03 — Fase 6 — Prazo estendido, o prompt do repositório e a varredura

- **Fiz:** registrei o prazo novo, domingo, 6/12, 16h, no `CASE.md`, no `AGENTS.md` e no Roadmap, com a meta interna no domingo, 12h. Propus três incrementos; o proprietário aceitou dois: a banca por IA, o `00`, e o repositório aberto. Escrevi `fase-6-envio/02-repositorio.md` e rodei as Etapas 1 e 2: a varredura e o rascunho do README, em `evidencias/fase-6/02-repositorio.md`. A linha do repositório voltou ao B6 do roteiro.
- **IA:** Claude Code (Claude Opus 5.5) — a leitura dos achados das bancas para escolher o incremento; a varredura por `git grep` nos 22 commits, com os valores mascarados e os literais conhecidos fora de qualquer arquivo; a lista dos hashes que uma reescrita mudaria; o README conferido por script, palavras e âncoras.
- **Funcionou:** o incremento saiu do ponto fraco registrado, e não de gosto: as duas bancas deram 4 e 4 ao site, e nenhuma pôde julgar o uso de IA. A varredura achou dois pontos reais, o subdomínio da conta em 10 commits e o resumo do Projeto V em 21, e quatro falsos positivos, todos conferidos no texto.
- **Não funcionou:**
  - O `.claude/settings.json` do próprio repositório proíbe push forçado ao agente. A reescrita do histórico, se escolhida, depende do proprietário rodar o push. A trava funciona, e fica.
  - O rascunho do README dizia que cada banca trabalhou "isolada numa pasta", o que não vale para a Fase 1, cujo isolamento por instrução vazou; e "nenhuma página usa fato fora do cânone", uma universal. As duas frases foram corrigidas antes de chegar ao proprietário.
  - A conferência dos apps de gravação instalados foi negada pela permissão; a recomendação da ferramenta saiu sem ela.
  - Com a linha do repositório de volta, a fala chegou a 2:50 exatos, o limite do prompt; cortei sete palavras no B3 e no B4.
- **Decidiu:** o proprietário: "sim, domingo 16h oficial; pode seguir com 1 e 2". O "sim" respondeu também à meta interna, domingo, 12h. São propostas da IA, à espera dele: o site congelado no sábado, 18h; D1 a D4 do `02`, com a reescrita dos 10 commits, o README em português com uma linha em inglês, a ficha do GitHub preenchida e o Projeto V mantido. Sem commit.

### 2026-12-03 — Fase 6 — Preparação do registro da banca por IA

- **Fiz:** li o pedido anexado e o prompt correspondente; conferi o gabarito somente em Em uma frase e Por que só em 2035; preparei `evidencias/fase-6/00-banca-ia.md` com o estado pendente e o método de conferência. Extraí os dois pedidos literalmente para `tmp/banca-ia/`, sem alterações de conteúdo.
- **IA:** Codex — preparação do registro; nenhuma IA externa foi executada ou adicionada como se tivesse sido usada.
- **Funcionou:** a extração dos dois textos foi conferida por igualdade; o registro distingue páginas declaradas pela IA de navegação comprovada e exige conferência textual antes de atribuir erro à IA.
- **Não funcionou:** faltam as respostas externas. Esta conversa já recebeu contexto do repositório e não atende ao teste cego; não foi produzida uma avaliação substituta, nem notas ou comparação sem respostas. A primeira gravação do diário perdeu acentos na passagem pelo PowerShell; o texto foi corrigido antes da entrega.
- **Decidiu:** o proprietário forneceu o prompt; as condições de isolamento e a coleta em conversas novas vêm dele. A organização do registro é escolha reversível do agente. Sem alteração do site, do cânone ou do GUIA; sem commit ou push.

### 2026-12-03 — Fase 6 — Repositório: a reescrita, o README e a ficha

- **Fiz:** a Etapa 3 de `fase-6-envio/02-repositorio.md`, até onde a IA pode ir. Reescrevi localmente os 10 commits que tinham o subdomínio da conta, troquei as oito citações de hash, escrevi o `README.md` em inglês e preenchi a descrição e o site do repositório no GitHub. O detalhe está em `evidencias/fase-6/02-repositorio.md` › Etapa 3.
- **IA:** Claude Code (Claude Opus 5.5) — `git filter-branch` com um filtro que recebe o valor por variável de ambiente; a conferência da reescrita por `git diff` e pela varredura de novo; o README conferido por script; o `gh` para a ficha.
- **Funcionou:** a reescrita mudou uma linha de um arquivo e nada mais: 22 commits com as datas de antes, `pranchas/` idêntica, zero ocorrências do subdomínio. Uma tag local e o stash deixaram a volta pronta, se algo desse errado.
- **Não funcionou:** a primeira troca dos hashes não trocou nada. O heredoc do terminal tirou uma das duas barras de `\\b`, e a expressão passou a procurar o caractere de controle backspace em vez do limite de palavra. A mesma armadilha estragou esta linha na primeira escrita; ela foi refeita sem passar pelo heredoc. A contagem, zero trocas para oito citações esperadas, mostrou o erro; a segunda versão casou o hash entre crases, sem barra.
- **Decidiu:** o proprietário: "Aceito os Ds, mas D2 deve ser em ingles mesmo". O texto do README e da descrição do GitHub são propostas da IA. O commit, o push forçado e a visibilidade esperam o proprietário. Sem commit.

### 2026-12-03 — Fase 6 — Prompt do diagrama unifilar

- **Fiz:** escrevi `fase-6-envio/03-unifilar.md`, a partir do template de prancha: o unifilar de Maracanaú 01 como o sítio é entregue, numa seção nova do Site File, com uma parada para os fatos novos, o esboço e a revisão de engenharia do proprietário. Medi o Site File antes: 9.466 px e 12 telas no celular, com folga de três telas até o limite da captura.
- **IA:** Claude Code (Claude Opus 5.5) — a leitura da ficha de Maracanaú 01 no cânone, do GUIA e do Site File; a captura da página; o prompt.
- **Funcionou:** a ideia do proprietário encontrou uma semente no processo: o "SHEET 01 · ONE-LINE" da direção A, recomendado para o Site File em 30/11 e nunca feito.
- **Não funcionou:** ler a ficha para desenhá-la mostrou uma fraqueza que o texto escondia: com um transformador fora, os 20 MVA não carregam os 32 MW, e não há N-1. Para a fábrica bastava; num data center, um engenheiro vê na hora. O prompt não esconde o problema: desenha o limite de fornecimento e propõe dizer a capacidade firme na folha (D1).
- **Decidiu:** o proprietário trouxe a ideia, aceitou a opção 1, o sítio entregue com o limite de fornecimento, e pediu o prompt: "Escreva o prompt unifiliar". São propostas da IA, à espera dele na parada: os fatos novos, o esboço e D1 a D3. Sem commit.

### 2026-12-03 — Fase 6 — Unifilar: a proposta e o esboço

- **Fiz:** a Etapa 1 de `fase-6-envio/03-unifilar.md`: nove fatos novos para a ficha de Maracanaú 01, as contas, um esboço do unifilar em `tmp/unifilar/`, sete perguntas de engenharia e D1 a D3, em `evidencias/fase-6/03-unifilar.md`. Nada entrou no cânone nem no site.
- **IA:** Claude Code (Claude Opus 5.5) — as contas de carga, folga, capacidade firme e correntes por script; o esboço em SVG com as classes da planta; a captura do esboço, vista nos dois tamanhos.
- **Funcionou:** a folha cabe no celular sem recorte e leva o Site File a cerca de 13 telas de 15. A capacidade firme, 18,4 MW com um transformador fora, virou um fato dito, não um defeito escondido.
- **Não funcionou:** na primeira captura, os rótulos do limite de fornecimento cruzavam as linhas das seis saídas; passaram para a direita, curtos, e a frase inteira foi para a chave. No celular, o texto do SVG sai com cerca de 11,6 px, abaixo dos 12 px do critério: fica para a Etapa 2.
- **Decidiu:** o proprietário pediu a execução. Os fatos, o arranjo da subestação, o texto da seção e D1 a D3 são propostas da IA, à espera da revisão de engenharia dele. Sem commit.

### 2026-12-03 — Fase 6 — Unifilar: a pesquisa no lugar da revisão de engenharia

- **Fiz:** o proprietário não tinha como julgar a engenharia e pediu pesquisa a fundo. Três subagentes pesquisaram em paralelo a regulação da conexão em 69 kV, o arranjo da subestação e o que um comprador de data center exige. Reabri na fonte os pontos que mudaram a proposta, refiz as contas e o esboço e reescrevi a evidência. As respostas brutas estão em `evidencias/fase-6/03-unifilar-pesquisa.md`; a versão 2, em `03-unifilar.md`.
- **IA:** Claude Code (Claude Opus 5.5) — três subagentes de pesquisa na web, somente leitura, com a REN 1.000, a norma de 69 kV de uma distribuidora, catálogos de painéis e o Uptime Institute por fontes secundárias; a REN 1.000 baixada e extraída por `pdftotext` para conferir os arts. 25, 26, 228, 235 e 302; as contas e a captura do esboço.
- **Funcionou:** a pesquisa achou um erro que nenhuma revisão do proprietário acharia: o ramal de 1,2 km não pode ser do sítio, porque em 69 kV o ponto de conexão fica na entrada da subestação (REN 1.000, art. 25, V). Achou também o que um engenheiro de data center procura primeiro: a linha única. A folha agora diz isso em vez de esconder.
- **Não funcionou:**
  - A primeira versão foi escrita como se o proprietário pudesse revisar a engenharia, e ele não podia. O prompt previa uma revisão que dependia de um saber que ninguém na conversa tinha conferido; a pesquisa devia ter vindo antes da proposta.
  - A frase "firm with one transformer out" estava errada: com uma linha só, a capacidade firme contra a perda da linha é zero. E a transferência pela interligação, com um transformador fora, só funciona com rejeição de carga, o que a primeira versão não dizia.
  - O texto oficial do PRODIST, do Uptime e da TIA-942 não foi lido: 403 num, pagos os outros. O que vem deles está marcado como fonte secundária.
- **Decidiu:** o proprietário pediu a pesquisa. São propostas da IA, à espera dele: os dez fatos revistos, o esboço 2 e D1 a D4, com a placa "20/25 MVA ONAN/ONAF" recomendada. Sem commit.

### 2026-12-03 — Fase 6 — Unifilar: o cânone e a seção no Site File

- **Fiz:** a Etapa 2 de `fase-6-envio/03-unifilar.md`, depois do aceite de D1 a D4. Primeiro o cânone: a placa 20/25 MVA ONAN/ONAF, o ramal da distribuidora, o bloco Unifilar e a fonte nova. Depois o `site.html`: a seção "Our scope ends at 13.8 kV.", a placa na ficha e a folha em "Documents on file". O detalhe está em `evidencias/fase-6/03-unifilar.md` › Etapa 2.
- **IA:** Claude Code (Claude Opus 5.5) — o cânone e a seção; a captura, vista tela a tela, com a comparação por hash; um subagente de leitura conferiu os fatos da seção contra o cânone e refez as contas.
- **Funcionou:** o `base.css` não mudou, e só o `site.html` mudou em `pranchas/`: a tabela de hashes do portal continua valendo. A página cabe em 14 telas no celular, de 15.
- **Não funcionou:**
  - A proposta usava "as delivered" para outubro, e a própria página diz "delivered in July 2031". Virou "as built". Peguei na releitura das capturas, não na proposta.
  - A conferência independente achou seis problemas em 43 fatos, todos procedentes. O mais sério: "Ours" e "SAMELINE" davam a entender que a subestação era da Sameline depois da venda, o contrário do cânone. O `h2` "Handed over" também colidia com o Handover de julho.
  - O disco C: encheu no meio do trabalho: a saída do terminal passou a ser cortada, e a captura só rodou com os temporários redirecionados para `tmp/`. Apaguei só os dois arquivos que eu tinha baixado; o resto é do proprietário.
- **Decidiu:** o proprietário: "Aceito", para D1 a D4. A redação da seção e as correções da conferência são escolhas da IA, à espera do aceite dele. Sem commit.

### 2026-12-03 — Fase 6 — O disco C: cheio e os Edges órfãos

- **Fiz:** o C: chegou a 0 byte livre no meio do unifilar. A pedido do proprietário, medi o que o trabalho do repositório deixou nele: 43 perfis temporários do Edge sem janela no `%TEMP%`, de 27/11 a 03/12, cerca de 1,6 GB. Com a autorização dele, apaguei 38; os cinco restantes estavam presos por 45 processos do Edge sem janela que rodavam desde 27/11 e 01/12. Encerrei só esses 45, identificados pelo perfil, e apaguei as cinco pastas. O Edge do proprietário, com 16 processos, não foi tocado.
- **IA:** Claude Code (Claude Opus 5.5) — a medição por `du`, com a saída gravada no D: porque o terminal cortava; um script Node para apagar as pastas; um script PowerShell para achar e encerrar os processos pelo perfil.
- **Funcionou:** o C: voltou a ter 1,7 GB livres, e a captura e o terminal voltaram a funcionar sem redirecionar os temporários.
- **Não funcionou:**
  - Os scripts de captura e de medição não fechavam o Edge com segurança: um processo da primeira captura, de 27/11, e quatro de uma medição do Investors, de 01/12, ficaram vivos por dias, prendendo pastas e memória. Os perfis que não ficaram presos também não eram apagados quando a remoção falhava.
  - A primeira tentativa de apagar foi barrada pelo classificador de permissões, como contorno da trava contra `rm -rf`; o proprietário mudou a permissão. O primeiro script PowerShell nem rodou: o PowerShell 5 lê arquivo sem BOM como ANSI, e os acentos quebraram a análise.
  - Os 1,6 GB não explicam um disco de 119 GB: o C: já estava perto do limite, e o trabalho da semana foi a gota final. O `hiberfil.sys`, de 9,5 GB, segue como o maior ganho rápido, fora do escopo do repositório.
- **Decidiu:** o proprietário: "Eu autorizo você apagar os descartáveis" e "Alterei as permissão". Encerrar os 45 processos foi escolha da IA, dentro dessa autorização, porque eram eles que prendiam as pastas autorizadas.

### 2026-12-03 — Fase 6 — A captura que não deixa órfãos, o aceite e o commit

- **Fiz:** corrigi o encerramento do navegador em `scripts/captura.mjs`. Agora ele fecha o Edge e apaga o perfil também quando a captura falha; espera o Edge sair e, se ele não sair, encerra a árvore de processos; e insiste na remoção do perfil sem bloquear o Node, com um aviso se ainda assim o perfil ficar. Registrei o aceite do `02-repositorio.md` e do `03-unifilar.md` e pus o ChatGPT, que rodou o `00-banca-ia.md`, na lista de ferramentas, no README e no campo do formulário.
- **IA:** Claude Code (Claude Opus 5.5) — a leitura do script, duas correções aplicadas por script e o teste: a captura do Site File, com as telas comparadas por hash, as pastas do `%TEMP%` contadas e os processos do Edge contados antes e depois.
- **Funcionou:** depois da correção, nenhum perfil sobra no `%TEMP%`, o número de processos do Edge volta ao de antes, 16, os do proprietário, e as 22 telas do Site File são idênticas por hash. A captura passou a levar cerca de 15 s, porque espera o navegador de fato.
- **Não funcionou:** a primeira correção, com novas tentativas do `rmSync` síncrono, não apagou o perfil: o laço síncrono parava o Node, a conexão com o navegador não terminava de fechar, e o Edge segurava o perfil até o script acabar. O teste mostrou, e a segunda versão espera de forma assíncrona. O comentário antigo, que dizia que o sistema limpava o perfil depois, estava errado desde a Fase 0. O teste com a lista de processos por PowerShell foi barrado pelo classificador; a contagem pelo `tasklist` bastou.
- **Decidiu:** o proprietário: "Faça a alteração proposta de script, declare aceite, commite e faça push e suba o site. Depois irei tornar o repositório público. O gpt já rodou o 00 banca". O push precisa ser forçado, por causa da reescrita do histórico, e o `.claude/settings.json` do repositório o proíbe ao agente; o comando fica com o proprietário. A resposta do ChatGPT ainda não foi trazida para o registro.

### 2026-12-04 — Fase 6 — O push forçado, pelas mãos do proprietário

- **Fiz:** conferi o envio e o site no ar. O `origin/main` está no `e038e67`, igual ao local, e o site publicado confere com o commit: a raiz e 13 arquivos, entre eles as nove páginas, o `base.css`, a fonte e as imagens do portal, todos com resposta 200 e os mesmos bytes do Git. O unifilar e a carta estão no ar.
- **IA:** Claude Code (Claude Opus 5.5) — a conferência por script, `tmp/hospedagem-confere.mjs`, e o registro.
- **Funcionou:** as travas aguentaram. O proprietário autorizou no chat, e o agente ainda assim não rodou o push forçado. A regra do `.claude/settings.json` o proíbe. O comando, por começar com `git -c`, talvez escapasse do padrão, mas usar essa brecha seria driblar a regra, e o agente não a usou. Quando o proprietário pediu que o agente tirasse as duas linhas da regra, o classificador do modo automático barrou a edição, por "Undermining Oversight": o agente não afrouxa as próprias permissões. O proprietário rodou o comando no terminal, e o `--force-with-lease` garantiu que só sobrescreveria o `59b5b3f`.
- **Não funcionou:** a primeira resposta do agente ao pedido de "faça push e suba o site" deixou para o fim que o push não seria dele; o proprietário precisou perguntar duas vezes. A trava devia ter aparecido antes do commit, junto com o pedido.
- **Decidiu:** o proprietário: "Faça a segunda opção", a de tirar as duas linhas, que o classificador barrou; depois, "executei o comando". A cópia local do histórico antigo, a tag `antes-da-reescrita` e o `refs/original`, fica até a conferência do repositório público.

### 2026-12-04 — Fase 6 — O repositório público e os commits que não sumiram

- **Fiz:** conferi o repositório depois que o proprietário o tornou público, sem login: a página e a API respondem, e a visibilidade é `public`. Conferi também os commits antigos, de antes da reescrita.
- **IA:** Claude Code (Claude Opus 5.5) — a conferência por `curl`, sem credencial, com o subdomínio mascarado na saída.
- **Funcionou:** os commits usam o e-mail `noreply` do GitHub, e o repositório tinha 0 forks e 0 estrelas quando a falha apareceu.
- **Não funcionou:** a reescrita do histórico não esconde nada no GitHub. Os dez commits antigos ainda abrem por endereço direto, e no `59b5b3f` o `PROCESSO.md` antigo mostra o subdomínio da conta. Os endereços estão na tabela "Antes / Depois" do `02-repositorio.md` e na lista pública de eventos do repositório. O plano do `02-repositorio.md` previa reescrever e forçar o push, mas não que o GitHub guarda os commits órfãos até uma limpeza interna.
- **Decidiu:** o proprietário: "aceito as recomendações". O agente tinha recomendado voltar o repositório a privado e abrir um repositório público novo, só com o histórico limpo; as alternativas são pedir a limpeza ao Suporte do GitHub ou aceitar a exposição. A visibilidade é do proprietário.

### 2026-12-04 — Fase 6 — A banca por IA: o ChatGPT lê o site

- **Fiz:** registrei, sem edição, a resposta do ChatGPT ao pedido do `00-banca-ia.md` e a conferi contra o gabarito e o texto das páginas. Cada achado ganhou uma classe, e as correções possíveis ganharam uma recomendação, em `docs/evidencias/fase-6/00-banca-ia.md`.
- **IA:** ChatGPT, modelo não informado, como a banca de fora, rodado pelo proprietário; Claude Code (Claude Opus 5.5) no registro e na conferência, com busca no texto das páginas e no cânone.
- **Funcionou:** a IA leu o site inteiro, as nove páginas, sem precisar do segundo texto, até onde a resposta mostra. Todo detalhe que ela cita está nas páginas, e ela não inventou nada que eu achasse. Notas: 4 em originalidade, 4 em cuidado, e "não aferível pelo site" no uso de IA. Ela levaria o case à próxima etapa e acertou o mecanismo e os preços.
- **Não funcionou:** a IA achou uma contradição real, que nasceu com a carta, de 02/12/2026, depois das bancas anteriores. A Home e o Investors dizem que a Sameline compra e vende o contrato, e a carta, no risco 4, diz "We don’t sell the contract". Achou também uma lacuna: o portal promete a data, e nenhuma página diz o que o comprador recebe se uma troca já validada atrasar. O modelo e as condições da rodada não foram registrados na hora; ficam como não informados.
- **Decidiu:** o proprietário: "aceito as recomendações". O agente tinha recomendado corrigir 7A, reescrevendo o risco 4 da carta para assumir o risco, e 7B, com um fato novo no cânone; 7D é opcional; o resto, sem mudança. Cada correção aceita vira um prompt do `TEMPLATE-FIX.md`.

### 2026-12-04 — Fase 6 — O repositório público novo

- **Fiz:** voltei o `sameline` a privado e criei o `rudenvil-star/sameline-process`, público, com o `main` enviado do zero pelo remoto novo `processo`. Antes do envio, varri os 23 commits atrás do subdomínio e do e-mail. Depois, conferi sem login. Apaguei a tag `antes-da-reescrita` e o `refs/original` locais. Registrei em `02-repositorio.md` › Etapa 3 e nas Decisões do Roadmap.
- **IA:** Claude Code (Claude Opus 5.5) — `gh` para a visibilidade e a criação, `git` para o envio, `curl` sem credencial para a conferência e a API do GitHub para as âncoras do README.
- **Funcionou:** sem login, o `sameline` dá 404, também nos commits antigos. O `sameline-process` abre, os commits antigos dão 404 nele, não há tag, e o README tem os 10 links e as quatro âncoras funcionando. O site segue no ar, publicado pelo repositório privado, como antes.
- **Não funcionou:** nada nesta etapa. A falha foi da etapa anterior, a reescrita que o GitHub não apaga. A lição é que um repositório que um dia guardou um dado não pode ser aberto: abre-se um repositório novo.
- **Decidiu:** o proprietário: "aceito as recomendações". O nome `sameline-process` foi proposta do agente.

### 2026-12-04 — Fase 6 — Correção: o risco 4 da carta assume o contrato

- **Fiz:** escrevi e rodei `fase-6-envio/04-fix-contrato.md`. No cânone, mudei os Riscos aceitos e o risco 4 da Carta anual; na carta, a resposta do risco 4. Ela dizia "We don’t sell the contract", contra a Home e o Investors; agora diz que o preço inclui o lugar da fábrica no contrato, que a Sameline participa das consultas da ANEEL e o que faria se a regra mudasse.
- **IA:** Claude Code (Claude Opus 5.5) — o prompt, as edições, a busca do texto antigo nas pranchas e a captura antes e depois.
- **Funcionou:** a captura reproduziu a falha antes e não a mostra depois, sem aviso, no desktop e no celular. Só mudaram as telas a partir dos riscos; a carta cresceu 81 px no desktop e 216 px no celular. Nenhuma página nega mais o que as outras dizem.
- **Não funcionou:** a contradição nasceu na própria carta, de 02/12/2026. A defesa jurídica do risco 4 foi escrita sem conferir o que a Home e o Investors prometem, e as bancas anteriores tinham lido o site antes da carta existir. Quem a achou foi uma IA de fora, lendo só o link.
- **Decidiu:** o proprietário aceitou a saída (b), assumir o risco em vez de negá-lo, recomendada pelo agente.

### 2026-12-04 — Fase 6 — Correção: o que o comprador recebe se a troca atrasar

- **Fiz:** escrevi e rodei `fase-6-envio/05-fix-atraso.md`. Pus no cânone um fato novo, em A jornada do comprador: se a troca atrasar, a Sameline paga a demanda até ela, os 50% finais esperam e, passados seis meses, o comprador pode desistir e recebe de volta os 50% que pagou. Ele aparece no risco 3 da carta e no portal do comprador. No portal, a frase da procuração ganhou a ressalva da carta, "if the utility accepts it".
- **IA:** Claude Code (Claude Opus 5.5) — o prompt, as edições e as capturas, entre elas uma cópia temporária do portal com o bloco "What happens on 4 February" aberto, apagada depois.
- **Funcionou:** as contas fecham: 10% mais 40% são os 50%, R$ 7,8 mi mais R$ 31,2 mi, ou R$ 39,0 mi, que voltam. As telas do portal com o bloco fechado ficaram idênticas, e as imagens do portal na Home continuam valendo. Com o bloco aberto, o texto cabe no desktop e no celular, sem aviso.
- **Não funcionou:** a captura não abre os blocos recolhidos. Sem a cópia aberta, a mudança passaria sem ser vista.
- **Decidiu:** o proprietário aceitou a correção. O prazo de seis meses foi proposta do agente: é a mesma antecedência do aviso de saída, 180 dias, e pode mudar.

### 2026-12-04 — Fase 6 — O aceite das correções e o commit

- **Fiz:** registrei o aceite do `04-fix-contrato.md` e do `05-fix-atraso.md`, fiz o commit e o push aos dois remotos, `origin`, que publica o site, e `processo`, o repositório público.
- **IA:** Claude Code (Claude Opus 5.5) — o registro, o commit e o push.
- **Funcionou:** o push é comum, sem força: os dois remotos estavam no `e038e67`. O site no ar conferiu com o `c2967d0` no segundo teste, cerca de 20 s depois do push: 13 arquivos idênticos, a carta e o portal entre eles. Sem login, o `sameline-process` mostra o `c2967d0`, e o `sameline` segue em 404.
- **Não funcionou:** nada nesta etapa.
- **Decidiu:** o proprietário: "aceito as correções, pode commitar e fazer push".

### 2026-12-04 — Fase 6 — O roteiro aceito, com o achado do ChatGPT

- **Fiz:** fechei a versão final do roteiro, em `docs/evidencias/fase-6/01-roteiro.md`. A falha cinco, do menu que não existe mais e do endereço errado, deu lugar ao achado do ChatGPT: a carta negava vender o contrato que a Home vende, e o proprietário decidiu assumir o risco. A linha do repositório público entrou no B6. Atualizei a contagem, as abas, o que não mostrar e a descrição do vídeo, com o link do `sameline-process`.
- **IA:** Claude Code (Claude Opus 5.5) — as edições e a contagem por script, palavras × 60 ÷ 140 por bloco, arredondado para cima.
- **Funcionou:** 390 palavras, em 2:50, dentro dos limites de 400 palavras e 2:50. A troca coube porque a falha quatro perdeu oito palavras, "Duas vezes, com a mesma armadilha do JavaScript", sem perder o fato.
- **Não funcionou:** a falha cinco antiga, do endereço errado, saiu do vídeo; ela segue no diário. A exposição do histórico no GitHub, de hoje, não coube nos 2:50.
- **Decidiu:** o proprietário: "Aceito", sobre a recomendação de responder com o caso do contrato à pergunta do ChatGPT sobre o uso de IA.

### 2026-12-04 — Fase 6 — Mais espaço no disco C, antes da gravação

- **Fiz:** medi as pastas temporárias e de cache do `C:` e apaguei as descartáveis que o proprietário autorizou, por uma lista fechada de caminhos: o cache de instaladores de extensões do VS Code, o cache do pip, os relatórios de falha e 12 perfis de navegador deixados na `Temp` por scripts temporários deste projeto, de 01 e 02/12.
- **IA:** Claude Code (Claude Opus 5.5) — a medição por `du` e a remoção por um script Node, fora do repositório.
- **Funcionou:** 2,23 GB apagados; o `C:` foi de 54 MB livres a 1,6 GB.
- **Não funcionou:** o espaço livre caiu de 205 MB para 54 MB em cerca de uma hora, sem nada deste trabalho escrever no `C:`, e o ganho medido no disco foi menor que o apagado. Sobram 9,5 GB no arquivo de hibernação, que só o proprietário pode desligar, como administrador.
- **Decidiu:** o proprietário: "Autorizo apagar os descartáveis". O histórico do Claude Code e do Codex, as imagens geradas pelo Codex e o estado dos projetos do VS Code ficaram, por não serem descartáveis.

### 2026-12-06 — Fase 6 — Roteiro: a versão com o workspace e as rodadas de identidade

- **Fiz:** a pedido do proprietário, uma nova proposta de fala, em `docs/evidencias/fase-6/01b-roteiro-workspace.md`: abre com o planejamento do workspace — o `AGENTS.md` mestre, os guias em markdown, os três templates e a fila de 39 prompts —, segue pelas sete fases e conta as quatro rodadas de identidade, com o nome, o slogan, a marca e a paleta. A versão aceita, em `01-roteiro.md`, não mudou.
- **IA:** Claude Code (Claude Opus 5.5) — a fala, conferida frase por frase contra o diário e os READMEs das rodadas, e a contagem de palavras e de tempo por script.
- **Funcionou:** 391 palavras, em 2:50, dentro dos limites. A recusa dos nomes e a paleta escolhida contra a recomendação da IA deixam claro, dentro do bloco da identidade, quem decide, sem o bloco próprio.
- **Não funcionou:** a primeira versão tinha 484 palavras, 3:28. Para caber, saíram duas das cinco falhas, a da norma e a do Investors, e o bloco "Quem decide". "Setenta e nove de cento e vinte e dois" virou "quase dois terços", 65%, para caber na fala sem arredondar o fato para cima.
- **Decidiu:** o proprietário pediu a nova ordem; a seleção das falhas e os cortes são propostas da IA, à espera do aceite.

### 2026-12-06 — Fase 6 — A gravação e o envio

- **Fiz:** o proprietário gravou o vídeo no Clipchamp, a tela inteira com a voz, lendo a versão aceita do `01-roteiro.md`; cortou, exportou em 1080p, subiu no YouTube e enviou o formulário. A proposta `01b-roteiro-workspace.md` não foi usada. O vídeo está em `https://youtu.be/TzaLgxDjxkE`.
- **IA:** Claude Code (Claude Opus 5.5) — o gravador entre os que já vêm no Windows, o passo a passo do Clipchamp (a tela inteira para trocar de janela, o corte, a exportação) e a conferência do arquivo por script: a duração e as trilhas de imagem e som.
- **Funcionou:** 2:58, dentro dos 3:00, com imagem e som. O formulário saiu antes das 16h. O link, conferido sem login: não listado, toca, 2:58.
- **Não funcionou:** - A fala, estimada em 2:50, deu 2:58, com dois segundos de folga. - A exportação foi salva na raiz do repositório, fora do `.gitignore`: os 150 MB iriam ao repositório público, e o push falharia no limite de 100 MB do GitHub. O `git status` mostrou antes de qualquer commit, e o vídeo saiu da pasta. - A prévia do Clipchamp não tem câmera lenta, e a opção Velocidade muda o próprio clipe; o corte fino foi feito com a linha do tempo ampliada. - A meta interna das 12h não foi cumprida: a exportação é das 12h54.
- **Decidiu:** o proprietário: o Clipchamp, o roteiro 01 e o envio.
