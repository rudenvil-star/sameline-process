# Fase 3 — Exploração: a identidade, em rodadas de três alternativas

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial Pranchas, Ficção
honesta e Revisão de prancha.

Leia, por trecho:

- `../../docs/CASE.md` › Nossa leitura;
- `../../docs/EMPRESA.md` › Em uma frase, Nome e marca, Público, Produto,
  Números de 2035, Pessoas fictícias e Lugares e datas;
- `../../docs/ROADMAP.md` › Fase 3, Fase 4 › Formato e lista de pranchas, e
  Decisões.

Em 30/11/2026, o proprietário pediu que a Fase 3 traga pelo menos três
alternativas para validação em cada proposta — nome e marca, paleta,
tipografia, voz e a prancha-piloto —, e que ele itere até achar a escolhida.
Este prompt roda em rodadas: cada execução é uma rodada, e o pedido diz qual,
por exemplo "Execute `01-direcoes.md`, rodada 2, com este retorno: …".

## 2. Tarefa

Proponha a identidade da empresa em pelo menos três alternativas por rodada,
cada uma mostrada na prancha-piloto. A rodada 1 é do modo **divergir**; as
seguintes, do modo **convergir**, a partir do retorno do proprietário.

### O que é uma alternativa

Uma direção completa e coerente, que o proprietário julga inteira e pode
misturar com outra:

- **Conceito:** uma frase do que a direção diz sobre a empresa, e por que ela
  serve a uma banca de venture capital.
- **Nome**, em inglês, com a origem em uma linha, e o **slogan**.
- **Marca:** o logotipo em SVG, desenhado no código e legível a 24 px, e um
  elemento gráfico próprio — um jeito de desenhar o sítio, a rede ou o mapa.
- **Paleta:** de quatro a seis cores, cada uma com nome e papel, e o contraste
  de cada par de texto e fundo usado.
- **Tipografia:** até duas famílias de licença aberta (OFL), a escala, e a
  pilha terminando em família genérica.
- **Voz:** três regras, com um título e uma microcopy de exemplo.
- **A prancha-piloto:** a Home do site nessa identidade.

Na rodada 1, as três diferem no conceito e na composição, não só na cor: o tipo
de empresa que parecem, a densidade, a hierarquia. Evite os clichês de empresa
de energia — raio, folha, gradiente verde e azul — e os de empresa de IA —
gradiente roxo, neon, partículas.

### A prancha-piloto

A mesma Home em todas as alternativas, para que a comparação seja de
identidade, não de conteúdo. É a `index.html` de `ROADMAP.md` › Fase 4 ›
Formato e lista de pranchas. Blocos, na ordem:

1. **A promessa:** `EMPRESA.md` › Em uma frase, com o slogan da alternativa.
2. **Os números de 2035**, de Números de 2035: 22 sítios e 560 MW entregues,
   16 sítios e 390 MW em Bridge Lease, sete regiões, oito distribuidoras e 14
   compradores.
3. **Como funciona, dos dois lados:** a jornada do vendedor e a do comprador,
   de Produto, com os nomes de produto em inglês.
4. **Uma prova:** uma citação de Pessoas fictícias, com nome e papel.
5. **Rodapé:** o nome, a sede e os escritórios de Lugares e datas, e © 2035.

O título, o slogan e a microcopy mudam com a voz; os fatos e os blocos, não. A
navegação mostra as páginas da Fase 4 sem link, até elas existirem: nada de
`href="#"`. O site não mostra domínio próprio.

### O nome

Todo nome, inclusive os de reserva, é conferido na web antes de entrar na
rodada:

- não é Religa (`EMPRESA.md` › Nome e marca);
- é curto, sem acento, e se pronuncia em inglês e em português;
- nenhuma empresa real usa o nome em energia, data centers, infraestrutura ou
  imóveis; a busca, os links e a data ficam no README da rodada;
- `https://<nome>.pages.dev` não responde (`ROADMAP.md` › Decisões, a
  hospedagem).

Além dos nomes das alternativas, até três **nomes de reserva** conferidos, para
o proprietário trocar o nome de uma direção sem pedir uma rodada nova.

