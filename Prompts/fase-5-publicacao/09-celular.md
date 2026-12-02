# Fase 5 — Conferência em 390×844

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial Pranchas e Revisão de
prancha.

Esta é a entrega da Fase 5 que vem antes da hospedagem. A banca pode abrir o
link no celular (`AGENTS.md` › Pranchas), e a captura já confere o que se mede
sem olhar: rolagem horizontal, link quebrado, recurso que não carregou, erro
de script. Ela não vê o resto: texto cortado ou sobreposto, um número numa
linha e a unidade na seguinte, um rótulo pequeno demais para ler. A revisão
cruzada deixou um caso desses, no For plant owners: "138" no fim de uma linha
e "kV." na seguinte.

Antes de editar, confira `git status`. Outra IA pode estar escrevendo em
`docs/PROCESSO.md`, `docs/ROADMAP.md` ou `Prompts/README.md`: preserve o que
não é seu.

## 2. Tarefa

Olhe as 60 telas de celular das seis páginas, uma a uma, e corrija o que
quebra ou parece descuido. O resto vai para uma lista.

### O que a entrega precisa provar

Que a banca lê cada página inteira no celular sem tropeçar: nada cortado,
nada sobreposto, nenhum número longe da unidade, todo rótulo legível. Serve a
"pensamento e cuidado". Não é a versão mobile refinada, que o Roadmap corta
primeiro (`ROADMAP.md` › Corte de escopo, item 3): é a versão em que nada
quebra.

### Quem roda

Uma IA, numa sessão nova; ela também corrige.

### Pré-condições

- As seis páginas do commit `208a2e6`, antes do portal do cliente, de
  `04-portal-proposta.md` a `08-portal-validacao.md`. A proposta do portal não
  mexe nas páginas e pode correr junto com esta conferência. As correções de
  `base.css` daqui chegam às páginas do portal, e o `08` confere o celular
  delas.
- Se uma página do portal, ou o bloco dele na Home, já tiver entrado, pare: o
  levantamento, as alturas e a contagem de telas precisam ser refeitos antes,
  e a conferência passa a cobrir as páginas novas.

### O ponto de partida

Em 02/12/2026, um subagente de leitura do Claude Code olhou as 60 telas, nas
capturas do commit `208a2e6`. Nada bloqueia a leitura, mas há defeitos que
parecem descuido. Na tabela, "/" marca onde a linha quebra, e "site 09" é
`tmp/capturas/pranchas__site/mobile-09.png`.

| Defeito                                      | Onde                                                                                                                                                                                                                                                                                                                                                                                                                 | Destino previsto                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Número separado da unidade                   | "138 / kV", duas vezes (sell 02 e 03); "69 / kV feeder" (site 09); "6 / GW average" (model 08); "R$ 805 / million" e "R$ 624 / million" (model 06); "R$ 12.3 / million" (sell 06); "R$ 2,044 / per kW" (model 05); "July / 2031" (site 02); "15 / March 2027" (story 06)                                                                                                                                             | erro: `&nbsp;`                                                                   |
| Palavra sozinha na última linha de um título | "Two sides. One / date." (index 04); "Sixteen dates, in / order." (map 03); "Hold a date with / 10%." (map 07); "Same line. New / holder." (site 05); "Both sides of the / date." (site 10); "Two ways to / leave." e "Four steps. One / date." (sell 02 e 03); "From revenue to / result." (model 06); "Four things, one / decade." (model 09); "Where we are / now." e "An engineer and a / financier." (story 05) | erro: `text-wrap: balance` nos `h1` e `h2`, só no bloco de celular de `base.css` |
| Citação com a última palavra sozinha         | "name.”" (index 07 e site 11); "left.”" (site 11 e sell 09); "comes / on.”" (story 01)                                                                                                                                                                                                                                                                                                                               | erro: `text-wrap: pretty` na `.citacao`, só no bloco de celular                  |
| Legenda numerada da planta                   | no item 5, "October 2031" volta para baixo do círculo, fora do alinhamento do texto (site 07). A `.chave` é de `base.css`, e a Home também a usa                                                                                                                                                                                                                                                                     | erro, em `base.css`                                                              |
| A lista de quem tentou competir              | o texto de cada item encosta no fio do item seguinte (model 14)                                                                                                                                                                                                                                                                                                                                                      | erro, se o respiro couber no limite do Investors                                 |
| A fileira 80 · 14 · 8                        | três colunas estreitas, com rótulos de três e quatro linhas (model 07 e 08)                                                                                                                                                                                                                                                                                                                                          | decisão: duas colunas fariam o Investors passar de 15 telas                      |
| Detalhes                                     | o `h1` "Maracanaú / 01" (site 01) e "Sell on / time" (model 01); "Contract / Check" (sell 08); a sigla do estado sozinha na tabela por região, e "First open / date" (map 03); os quadrados de "Site size", de pouco contraste (map 02); as entradas do mesmo ano, sem respiro, na linha do tempo (model 11); o texto do 37.3 em seis linhas ao lado do 50% (model 15)                                               | detalhe: listado, não corrigido                                                  |

