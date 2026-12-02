# Guia de identidade — Sameline

As regras de toda prancha do site. Os valores estão em `base.css`; este guia
diz como usá-los. A escolha e as alternativas recusadas estão em
`docs/evidencias/fase-3/` — não é preciso abri-las para fazer uma prancha.

## Nome e slogan

- **Sameline**, uma palavra, S maiúsculo no texto corrido. No logotipo, em
  caixa baixa: `sameline`.
- **Slogan:** "Your power has a date." Aparece como título da Home; nas outras
  páginas, só se a página falar da data.
- Fonte dos dois: `docs/EMPRESA.md` › Nome e marca.

## A marca

- O símbolo é a linha da rede, o ramal que desce e o sítio pendurado nela: o
  quadrado do sítio é a data, em lima com contorno pinho (`.marca-data`).
- O logotipo é Archivo 800, caixa baixa, ao lado do símbolo. Copie o SVG da
  Home; não redesenhe.
- Sobre o pinho, o texto e a linha em Bone; sobre o claro, em Pine.
- Legível a 24 px. Abaixo disso, use só o símbolo.

## Paleta

Seis cores, todas em `base.css`. A cor é dada pelo **papel**, nunca pelo nome:
a prancha usa `var(--texto)`, não `var(--pine)`.

| Cor    | Hex       | Papel                                                        |
| ------ | --------- | ------------------------------------------------------------ |
| Bone   | `#f2f4ee` | fundo das seções claras; texto sobre o escuro                |
| Fern   | `#dce6da` | painéis e cartões no claro; texto secundário no escuro       |
| Spruce | `#3d5c50` | texto secundário no claro; fios; meses de antes              |
| Pine   | `#0b2a20` | texto no claro; topo, rodapé e painel da planta              |
| Forest | `#173d30` | faixas escuras no meio da página, como a dos números         |
| Lime   | `#c6e06a` | **a data, e só a data**                                      |

**Contraste**, WCAG 2.x. Os pares permitidos:

| Texto sobre fundo  | Razão   | Uso                                       |
| ------------------ | ------- | ----------------------------------------- |
| Pine sobre Bone    | 13,87:1 | texto no claro                            |
| Spruce sobre Bone  | 6,66:1  | texto secundário no claro                 |
| Pine sobre Fern    | 11,98:1 | cartões                                   |
| Spruce sobre Fern  | 5,76:1  | número e rótulo do cartão                 |
| Bone sobre Pine    | 13,87:1 | topo, planta, rodapé                      |
| Fern sobre Pine    | 11,98:1 | olho, legenda, chave, rodapé              |
| Bone sobre Forest  | 10,85:1 | faixas escuras                            |
| Fern sobre Forest  | 9,37:1  | texto secundário nas faixas               |
| Pine sobre Lime    | 10,45:1 | botão e cartão da data                    |
| Lime sobre Pine    | 10,45:1 | só texto grande: números                  |
| Lime sobre Forest  | 8,17:1  | só texto grande: números                  |

Proibido: lima como texto sobre o claro (1,33:1 sobre Bone). Par novo de texto
e fundo só entra com a razão calculada e registrada aqui.

## A regra da lima

A lima é a data: o dia da troca de titular, a data de entrega, o mês em que a
energia chega. Não é cor de destaque genérico, nem de link, nem de alerta.

- Onde há uma data a marcar, há lima: o quadrado da data, o mês da entrega, o
  cartão da data, o botão que leva a uma data.
- Toda marca de data em lima leva o contorno pinho (`--borda-acento`). No
  claro, ele desenha a borda que a lima não tem; sobre o pinho, some.
- Os números grandes ficam em lima só sobre o escuro.
- Gráfico não usa lima: a barra principal é Pine (`--grafico`), e a
  secundária, Spruce (`--grafico-2`). As duas passam de 3:1 sobre o Bone.
- Duas exceções. A primeira vem da piloto: o sublinhado lima da página atual
  no cabeçalho escuro (`.nav a[aria-current]`). Nenhum outro link usa lima,
  nem no hover nem no foco. A segunda é o brilho dos sítios no Capacity Map
  (`.m-brilho`), decisão do proprietário em 02/12/2026: só em movimento, os
  16 juntos, por baixo dos quadrados; parado, não aparece.

## Tipografia

- **Archivo**, OFL, servida pelo site em `assets/fonts/`, com a licença ao
  lado. Uma família só; a largura faz a hierarquia.