### As rodadas

- **Rodada 1:** três direções distintas, A, B e C.
- **Rodada 2 em diante:** começa pelo retorno do proprietário, que o agente
  registra palavra por palavra no README da rodada anterior.
  - Se ele escolheu uma direção: três variações dela, nos eixos que ele
    apontou.
  - Se misturou: três versões da mistura.
  - Se recusou todas: três direções novas, e o README diz por que as
    anteriores falharam.
- **Fim:** quando o proprietário disser qual é a escolhida. O agente registra a
  escolha, e o prompt seguinte, `02-identidade.md`, a transforma em
  `pranchas/GUIA.md`, `pranchas/base.css` e `pranchas/index.html` e leva o
  nome e o slogan ao cânone.

Toda rodada termina com uma recomendação, com a razão, e deixa a escolha ao
proprietário.

### Onde ficam

As alternativas são estudo, não o site. Ficam em
`docs/evidencias/fase-3/rodada-<n>/`, versionadas como evidência do que foi
tentado, e nunca em `pranchas/`.

```text
docs/evidencias/fase-3/rodada-1/
  README.md      as alternativas, a conferência dos nomes, o contraste, a
                 recomendação e, depois, o retorno do proprietário
  index.html     a comparação: conceito, nome, slogan e paleta de cada uma,
                 com o link para a piloto
  a/index.html   a piloto na direção A
  a/tokens.css   os tokens e a moldura da direção A, no formato que vira
                 base.css
  a/marca.svg    o logotipo
  b/ e c/        o mesmo
```

Cada alternativa abre sozinha, com duplo clique e caminhos relativos. As
recusadas não se apagam: são o "o que tentamos" do vídeo.

### Validação

- `node scripts/captura.mjs` nas pilotos da rodada; olhe todas as telas, em
  desktop e mobile. Todo aviso é defeito até prova em contrário.
- `AGENTS.md` › Revisão de prancha em cada alternativa. O item Sistema visual
  vale contra o `tokens.css` da própria alternativa.
- Contraste AA: 4,5:1 para texto, 3:1 para texto grande, com o valor de cada
  par no README.

### Entregáveis por rodada

- as alternativas e a página de comparação, na pasta da rodada;
- o README da rodada;
- uma entrada em `docs/PROCESSO.md`, com o que o proprietário disse e o que
  mudou;
- no handoff: como ver, o veredito das capturas, a recomendação e o que se
  pede ao proprietário.

### Critérios de aceite

1. Pelo menos três alternativas na rodada, cada uma com conceito, nome,
   slogan, marca, paleta, tipografia, voz e a piloto.
2. Na rodada 1, as três diferem no conceito e na composição, não só na cor.
3. Todo fato visível, fora o nome e o slogan, está no cânone.
4. Todo nome foi conferido na web, com link e data, e nenhum é de empresa real
   do setor.
5. A captura não tem aviso em nenhuma alternativa, em desktop e em mobile.
6. Todo par de texto usado passa no contraste AA.
7. Nenhuma alternativa foi escolhida em nome do proprietário.

## 3. Restrições

- Cada rodada: 1h30, no máximo.
- Não crie `pranchas/`, `GUIA.md` nem `base.css`: são do prompt 02.
- Não altere o cânone: o nome e o slogan só entram depois da escolha.
- Sem dependência e sem JavaScript. Fontes de licença aberta, carregadas do
  Google Fonts nos estudos; a hospedagem delas se decide no prompt 02.
- Imagens só em SVG ou CSS. Nenhuma identidade de marca real imitada.
- Não edite as rodadas anteriores, salvo para registrar o retorno do
  proprietário no README.
- Não faça commit.

## 4. Referências

- `../../AGENTS.md` › Pranchas, Ficção honesta e Revisão de prancha.
- `../../docs/CASE.md` › Nossa leitura.
- `../../docs/EMPRESA.md` › as seções da Âncora.
- `../../docs/ROADMAP.md` › Fase 3, Fase 4 › Formato e lista de pranchas, e
  Decisões.
- `../TEMPLATE-PRANCHA.md`: a forma da piloto final, no prompt 02.
