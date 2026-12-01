# Fase 4 — Prancha: Capacity Map, o mapa do Brasil (revisão)

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Esta é uma revisão do bloco 2 de `01-map.md`, pedida pelo proprietário antes
do aceite. Antes de editar, confira `git status`, `pranchas/map.html` como
está, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. O resto da
prancha não muda.

## 2. Tarefa

Refaça o bloco 2 de `pranchas/map.html`, "Where the power is already on.":
o desenho esquemático, sem contorno, vira um mapa do leste do Brasil com o
litoral e as divisas estaduais reais, e cada sítio vira um quadrado com área
proporcional ao seu MW.

### O que a prancha precisa provar

O mesmo do `01-map.md`, com mais precisão: a banca reconhece o Brasil de
relance, vê onde fica cada região e, pelo tamanho dos quadrados, que cada
sítio tem o seu tamanho. Serve ao critério de cuidado: a tela parece produto,
não esquema.

### De onde veio

O proprietário propôs um gráfico de bolhas no mapa do Brasil, talvez feito no
Figma. A IA recomendou, e o proprietário aceitou em 01/12/2026:

- **contorno real, sim** — o prompt anterior o dispensava por medo de um
  desenho torto; com dado público, ele sai exato;
- **bolha por região, não** — de 44 a 75 MW, o raio varia só 31%, e o
  círculo compete com o quadrado da marca. No lugar, um quadrado por sítio,
  com área proporcional ao MW: de 16 a 34 MW, o lado varia 46%;
- **Figma, não** — o gargalo é o dado geográfico, não a ferramenta, e o SVG
  voltaria para a página de qualquer jeito.

### Conteúdo

- **A geografia.** Contorno do Brasil e divisas estaduais do Natural Earth,
  escala 1:50m, domínio público. Projeção equirretangular, com a longitude
  corrigida pelo cosseno de 15° S. Recorte do leste: de 54,5° W a 32,5° W e
  de 0,5° N a 29,5° S. O contorno é simplificado por um script sem
  dependência e embutido no SVG; o script e os dados baixados ficam fora do
  Git. A fonte vai num comentário do SVG e no diário.
- **Os sítios.** Cada sítio, um quadrado com área proporcional ao MW,
  agrupado com os da mesma região no centro dos municípios dos sítios, em
  ordem de entrega. Vazado se validado; cheio se aberto.
- **Os rótulos.** Nome da região e MW, como hoje, com fio-guia onde o rótulo
  não cabe ao lado do grupo.
- **A legenda.** Os dois estados e a regra do tamanho, com a chave de 16 e de
  34 MW, os extremos da lista.
- **As cores.** A terra em `--fundo-planta`, o mar na cor da faixa e as
  divisas em `--fio`. A lima continua só para datas: nenhum quadrado do mapa
  é lima.
- O texto alternativo descreve o mapa novo, e a tabela ao lado continua com
  todos os números do desenho.

### Pré-condições

- `pranchas/map.html` entregue pelo `01-map.md`.
- A lista dos 16 sítios no cânone, com os MW de cada um.

### Critérios de aceite

1. O Brasil é reconhecível no recorte, com litoral e divisas reais, sem
   contorno desenhado à mão.
2. Os 16 quadrados estão no mapa, com área proporcional ao MW, e os rótulos
   somam 390 MW.
3. Nenhum rótulo cobre outro rótulo ou um quadrado, em 1440×900 e em
   390×844.
4. A captura não tem aviso, e os outros blocos não mudaram.
5. A fonte do contorno está registrada no SVG e no diário.

### Validação

- `node scripts/captura.mjs pranchas/map.html`; olhe as telas do bloco 2 nos
  dois tamanhos e registre o veredito no handoff.
- Confira por script, lendo a página: 16 quadrados, MW por região e área
  proporcional ao MW.
- Entrada em `docs/PROCESSO.md`, com a recomendação que o proprietário
  aceitou.

## 3. Restrições

- Só o bloco 2 de `pranchas/map.html`. Fora do escopo: o cânone, os outros
  blocos, as outras pranchas e a Home.
- Sem dependência de npm. O script de conversão é descartável.
- Sem Figma e sem imagem gerada por IA para o mapa.
- JavaScript na página: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `01-map.md`: os blocos e os critérios da prancha.
- `../../docs/EMPRESA.md` › Lugares e datas › Sítios em Bridge Lease no fim
  de 2035.
- `../../pranchas/GUIA.md` › Paleta, A regra da lima e A planta de situação.
- Natural Earth, `naturalearthdata.com`: dados vetoriais em domínio público.