O menu em duas linhas, em todas as páginas, é escolha declarada em
`base.css`: não é defeito. O levantamento é um ponto de partida, não a
conferência: as 60 telas são vistas de novo, e o que ele errou é rejeitado com
a razão.

### O script

`tmp/celular.mjs`, sem dependência. Ele reaproveita a conexão com o navegador
de `scripts/captura.mjs`, abre cada página em 390×844 e em 360×800, a largura
do Android mais comum, e lista:

1. **Número separado da unidade:** um número numa linha e, na seguinte, a
   unidade ou o símbolo: R$, US$, %, kV, MW, MVA, GW, kW, km, ha, TWh,
   million, billion, e "per kW" depois de um valor em reais. Vale
   também para mês e ano, como "July / 2031", e para dia e mês, como
   "15 / March". Para achar, percorra os nós de texto, marque cada par com um
   `Range` e compare o topo dos retângulos de `getClientRects()`.
2. **Texto cortado:** elemento com texto cujo conteúdo passa da própria caixa,
   com `scrollWidth` ou `scrollHeight` maior que o `client`, e `overflow` que
   esconde.
3. **Em 360×800, rolagem horizontal:** o mesmo teste da captura.

O script não substitui o olho: toda tela é vista, e todo item que ele lista é
conferido na captura. Rode antes e depois das correções; as duas saídas vão
para a evidência.

### Defeitos e destino

| Defeito                                                                              | Destino                                                           |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| texto cortado ou sobreposto; rótulo que não se lê; bloco quebrado; rolagem em 360 px | **erro**, corrigido nesta tarefa                                  |
| número separado da unidade, do símbolo ou do ano                                     | **erro**, corrigido com `&nbsp;`                                  |
| palavra sozinha na última linha de um título ou de uma citação                       | **erro**, corrigido com `text-wrap`, só no celular                |
| texto desalinhado ou colado num fio, dentro de um bloco que já existe                | **erro**, corrigido com CSS, sem mudar o bloco                    |
| espaçamento irregular, polimento                                                     | **detalhe**, listado e não corrigido                              |
| correção que muda palavra, fato, bloco, ordem, número de colunas ou composição       | **decisão**, ao proprietário, com alternativas e uma recomendação |
| falso positivo do levantamento ou do script, ou fora do escopo                       | **rejeitado**, com a razão                                        |

- A correção vai na página quando o defeito é dela, no bloco
  `@media (max-width: 860px)` dela. Vai em `base.css` quando é de um
  componente; aí as seis páginas são recapturadas.
- O `&nbsp;` entra no HTML, entre o número e a unidade, como as páginas já
  fazem entre o símbolo e o número em `R$&nbsp;800`.
- O que a emulação não mostra: o Safari do iPhone aumenta o texto quando o
  celular gira, salvo se a página pedir que não. `base.css` ganha
  `-webkit-text-size-adjust: 100%` e `text-size-adjust: 100%` na raiz. É a
  única mudança sem defeito visto na captura.

### Limites

- **O desktop não muda.** As alturas em 1440×900 ficam iguais às de hoje:
  index 4064, map 4103, site 5393, sell 4630, model 8099, story 3921. Se um
  `&nbsp;` corrigir também uma quebra no desktop, a mudança é declarada.
