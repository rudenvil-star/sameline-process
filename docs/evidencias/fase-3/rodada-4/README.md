# Fase 3 · Rodada 4 — a composição de B com a paleta de C

Modo **convergir**. Três versões da mistura que o proprietário apontou no
retorno da rodada 3, cada uma aplicada à mesma Home.

## Como ver

Abra `index.html` desta pasta com duplo clique: a comparação lado a lado, com
o mapa de cores de cada página, um link para cada piloto e outro para a B e a
C da rodada 3, como referência. Cada piloto também abre sozinha:
`a/index.html`, `b/index.html` e `c/index.html`.

## O retorno que abriu a rodada

Registrado palavra por palavra em `../rodada-3/README.md` › Retorno do
proprietário:

> B é a melhor, mas seria melhor com as paletas de cores de C

Leitura: uma mistura, a composição de B com a paleta de C. Pela regra do
prompt, a rodada traz três versões dela.

## O problema que a mistura cria

Na rodada 3, a data de C era a lima, e ela só aparecia sobre o pinho: lima
sobre Bone tem contraste de 1,33:1 e some. A composição de B, por outro
lado, põe a data em toda parte — o quadrado do título, o mês da entrega, o
botão, os cartões da data e o quadrado da citação —, e quase tudo sobre fundo
claro.

As três versões resolvem isso de três jeitos, e o eixo é **quanto da página
fica escuro**:

| | A · claro | B · topo escuro | C · escuro |
| --- | --- | --- | --- |
| Topo e título | Bone | Pine | Pine |
| Números | Pine, com a lima | Forest, com a lima | Forest, com a lima |
| Como funciona | Bone; a planta num painel Pine | Bone; a planta num painel Pine | Pine; a planta num painel Forest |
| Citação | Bone | Bone | Pine |
| Rodapé | Pine | Pine | Forest |
| A lima no claro | com contorno pinho | com contorno pinho, só abaixo do topo | não há claro |

**A regra do contorno:** toda marca de data em lima leva um contorno pinho
(`--borda-acento`). No claro, ele desenha a borda que a lima não tem; sobre o
pinho, some no fundo. Em C, que não tem claro, o contorno é a própria lima.

## O que é comum às três

- **Nome, slogan e marca:** Sameline; "Your power has a date."; o símbolo da
  linha, do ramal e do sítio, agora com o quadrado em lima e o contorno pinho,
  legível a 24 px.
- **Composição:** a de B, sem mudança — título gigante com o quadrado da data
  no lugar do ponto, linha de meses no topo, faixa dos números, planta com
  chave numerada em "como funciona", as duas jornadas e a citação.
- **Elemento gráfico:** a planta de situação, sempre num painel escuro e com o
  desenho de C — linha da rede em Bone, ramal e galpão em lima, hachura em
  Fern —, com os marcadores numerados de B, em Bone. O antes e depois de C
  fica para o Site File.
- **Paleta**, a de C: Bone `#f2f4ee` · Fern `#dce6da` · Spruce `#3d5c50` ·
  Pine `#0b2a20` · Forest `#173d30` · Lime `#c6e06a`. Os papéis de cada versão
  estão no `tokens.css` dela. Em A, os meses de antes usam um tom derivado,
  Spruce a 35% sobre Bone, só decorativo.
- **Tipografia:** Archivo, OFL; o título de B, até 9,5 rem. Pilha:
  `"Archivo", "Helvetica Neue", Arial, sans-serif`.
- **Voz:** a de B.
  1. Fale com "você"; uma ideia por frase.
  2. O tempo antes dos megawatts: dias, meses e datas na frente.
  3. Verbo antes de substantivo.
  - Título: "Two sides. One date."
  - Microcopy: "Find a site by date."

## Conferência do nome

Sem nome novo nesta rodada. Sameline foi conferido de novo na rodada 3, em
30/11/2026, no `pages.dev` e na web (`../rodada-3/README.md` › Conferência do
nome). Segue pendente a busca no INPI e no CNPJ, antes de o nome entrar no
cânone, no prompt 02.

## Contraste

WCAG 2.x, calculado por script. Texto pede 4,5:1; texto grande, 3:1.