- `.largo` (largura 125) para títulos, números e nomes de seção; largura 100
  para o corpo.
- Escala, em `base.css`: `--t-pequeno` 0,875 rem · `--t-corpo` 1,125 ·
  `--t-m` 1,5 · `--t-g` 2,5 · `--t-citacao` até 3,25 · `--t-numero` até 7,5 ·
  `--t-titulo` até 9,5.
- Só um `h1` por página, na abertura.

## Voz

Em inglês, como uma empresa de infraestrutura que fala com engenheiros e
diretores financeiros.

1. **Fale com "você"; uma ideia por frase.**
2. **O tempo antes dos megawatts:** dias, meses e datas na frente.
3. **Verbo antes de substantivo.**

- Título: "Two sides. One date."
- Microcopy: "Find a site by date."
- Evite: adjetivo de energia limpa ("green", "sustainable"), jargão de IA,
  exclamação, superlativo sem número.
- O site nunca diz "Why 2035": o porquê aparece na voz de 2035, como data e
  fato. Na Home, ele vem sem rótulo, na faixa "The plant leaves. The line
  stays."; no Investors, sob o olho "Why now".

## Composição

- **O topo é escuro.** Toda página abre com o cabeçalho e a seção `.abre` em
  Pine: o olho, o `h1` e, se couber, a linha de meses ou o quadrado da data.
- **A leitura longa é clara.** Texto corrido, tabelas, cartões e listas ficam
  em Bone, com painéis em Fern. Tabela longa não vai sobre o escuro.
- **Uma faixa escura por vez** no meio da página, em Forest, para números ou
  uma afirmação forte. Não empilhe duas.
- **O rodapé é Pine**, igual em todas as páginas: marca, sede, escritórios,
  © 2035 Sameline.
- Largura máxima de 1360 px, margem de `--margem`, espaço em múltiplos de 8
  (`--e-1` a `--e-7`).
- Seções separadas por espaço e cor, não por linha.

## Componentes

Em `base.css`, prontos para usar:

| Classe                           | O que é                                                                       |
| -------------------------------- | ----------------------------------------------------------------------------- |
| `.topo`, `.nav`, `.marca`        | o cabeçalho; a página atual leva `aria-current="page"` no `<a>`               |
| `a`                              | o link: herda a cor do texto; sublinhado no texto, e só no hover na navegação |
| `.abre`                          | a primeira seção, escura, com o `h1`                                          |
| `.quadro`                        | o quadrado da data, no lugar do ponto de um título                            |
| `.linha-do-tempo`                | a linha de meses; `--meses` e `--antes` dizem quantos meses e onde cai a data |
| `.secao`, `.escuro`              | uma seção clara; uma faixa escura                                             |
| `.numeros`, `.grande`, `.miudos` | os números grandes e os pequenos                                              |
| `.paradas`, `li.data`            | os cartões de uma jornada; o da data em lima                                  |
| `.sitio`, `.chave`, `.p-*`       | a planta de situação, num painel escuro, com chave numerada                   |
| `.citacao`                       | uma citação com o quadrado da data                                            |
| `.cta`, `.cta-2`                 | o botão da data e o botão secundário                                          |
| `.rodape`                        | o rodapé                                                                      |
| `.lede`, `.resumo`               | o parágrafo sob o `h1`; os fatos em linha da abertura, com o rótulo em cima   |
| `.junto`                         | prende a última palavra do `h1` ao quadrado da data                           |
| `.cabeca`                        | a cabeça de seção: o olho e o `h2` de um lado, um parágrafo do outro          |
| `.sem-topo`                      | a segunda de duas seções claras seguidas, sem repetir o espaço de cima        |
| `.painel`                        | um painel de leitura em Fern, com o fio no alto                               |
| `.cartao-data`                   | o cartão da data, em lima com o contorno pinho                                |
| `.dia`                           | a data em texto, com o quadrado lima antes do mês                             |
| `.claro`, `.calendario`          | a linha de meses sobre o claro; no celular, um calendário, uma linha por ano  |
| `.anos-linha`                    | o eixo dos anos sob a linha de meses; cada ano ocupa `--n` meses              |
| `.rotulos`, `.legenda.unica`     | para a linha que termina na data: um rótulo em cada ponta e uma legenda só    |
| `.so-leitor`, `.num`             | texto só para leitor de tela; número de tabela, alinhado à direita            |

## A planta de situação