- **O celular quase não muda.** As alturas de hoje, em 390×844: index 6258,
  map 7055, site 9466, sell 7518, model 12622, story 5299. Cada mudança de
  altura é explicada na evidência.
- **O Investors cabe em 15 telas:** no máximo 12660 px no celular. A captura
  só grava as 15 primeiras, e ele está a 38 px do limite. Ali, cada correção é
  medida; se a soma passar do limite, a de menor peso vira detalhe.
- **O `text-wrap` fica no celular.** No bloco `@media (max-width: 860px)` de
  `base.css`, ele não mexe no desktop. Depois dele, cada título e cada citação
  da tabela é visto de novo na captura.
- **Nenhuma palavra muda.** Entram `&nbsp;`, a `.junto` e CSS. Se uma correção
  pedir trocar uma palavra, é decisão.

### Tempo

No máximo 1h30. Se não couber, nesta ordem: o que é erro de corte,
sobreposição ou leitura; o número separado da unidade; o resto. A evidência
diz o que ficou de fora.

### Entregáveis

- As páginas e, se preciso, `base.css`, corrigidos.
- `../../docs/evidencias/fase-5/09-celular.md`, com até 500 palavras fora das
  tabelas:
  1. cabeçalho: a IA e o modelo, a data, o commit lido;
  2. por página, as telas vistas e o veredito;
  3. os defeitos, um por linha, com a tela, a severidade, o destino e a
     correção;
  4. a saída do script, antes e depois;
  5. as alturas antes e depois, em desktop e celular;
  6. as decisões para o proprietário, se houver.
- `../../docs/ROADMAP.md`: a próxima ação.
- `../../Prompts/README.md`: este prompt em `entregue`.
- `../../docs/PROCESSO.md`: a entrada no diário e a linha da ferramenta em
  Ferramentas de IA usadas.

### Critérios de aceite

1. As 60 telas de celular foram vistas, e cada página tem um veredito.
2. Nenhum erro sobra: cada um está corrigido, ou virou decisão com a razão.
3. Depois das correções, o script não acha número separado da unidade em
   390×844, nem rolagem ou texto cortado em 360×800; o que sobrar tem razão
   escrita.
4. A captura das seis páginas não tem aviso; as alturas do desktop são as de
   hoje; o Investors cabe em 15 telas.
5. Nenhuma palavra, fato, bloco ou ordem mudou sem o aceite do proprietário.

### Validação

- Antes de corrigir, rode `node scripts/captura.mjs` com as seis páginas na
  mesma chamada e copie `tmp/capturas/` para `tmp/celular/antes/`: a captura
  sobrescreve as telas.
- Depois, rode de novo e compare as telas de celular corrigidas com as de
  antes. Olhe também as telas do desktop das páginas mexidas.
- `node tmp/celular.mjs`, antes e depois.
- A lista de `AGENTS.md` › Revisão de prancha, para cada página mexida.

## 3. Restrições

- Fora do escopo:
  - a hospedagem, o favicon e a prévia do link, que têm prompt próprio;
  - o celular de verdade, que vem com o link, na hospedagem;
  - o prompt dos valores, `03-valores.md`;
  - o conteúdo, a voz e o cânone;
  - outros tamanhos: paisagem, tablet, telas acima de 390 px.
- Não redesenhe nenhum bloco. Se um defeito pedir mudar o layout de um bloco
  no celular, pare e descreva o caso como decisão.
- Sem token novo. Se for inevitável, vai para `base.css` e é declarado no
  handoff.
- Sem dependência. JavaScript nas pranchas: nenhum.
- `scripts/captura.mjs` não muda; o script desta entrega fica em `tmp/`.
- Não edite evidência de outra entrega.
- Não faça commit.

## 4. Referências

- `../../AGENTS.md` › Pranchas e Revisão de prancha.
- `../../pranchas/GUIA.md` › Tipografia, Componentes (`.junto`,
  `.calendario`) e A planta de situação (`.recorte`).
- `../../pranchas/base.css`: o bloco `@media (max-width: 860px)`.
- `../../scripts/captura.mjs`: a conexão com o navegador e o teste da rolagem
  horizontal.
- `../../docs/ROADMAP.md` › Fase 5 e Corte de escopo.