| Texto sobre fundo | Onde | Razão |
| --- | --- | --- |
| Pine sobre Bone | texto no claro, A e B | 13,87:1 |
| Spruce sobre Bone | texto secundário no claro, A e B | 6,66:1 |
| Pine sobre Fern | cartões, A e B | 11,98:1 |
| Spruce sobre Fern | número do cartão, A e B | 5,76:1 |
| Bone sobre Pine | topo de B e C, planta, rodapé, texto de C | 13,87:1 |
| Fern sobre Pine | olho, legenda, chave, rodapé, texto secundário de C | 11,98:1 |
| Bone sobre Forest | números de B e C, cartões e rodapé de C | 10,85:1 |
| Fern sobre Forest | legendas dos números, número do cartão de C | 9,37:1 |
| Lime sobre Pine | números grandes de A, só texto grande | 10,45:1 |
| Lime sobre Forest | números grandes de B e C, só texto grande | 8,17:1 |
| Pine sobre Lime | botão e cartões da data, nas três | 10,45:1 |

Todos passam. O par mais justo é Spruce sobre Fern, 5,76:1. A lima nunca é
texto sobre fundo claro.

## Fatos usados

Os mesmos das rodadas anteriores, todos de `docs/EMPRESA.md`; nenhum fato
novo. Fora do cânone, só o nome e o slogan, como o prompt permite.

## Validação

- `node scripts/captura.mjs` nas três pilotos e na comparação, em 1440×900 e
  390×844: **sem avisos**.
- Olhei o topo, os números, a planta com os cartões e o rodapé das três em
  desktop; o topo de A e de B, a linha de meses e os números de C, a chave da
  planta de A e o rodapé de C no celular.
- Dois defeitos achados na captura e corrigidos:
  - em B, a marca do topo saía pinho sobre pinho e sumia; ganhou a cor Bone;
  - em C, o cartão da data, com a borda pinho sobre o fundo pinho, ficava 4 px
    mais baixo que os outros; em C, a borda passou a ser a própria lima.
- Placeholder: nenhum.

## Escolhas pequenas, declaradas

- A planta vai sempre num painel escuro, nas três: o desenho de C foi feito
  para o escuro, e a lima do ramal some no claro.
- Os números grandes ficam em lima nas três, porque a faixa é sempre escura.
- O logotipo usa `<text>` no SVG, com Archivo; fora da página, o `marca.svg`
  cai na fonte de reserva. Os de B e C trazem o fundo pinho, onde a marca abre
  a página. O prompt 02 converte o da escolhida em caminhos.

## Recomendação

**Recomendo B, topo escuro.** É a leitura mais direta do pedido: a primeira
tela é a de B — título gigante, quadrado da data, linha de meses — na paleta
de C, com a lima sobre o pinho, onde ela funciona melhor. E a parte longa, as
jornadas, a planta e a citação, volta ao claro, mais fácil de ler. Isso pesa
para as outras pranchas: o Capacity Map e a página de investidores são
tabelas e números, e ler tabela longa sobre fundo escuro cansa.

O risco de B: a lima sobre o verde-escuro, já apontada na rodada 2, é moda de
startup em 2025 e 2026. Em B ela fica restrita à primeira tela e às marcas de
data, o que limita o risco sem tirá-lo.

Das outras: A mantém a página clara de B, mas a lima precisa de contorno em
quase toda parte, e o contorno deixa o quadrado da data mais pesado. C é a
mais marcante, mas a página toda escura cansa nas pranchas de dados e reforça
a moda.

**Sobre o prazo:** pelo `ROADMAP.md`, a Fase 3 era de segunda, 30, e a Fase 4
começa hoje. A sugestão é que esta rodada feche o visual, e que os ajustes
finos — um tom, um tamanho, o título de uma seção — entrem no prompt 02, sem
nova rodada.

A escolha é do proprietário.

## Retorno do proprietário

Em 01/12/2026, palavra por palavra:

> B é a escolhida, segue para o prompt 02. Deixe registrado na memoria que os
> Founders ficticios do negócio serão "Melon Dusk" e "Peter The'ill "

Leitura: **a versão B, topo escuro, é a escolhida**, e as rodadas acabam. O
prompt 02, `Prompts/fase-3-identidade/02-identidade.md`, a transforma em
`pranchas/`. O pedido sobre os fundadores não é desta rodada: os fundadores do
cânone são outros, e a troca fica para o proprietário decidir no handoff do
prompt 02.