O elemento gráfico próprio da marca: um sítio visto de cima. A linha da rede
corre no alto; o ramal desce à subestação; a fábrica, em hachura, dá lugar ao
galpão. O ramal e o galpão são lima, porque são o que muda de titular.

- Sempre num painel escuro, com marcadores numerados e a chave em HTML.
- No celular, dentro de `.recorte`, que corta as bordas vazias.
- Para mostrar antes e depois, como no Site File, desenhe o mesmo SVG duas
  vezes e esconda o galpão no antes e a fábrica no depois.
- Texto alternativo: `title` e `desc` dizendo o que o desenho mostra.
- O pulso (`.pz-*`, em `base.css`): um trecho mais grosso da própria linha,
  na cor dela, Bone na rede e lima no ramal, que corre da rede até a carga.
  Não brilha nem desenha a linha surgindo, porque a conexão já existe. Roda
  em laço, e cada volta começa e termina no desenho de hoje; o ciclo fica no
  `<style>` da página, dentro de `prefers-reduced-motion: no-preference`.
  Parado, a planta é a de sempre.

## Uma prancha nova

- Liga `base.css` e declara no próprio `<style>` só o que é dela. Token novo
  vai para `base.css` e é declarado no handoff.
- Copia da Home o cabeçalho, com os links, e o rodapé; o `aria-current="page"`
  vai no `<a>` da própria página.
- Só link relativo, para arquivo que existe, e nada de `href="#"`.
- Todo fato visível sai de `docs/EMPRESA.md`.
- Sem JavaScript, salvo interação que o CSS não faz.
- Não quebra em 390×844, e respeita `prefers-reduced-motion`.
- Revisão: `AGENTS.md` › Revisão de prancha, com a captura.

## Interfaces do portal

A moldura compacta das duas páginas do portal do cliente,
`portal-buyer.html` e `portal-owner.html`, aceita pelo proprietário em
02/12/2026 (D2 de `docs/evidencias/fase-5/04-portal-proposta.md`). Só elas a
usam; as páginas públicas seguem o resto deste guia.

Três exceções, e só estas:

| Parte     | No portal                                                                                                   | No lugar de                      |
| --------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------- |
| cabeçalho | `.portal-topo`: Pine, uma linha de 64 px: marca, "Client portal", conta, data de referência e a volta       | `.topo` com a `.nav` principal   |
| abertura  | `.portal-abre`: faixa Pine com o olho, o `h1` em `--t-g`, o estado em texto, o `.resumo` e o `.cartao-data` | `.abre` e o `--t-titulo`         |
| rodapé    | `.portal-rodape`: uma linha com o símbolo, "© 2035 Sameline" e a volta                                      | `.rodape` com sede e escritórios |

Todo o resto vale: a paleta, a tipografia, a voz, a leitura longa em Bone, um
`h1` por página, links relativos e nada de JavaScript. A lima continua sendo
só a data: o cartão da data e a `.dia` do dia da troca; nunca um estado, um
link ou uma ação.

| Classe, em `base.css`               | O que é                                                                    |
| ----------------------------------- | -------------------------------------------------------------------------- |
| `.portal-rotulo`, `.portal-conta`   | no cabeçalho, "Client portal" e a conta                                    |
| `.portal-volta`                     | "Back to the site", no cabeçalho e no rodapé                               |
| `.portal-estado`                    | o estado do sítio, em texto, com a frase que o explica                     |
| `.portal-data`, `-rotulo`, `-nota`  | o conteúdo do cartão da data                                               |
| `.portal-corpo`, `.portal-trilho`   | o corpo em Bone e o trilho de âncoras, fixo na rolagem                     |
| `.portal-secao`, `.portal-proximo`  | uma seção do corpo; o painel da próxima ação                               |
| `.portal-detalhe`, `.portal-docs`   | o que abre e fecha, em `details`; um documento por `details`, sem arquivo  |
| `.portal-tabela`, `.portal-lista`   | a tabela das etapas e do dinheiro; no celular, a que vira lista com rótulo |
| `tr.portal-agora`, `.portal-depois` | a próxima etapa, em Fern; as seguintes, em Spruce                          |

- **Os controles** são três: link, âncora e `details`. Estados como "Done",
  "Due on handover" e "To sign" são texto, nunca botão.
- **A data de referência** fica escrita no HTML; nada lê o relógio do
  navegador.
- **No celular**, a conta e a referência descem numa linha própria, o trilho
  vira uma linha de âncoras que quebra, e a `.portal-lista` vira lista.
