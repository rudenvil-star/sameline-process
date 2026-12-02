# Fase 5 — Movimento de energia no site

Rodada de exploração do prompt `Prompts/fase-5-publicacao/12-movimento.md`,
em 02/12/2026, com Claude Code (Claude Opus 5.5). O site não foi tocado: os
protótipos são cópias das pranchas em `tmp/movimento/`, fora do Git.

## A resposta curta

O movimento que faz a Sameline parecer viva não é brilho: é **a mesma linha
levando energia a um novo titular**. Um trecho mais grosso da própria linha
corre da rede pelo ramal até a carga, uma vez, quando a planta entra na tela.
Ele chega à fábrica; na data, chega o galpão; e o mesmo pulso, pela mesma
linha, chega ao galpão. É a promessa do cânone em movimento — "a mesma
demanda, outro titular" (`EMPRESA.md` › Produto) — e nenhuma lima aparece
onde ela já não estava.

Recomendo **R1 e R3**, que são o mesmo componente em duas páginas, e o R2
só se sobrar tempo, com um ajuste.

## O que foi estudado

### As sementes do proprietário

1. **How it works, a planta da Home.** Vale a pena, com duas mudanças de
   técnica: o pulso não brilha, engrossa; e não desenha a linha, corre por
   ela. Virou o R1.
2. **Capacity Map, o arco luminoso pulsando nos quadrados.** Do jeito da
   semente, não recomendo: um halo pulsando em laço sobre pontos de um mapa
   é o "ping" de radar, o clichê mais visto de painel ao vivo; a lima viraria
   brilho, e não data; e o laço disputaria a atenção com a tabela ao lado. O
   que o mapa tem de verdadeiro para mostrar é o título da página, "Find a
   site by date": cada sítio tem um mês de entrega. Virou o R2, uma
   varredura das datas, que roda uma vez.
3. **Outros candidatos.** As duas plantas do Site File, antes e depois,
   viraram o R3: a seção já se chama "Same line. New holder.". O cartão da
   data, os números do Investors e a próxima etapa do portal ficaram fora;
   o porquê está na lista abaixo.

### Descartadas, e por quê

| Ideia                                                          | Por que não                                                                                                                                                                                         |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Halo pulsando em laço nos quadrados do mapa                    | O ping de radar; a lima vira brilho; o laço disputa com a tabela; repete o que a legenda já diz, aberto ou validado.                                                                                |
| Brilho, neon, partículas, `drop-shadow` ou `blur` nas linhas   | É o "energia do futuro" que a banca já viu cem vezes; filtro custa caro no celular.                                                                                                                 |
| Desenhar a linha surgindo (`stroke-dashoffset` de traçado)     | Mente: sugere obra, uma conexão nova. A tese da Sameline é que a conexão já existe e só muda de titular.                                                                                            |
| Pulso em laço contínuo na planta                               | Fica ao lado das paradas da jornada, que são a leitura da seção; uma vez basta para contar.                                                                                                         |
| Movimento preso à rolagem (`animation-timeline: view()`)       | Amarra a história à velocidade do dedo; só chegou ao Firefox na versão 159, de 27/10/2026, e ao Safari na 26, de 15/09/2025: iPhone sem iOS 26 fica parado. Não ganha nada sobre o gatilho simples. |
| Um ponto correndo pela linha (`offset-path`)                   | Funcionaria (Safari 16 em diante), mas um ponto lê como peça ou trem e pede outro elemento e outra cor; o trecho grosso é a própria linha.                                                           |
| SMIL (`<animateMotion>`)                                       | Ignora o bloco `prefers-reduced-motion` do `base.css`: quebraria a regra de acessibilidade do GUIA.                                                                                                 |
| Números do Investors contando de zero                          | O clichê número um de site de startup; os números são o argumento e pedem leitura, não espetáculo.                                                                                                  |
| Contagem regressiva no cartão da data                          | O site está em dezembro de 2035; um relógio de verdade contaria a partir de 2026 e quebraria a ficção. Pede JavaScript e é clichê.                                                                  |
| Movimento na próxima etapa do portal                           | Na Home, o portal é uma imagem PNG: o movimento não chegaria lá. Indicador de "pendente" é interface, não energia.                                                                                  |
| A fábrica apagando na planta da Home                           | O desenho parado mostra as duas, com "Plant, until handover" na chave; terminar sem a fábrica daria um fim diferente do parado.                                                                     |
| Só as duas datas confirmadas pulsando no mapa                  | Verdadeiro, mas é o mesmo ping em escala menor.                                                                                                                                                     |
| A linha de meses do topo enchendo até a data                   | Verdadeira, mas fala de tempo, não de energia, e seria um segundo movimento na página. Fica de reserva.                                                                                             |

