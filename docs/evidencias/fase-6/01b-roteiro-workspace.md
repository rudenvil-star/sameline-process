# Fase 6 — O roteiro, versão com o workspace e as rodadas de identidade

Proposta de 06/12/2026, a pedido do proprietário, sobre a versão final de
`01-roteiro.md`, aceita em 04/12/2026. **Estado: proposta não usada.** A
gravação de 06/12/2026 seguiu a versão aceita, e este arquivo não a muda.

O pedido, palavra por palavra:

> A partir do roteiro previsto, traga o que poderia ser as falas, por blocos.
> Eu quero começar descrevendo como foi o planejamento e a organização do
> Workspace, utilizando os artigos guias .md e os templates de prompts para
> gerar filas. Depois, vem a sequencia de fases, com a iteração de pranchas
> para style, nome, logomarca e paleta de cores.

## O que muda em relação à versão aceita

- **Entra:** o planejamento do workspace, com o `AGENTS.md` mestre, os guias
  em markdown, os três templates e a fila de prompts; a sequência das sete
  fases; as quatro rodadas de identidade, com o nome, o slogan, a marca e a
  paleta.
- **Sai, para caber em 2:50:** duas das cinco falhas, a da norma lida numa
  cópia de terceiro e a do script que embaralhou o Investors; a frase "Nenhuma
  saiu do mapa: a única ideia sobre pessoas juntas veio de mim"; o bloco
  "Quem decide", com a recusa dos valores e a lima no brilho do mapa.
- **Quem decide** passa para dentro do B4: os nomes recusados, as misturas
  pedidas e a paleta escolhida contra a recomendação da IA.
- **Fica igual:** a abertura, as três falhas que seguem, o fecho e todo o
  resto de `01-roteiro.md`: os campos do formulário, a descrição do vídeo e o
  plano de gravação, exceto as abas abaixo.

## A fala, para ler em voz alta

Uma frase por linha. Os números vão por extenso; os nomes das páginas ficam
em inglês, como estão na tela.

### B1 · 0:00–0:20 · Abertura

Tela: a Home no ar, do topo até a faixa.

```text
Esta é a Sameline, uma empresa fictícia de 2035.
Ela compra, anos antes, o contrato de conexão de uma fábrica que vai sair.
E o entrega, na data marcada, a data centers.
Este é o processo de uma semana, com o Claude Code e o Codex.
```

Fonte: `EMPRESA.md` › Em uma frase; o B1 aceito, sem mudança.

### B2 · 0:20–0:55 · O planejamento e o workspace

Tela: `AGENTS.md`, do topo até O cânone; as pastas `docs/` e `Prompts/`;
`Prompts/TEMPLATE-PRANCHA.md`, com as seções Âncora, Tarefa, Restrições e
Referências; `Prompts/README.md` › Fila; a captura rodando num terminal sem
caminho pessoal, e `tmp/capturas/`.

```text
Antes da ideia, planejei o workspace, para registrar tudo.
Um arquivo mestre, o AGENTS.md, rege as duas IAs.
Guias em markdown dividem o resto: roadmap, ideias, diário e o cânone, com todo fato da empresa.
Cada tarefa vira um prompt, a partir de três templates: exploração, prancha e correção.
Os prompts formam uma fila, de rascunho a aceito: trinta e nove.
Um prompt, uma entrega, uma entrada no diário.
E um script fotografa cada página, no computador e no celular.
```

Fonte: M1, `PROCESSO.md`, 27/11, "Ordem do trabalho e base do workspace": a
ordem "base antes da ideia", decisão do proprietário. `Prompts/README.md`: os
três templates, os estados da fila e os 39 prompts, contados por script nas
pastas e na tabela.

### B3 · 0:55–1:23 · As fases e a ideia

Tela: `ROADMAP.md`, a tabela das fases; `IDEIAS.md` › Divergência entre IAs,
o item Última Órbita; `evidencias/fase-2/01-conexao.md`, o veredito.

```text
O roadmap tem sete fases: base, ideia, cânone, identidade, pranchas, publicação e envio.
Na ideia, as duas IAs receberam o mesmo mapa de tendências: vinte e cinco ideias cada.
O Codex achou um concorrente real da favorita do Claude, e a recomendação mudou.
Escolhi uma ideia do Claude que dependia do contrato mudar de dono.
No mesmo dia, a IA achou a norma que permite.
```

Fonte: `ROADMAP.md`, fases 0 a 6; M2, 28/11; M4 e M5, 29/11.

### B4 · 1:23–2:08 · A identidade, em rodadas

Tela: o `index.html` de comparação de `evidencias/fase-3/rodada-1/`, depois
`rodada-2/`, `rodada-3/` e `rodada-4/`; a marca ampliada na Home;
`pranchas/GUIA.md`.

```text
A identidade saiu em quatro rodadas, com três versões da mesma Home.
Na primeira, recusei os três nomes e pedi verde.
Na segunda, quase dois terços dos nomes testados já estavam ocupados como endereço.
Escolhi Sameline, com o slogan de outra versão: Your power has a date.
A marca desenha o mecanismo: a linha da rede, o ramal e o sítio, na cor da data.
Na terceira, juntei a composição de uma à paleta de outra: pinho e lima.
A IA desaconselhou a lima: moda de startup, e some no fundo claro.
A quarta resolveu com um contorno, e virou o guia de estilo.
```

Fonte, frase por frase, no README de cada rodada e no diário:

| Frase                                  | O registro                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| quatro rodadas, três versões, mesma Home | `ROADMAP.md` › Fase 3; `PROCESSO.md`, 30/11, "Prompt da identidade, em rodadas"                                                  |
| recusei os três nomes e pedi verde     | `rodada-1/README.md` › Retorno do proprietário: "Os tres nomes, nao gostei de nenhum… tente usar paletas para o esverdeado"           |
| quase dois terços ocupados             | `PROCESSO.md`, 30/11, rodada 2: 79 de 122 nomes sondados no `pages.dev` estavam ocupados, 65%                                        |
| Sameline, com o slogan de outra versão | `rodada-2/README.md` › Retorno: "O nome Sameline é o melhor; o slogan Your Power hás a date é o melhor"                              |
| a marca                                | `rodada-2/README.md` › A · Sameline › Marca: a linha da rede, o ramal e o sítio, um quadrado na cor da data                          |
| a composição de uma à paleta de outra  | `rodada-3/README.md` › Retorno: "B é a melhor, mas seria melhor com as paletas de cores de C"                                         |
| a IA desaconselhou a lima              | recomendações das rodadas 2 e 3: "moda de startup em 2025 e 2026"; `rodada-4/README.md`: lima sobre Bone, 1,33:1                    |
| o contorno, e virou o guia de estilo   | `rodada-4/README.md` › A regra do contorno e Retorno: "B é a escolhida"; `PROCESSO.md`, 01/12, "Prompt 02"                          |

### B5 · 2:08–2:38 · O que não funcionou

Tela: a entrada de 29/11 no diário; a Story no ar e a entrada de 01/12;
`evidencias/fase-6/00-banca-ia.md`, o achado 7A; a carta, no risco 4.

```text
Agora, as falhas.
Um: numa versão "melhorada", a IA trocou o mecanismo da minha ideia; só eu percebi, e voltei à minha.
Dois: na Story, uma conferência achou sete acréscimos fora do cânone; ao corrigir, a IA escreveu um oitavo, também pego.
Três: dei só o link ao ChatGPT, como avaliador.
Ele achou a carta negando vender o contrato que a Home vende; assumi o risco, em vez de negá-lo.
```

Fonte: M3, 29/11; M6, 01/12; a falha cinco da versão aceita, de 04/12.

### B6 · 2:38–2:50 · Fecho

Tela: `evidencias/fase-5/02-revisao-cruzada.md`, a frase dos 464 trechos; a
Home para fechar.

```text
Antes de publicar, um script ligou quatrocentos e sessenta e quatro números ao cânone.
Nenhum divergiu.
O repositório, com prompts, fila e diário, está na descrição.
```

Fonte: M7, 02/12; a linha do repositório, como na versão aceita.

## A contagem

Pelo mesmo método de `01-roteiro.md`: palavra é o que fica entre espaços, e
número conta como uma; o tempo de cada bloco é palavras × 60 ÷ 140,
arredondado para cima.

| Bloco | Frases | Palavras | Segundos | Janela    |
| ----- | ------ | -------- | -------- | --------- |
| B1    | 4      | 46       | 20       | 0:00–0:20 |
| B2    | 7      | 80       | 35       | 0:20–0:55 |
| B3    | 5      | 65       | 28       | 0:55–1:23 |
| B4    | 8      | 104      | 45       | 1:23–2:08 |
| B5    | 5      | 70       | 30       | 2:08–2:38 |
| B6    | 3      | 26       | 12       | 2:38–2:50 |
| Total | 32     | 391      | 170      | até 2:50  |

Dentro dos limites de `Prompts/fase-6-envio/01-roteiro.md`: até 400 palavras
e até 2:50. Se o ensaio passar de 2:55, a primeira frase a sair é "Um prompt,
uma entrega, uma entrada no diário.", cerca de três segundos.

## Trocas possíveis

Do mesmo tamanho, sem refazer a conta:

- **A norma no lugar da falha "Dois":** "Dois: a IA leu a norma numa cópia de
  terceiro, sem uma frase, até eu salvar o texto oficial à mão." Fonte: M7,
  02/12.
- **A lima no brilho do mapa**, de M12, entra só se sair uma frase do B4: ela
  repete o ponto de "A IA desaconselhou a lima".

## As abas, para o plano de gravação

Só os blocos que mudam; o resto segue a tabela de `01-roteiro.md` › O plano
de gravação.

| Bloco | Aba ou arquivo                                                                                                                                       |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| B2    | `AGENTS.md`; a árvore de `docs/` e `Prompts/`; `Prompts/TEMPLATE-PRANCHA.md`; `Prompts/README.md` › Fila; terminal na raiz; `tmp/capturas/`        |
| B3    | `docs/ROADMAP.md`, a tabela das fases; `docs/IDEIAS.md` › Divergência entre IAs; `docs/evidencias/fase-2/01-conexao.md`                           |
| B4    | `docs/evidencias/fase-3/rodada-1/index.html` a `rodada-4/index.html`; `https://sameline.pages.dev/`, a marca; `pranchas/GUIA.md`                  |
| B5    | `docs/PROCESSO.md` nas entradas de 29/11 e 01/12; `https://sameline.pages.dev/story`; `docs/evidencias/fase-6/00-banca-ia.md`, 7A; `https://sameline.pages.dev/letter`, o risco 4 |

## Para o aceite

Se o proprietário aceitar, esta fala passa a ser a versão final: a seção A
versão final, para ler em voz alta, de `01-roteiro.md`, e a tabela de abas
do plano de gravação recebem este texto, com uma entrada no diário. Sem
commit nem push sem autorização.