## As recomendadas

A técnica é a mesma nas três: animação CSS de `stroke-dashoffset` e de
`opacity` em SVG, e um script de cerca de dez linhas, com
`IntersectionObserver`, que marca a figura quando ela entra na tela. Sem
biblioteca. Sem script ou com movimento reduzido, nada muda.

### R1 — Home: a mesma linha, um novo titular (semente 1)

| Campo       | O quê                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Onde        | `pranchas/index.html`, a `figure.sitio` da seção `h-lados`, no `svg` de `planta-t`: três caminhos novos por cima de `.p-rede` (de x 60 a 300), do primeiro `.p-ramal` e do segundo; um véu `.pz-carga` sobre `.p-fabrica`; o `.p-galpao` entra na data. As regras iriam para o `base.css`, junto da planta.                                                                                                                                                                                                              |
| O que conta | A promessa: a mesma demanda, outro titular (`EMPRESA.md` › Produto, REN 1.000, art. 139, I). O pulso chega à fábrica; na data, o galpão chega; o mesmo pulso, pela mesma linha, chega ao galpão. A rede, o ramal e a subestação não mudam.                                                                                                                                                                                                                                                                            |
| Como        | O pulso é um trecho mais grosso da própria linha, na cor dela: Bone, com 14 de espessura, sobre a rede, que tem 6; lima, com 20, sobre o ramal, que tem 8. Corre a 260 unidades do `viewBox` por segundo, some dentro da subestação e sai pelo outro lado. A carga acusa a chegada: a fábrica clareia um pouco, em Fern, e o preenchimento do galpão sobe de 0,16 para 0,4 e volta. Roda uma vez, por cerca de 7 s, quando 60% da figura está na tela. Sem `fill-mode` no fim: acabou, valem as regras de hoje. |
| Parado      | O desenho de hoje, idêntico byte a byte: figura e página inteira, em 1440 e em 390 (`quadros/relatorio.json`).                                                                                                                                                                                                                                                                                                                                                                                                          |
| Riscos      | **Lima:** nenhuma nova; o pulso só engrossa o ramal, que já é lima, e o galpão lima chega na data. **Tempo comprimido:** entre a data e o galpão ligado há a obra, de 18 a 24 meses (`EMPRESA.md` › A jornada do comprador); o desenho parado já comprime, mas o movimento deixa isso visível. **Celular:** o `.recorte` esconde quase toda a corrida na rede; na implementação, o pulso começa em x 150. **Leitura:** roda uma vez, ao lado das paradas, e não volta. **Desempenho:** seis caminhos; desprezível. **Safari:** técnica básica, ver Compatibilidade. |
| Custo       | 1h a 1h15: regras no `base.css`, três caminhos e o script na Home, uma linha no GUIA › A planta de situação, recaptura da Home, conferência do parado contra a captura de antes e diário.                                                                                                                                                                                                                                                                                                                               |
| Contra o clichê | Plano, sem brilho nem cor nova: é a linha do desenho técnico que pulsa, como pressão num cano. Conta uma transação, e não "energia" em geral.                                                                                                                                                                                                                                                                                                                                                                          |

Protótipo: `tmp/movimento/r1-home-planta.html`.

### R3 — Site File: antes e depois, o mesmo pulso

| Campo       | O quê                                                                                                                                                                                                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Onde        | `pranchas/site.html`, a `figure.sitio.dupla` da seção `h-antes` ("Same line. New holder."): os mesmos três caminhos em cada um dos dois `svg`, `antes-t` e `depois-t`, e o véu sobre a `.p-fabrica` do antes.                                                                                             |
| O que conta | Maracanaú 01: a Fiação Jacaúna é titular até julho de 2031; a Carnaúba Compute, desde então, e o galpão ligou em janeiro de 2033 (`EMPRESA.md` › Um sítio completo: Maracanaú 01). O pulso chega à fiação no antes; depois, pela mesma linha, chega ao galpão. A legenda do depois já diz quando o galpão ligou. |
| Como        | O componente do R1, sem o galpão entrando: no antes, o pulso chega à fiação, que acusa a chegada; 0,9 s depois, no depois, corre o mesmo caminho e chega ao galpão. Cerca de 6,5 s, uma vez, quando metade da figura está na tela. No celular, as duas plantas cabem juntas em 844 px.                    |
| Parado      | O desenho de hoje, idêntico byte a byte, em 1440 e em 390.                                                                                                                                                                                                                                                  |
| Riscos      | Os mesmos do R1, sem o tempo comprimido: aqui cada planta é um momento, com a data escrita. Repetir o movimento da Home pode parecer repetição; eu leio como linguagem: a planta é o elemento da marca (GUIA › A planta de situação).                                                                        |
| Custo       | 30 a 40 min depois do R1: os caminhos e a classe de cada planta em `site.html`, recaptura do Site File e diário. Sozinho, sem o R1: 1h.                                                                                                                                                                      |
| Contra o clichê | O mesmo do R1; e é o mais literal dos três: a seção já se chama "Same line. New holder.".                                                                                                                                                                                                                  |

Protótipo: `tmp/movimento/r3-site-antes-depois.html`.

### R2 — Capacity Map: os sítios pela data (semente 2, refeita)

| Campo       | O quê                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Onde        | `pranchas/map.html`, a `figure.mapa`, no `svg` de `mapa-t`: um quadrado `.md` sobre cada um dos 16 sítios, no fim do bloco `mapa:inicio`–`mapa:fim`, e o mês escrito no alto, à direita, sobre o mar.                                                                                                                                                                                                                                                  |
| O que conta | "Sixteen running plants will hand over their grid connections between 2036 and 2038": cada sítio, no mês da sua entrega, vira o quadrado da data, de fevereiro de 2036 (Maracanaú 02) a outubro de 2038 (Sorocaba 02), com o mês escrito (`EMPRESA.md` › Sítios em Bridge Lease no fim de 2035).                                                                                                                                                       |
| Como        | Animação de opacidade, com atraso proporcional ao mês: 0,26 s por mês, cerca de 10 s ao todo, uma vez, quando metade do mapa está na tela. O quadrado da data é lima cheio, como o da marca; o mês é Bone, com o quadrado lima antes, como o `.dia`. No protótipo, os quadrados estão no HTML, com o mês em `--mes`.                                                                                                                                       |
| Parado      | O mapa de hoje, idêntico byte a byte, em 1440 e em 390; o fim do movimento também é idêntico.                                                                                                                                                                                                                                                                                                                                                         |
| Riscos      | **Movimentado:** 16 acontecimentos em 10 s, até três quadrados lima ao mesmo tempo, e o olho salta de região em região; enquanto um apaga, o mês escrito já é o do seguinte. O ajuste é uma data por vez: cada quadrado fica lima só até o próximo mês, e os meses vizinhos (13 e 14, 16 e 17, 21 e 22) ganham um tempo mínimo. **Lima:** o aberto e o validado ficam lima do mesmo jeito, porque os dois têm data, que é o que a lima marca; a diferença de estado continua no desenho de cada um. A semente pedia que o aberto não pulsasse como o validado; é a decisão D2. **Lima nova no mapa:** só em movimento; o GUIA ganharia uma linha. |
| Custo       | 1h30 a 2h: o mês de cada sítio no bloco do mapa, à mão, porque o gerador do mapa não está no repositório; o ajuste de uma data por vez; o script; recaptura do Capacity Map; uma linha no GUIA; diário.                                                                                                                                                                                                                                                       |
| Contra o clichê | Não é radar: nada se expande nem brilha; quadrados planos trocam de cor na ordem do calendário, como um quadro de horários. Mostra o produto, que é a data.                                                                                                                                                                                                                                                                                             |

Protótipo: `tmp/movimento/r2-mapa-datas.html`.

## Os protótipos

Abrem com duplo clique. Cada um é a prancha real com um `<base>` que aponta
para `pranchas/`, o bloco de movimento e uma barra de protótipo, que não vai
para o site, com "Ir ao movimento" e "Repetir". Se o Windows estiver com os
efeitos de animação desligados (Configurações › Acessibilidade › Efeitos
visuais), o navegador pede movimento reduzido, e o protótipo mostra o estado
parado e avisa.

- `tmp/movimento/monta.mjs` monta os três a partir das pranchas;
  `node tmp/movimento/monta.mjs` os refaz.
- `tmp/movimento/quadros.mjs` prova o movimento:
  `node tmp/movimento/quadros.mjs`.

## A prova do movimento

O `quadros.mjs` abre cada protótipo no Edge, sem movimento reduzido, leva a
figura à tela, espera o gatilho, congela as animações pela Web Animations
API e fotografa os instantes pedidos. As folhas de contato estão em
`tmp/movimento/quadros/folha-<protótipo>-<desktop|mobile>.png`, e cada
quadro solto, ao lado.

| Protótipo | Gatilho | Animações | Parado = site (figura e página) | Fim = parado              |
| --------- | ------- | --------- | ------------------------------- | ------------------------- |
| R1        | sim     | 9         | sim, nos dois tamanhos          | não, só no antisserrilhado |
| R2        | sim     | 32        | sim, nos dois tamanhos          | sim                       |
| R3        | sim     | 8         | sim, nos dois tamanhos          | não, só no antisserrilhado |

Sem erro de script em nenhum. Nas duas plantas, o fim difere do parado em
0,1% dos pixels, com até 51 de diferença num canal, também deixando rodar em
tempo real, sem congelar. A imagem da diferença,
`tmp/movimento/quadros/diferenca-r1-desktop.png`, mostra só bordas: o X da
subestação, os círculos dos marcadores e um trecho das curvas. Nenhum
elemento sobra. É o navegador rasterizando de novo o SVG depois de animá-lo.
A captura não é afetada, porque roda com movimento reduzido, e esse estado é
idêntico byte a byte.

As imagens do portal na Home (`pranchas/assets/portal/`) não foram tocadas:
o movimento não as alcança, e `git status` não mostra mudança em
`pranchas/`.

## Compatibilidade

Fonte: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data),
lida em 02/12/2026, com o último commit do repositório na mesma data; cópias
em `tmp/movimento/fontes/`. A versão é a primeira com suporte; Edge segue o
Chrome, e o Safari do iPhone, o do Mac.

| Técnica                              | Chrome | Firefox             | Safari               | Uso        |
| ------------------------------------ | ------ | ------------------- | -------------------- | ---------- |
| `stroke-dashoffset` em CSS           | 1      | 1.5                 | 4                    | R1, R3     |
| `IntersectionObserver`               | 51     | 55                  | 12.1                 | R1, R2, R3 |
| `prefers-reduced-motion`             | 74     | 63                  | 10.1                 | R1, R2, R3 |
| `animation-timeline`                 | 115    | 159, de 27/10/2026  | 26, de 15/09/2025    | descartada |
| `offset-path: path()`                | 64     | 72                  | 16, de 12/09/2022    | descartada |

As três técnicas usadas funcionam em qualquer navegador dos últimos seis
anos. Onde falham, a página fica parada e completa.

## Decisões para o proprietário

**D1 — O que implementar.**

| Opção              | Custo      | Leitura                                                                                  |
| ------------------ | ---------- | ---------------------------------------------------------------------------------------- |
| **R1 + R3**        | 1h30 a 2h  | **Recomendada.** Um componente, duas páginas; conta a tese nos dois lugares em que ela é desenhada. |
| Só R1              | 1h a 1h15  | A Home, que é a página mais vista; o Site File fica como está.                           |
| R1 + R3 + R2       | 3h a 4h    | Só se sobrar tempo depois da pessoa nova, e com o ajuste de uma data por vez.             |
| Nenhum             | 0          | O site está aceito e completo parado; movimento é o primeiro corte do Roadmap.            |

**D2 — Se entrar o R2: o sítio aberto também fica lima na sua data?**
Recomendo que sim: a lima marca a data, e os 16 sítios têm uma; o que
separa aberto de validado continua sendo o desenho do quadrado. A
alternativa é só os quatro validados, que deixa 12 datas do calendário de
fora.

**D3 — Se entrar o R1: o tempo comprimido.** O galpão chega e liga logo
depois da data, sem os 18 a 24 meses de obra. Recomendo aceitar: o desenho
parado já comprime, e a pausa entre o galpão chegar e o segundo pulso
marca a passagem. A alternativa é levar a história só ao R3, em que cada
planta tem a sua data escrita.

Se houver aceite, a implementação vem num prompt novo, como pede o Roadmap.

## Versão 2, com a direção do proprietário

Depois de ver a versão 1 no celular, o proprietário pediu: "R1 e R3 devem
ficar repetindo em loop. Já R2, o que eu pensei é os quadrados pulsantes,
não um a um, talvez com um neon, e sem precisar mostrar a data - apenas um
realce estético". Os protótipos foram refeitos; a versão 1 está em
`tmp/movimento/v1/`.

**O que mudou.**

- **R1 e R3 em laço.** Cada volta começa e termina no desenho de hoje: a
  emenda não aparece, e o movimento passa a ser só CSS, sem script. No R1,
  a volta tem 12 s: o galpão sai, o pulso chega à fábrica, o galpão volta na
  data, o mesmo pulso chega ao galpão, e a figura descansa cerca de 3 s. No
  R3, a volta tem 9 s, e nada some.
- **R2, os sítios brilhando.** Os 16 quadrados brilham juntos, do apagado ao
  pico e de volta, em 4 s, sem data. O brilho é uma cópia desfocada de cada
  quadrado, por baixo dele; o quadrado não muda de tamanho, porque o tamanho
  é o MW. O padrão é Bone; no protótipo, a barra troca para lima, para
  comparar.

**Onde diverge do que está escrito.**

- O brilho em lima fere o GUIA › A regra da lima: "Não é cor de destaque
  genérico". Em Bone, não fere.
- O R2 sem data contraria um critério do prompt 12: "Pulso que só enfeita
  perde para nenhum". O critério é do proprietário, e a direção nova
  prevalece; fica registrado.
- O laço contínuo ao lado das paradas da jornada, na Home, é o risco de
  leitura que o prompt pedia para evitar; o descanso longo no desenho de hoje
  o reduz.
- Em laço, a animação não para. Com a figura fora da tela, o navegador não a
  pinta, mas segue calculando. Se o celular esquentar, a saída é um script
  de poucas linhas que pausa o laço fora da tela.

**A prova.** O estado parado, com movimento reduzido, continua idêntico ao
site byte a byte nos três, na figura e na página inteira, em 1440 e em 390.
O descanso de cada volta é o desenho de hoje a olho, mas não byte a byte: com
o laço rodando, o navegador desenha a figura numa camada animada e troca o
antisserrilhado das letras e das bordas. As imagens da diferença
(`tmp/movimento/quadros/diferenca-r1-desktop.png` e
`diferenca-r2-desktop.png`) mostram só bordas de letras, círculos e do
contorno do galpão; nenhum elemento sobra ou falta.

**Custo revisto.** R1 + R3, sem script: 1h15 a 1h45. R2, um grupo de 16
cópias e um filtro: 45 min a 1h, mais a linha no GUIA se for lima.

**Decisões, revistas.** A D1 continua: o que implementar. A D2 da versão 1
cai, porque o R2 não mostra mais data. A D2 nova é a cor do brilho:
recomendo Bone, que não pede mudar o GUIA; a lima pede uma exceção escrita
em A regra da lima. A D3, o tempo comprimido no R1, continua.

Versão para o celular: os três protótipos autocontidos, publicados numa
página privada no claude.ai, gerados por `tmp/movimento/celular.mjs`.

## Versão 3, o ajuste

O proprietário pediu: "Eu acho que R1/R3 seriam melhor um pouco mais
rápidos; R2 eu prefiro Lima".

- **R1 e R3 mais rápidos.** O pulso passou de 260 para 360 unidades do
  `viewBox` por segundo, e as pausas encurtaram. O R1 dá a volta em 8,9 s,
  com 2 s de descanso; o R3, em 7,1 s, com 1,8 s de descanso. A chegada à
  carga dura 1,1 s, e não 1,4 s.
- **R2 em lima.** A D2 está decidida pelo proprietário: o brilho é lima, e o
  botão de comparação saiu do protótipo. Na implementação, o GUIA ganha uma
  exceção escrita em A regra da lima, como a do sublinhado da navegação: o
  brilho dos sítios no Capacity Map.

O estado parado continua idêntico ao site byte a byte nos três, em 1440 e em
390, sem erro de script. Custos da versão 2 mantidos. Pendentes: a D1, o que
implementar, e a D3, o tempo comprimido no R1.

## Aceite

Em 02/12/2026, o proprietário aceitou: "Aceito pode escrever". Entram os três
movimentos da versão 3, nesta ordem: R1, R3 e R2; o R2 cai primeiro se o
prazo apertar. A D3 fica como recomendada: o tempo comprimido do R1 é
aceito. A implementação é o `Prompts/fase-5-publicacao/14-movimento-site.md`.
