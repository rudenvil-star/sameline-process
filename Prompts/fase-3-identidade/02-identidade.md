# Fase 3 — Prancha: a identidade escolhida, o guia, a base e a piloto

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial O cânone, Pranchas e
Revisão de prancha.

Antes de editar, confira `git status` e leia, por trecho:

- `../../docs/evidencias/fase-3/rodada-4/README.md` inteiro: a escolhida é a
  **versão B, topo escuro**, escolhida pelo proprietário em 01/12/2026
  (Retorno do proprietário);
- `../../docs/evidencias/fase-3/rodada-4/b/`: `index.html`, `tokens.css` e
  `marca.svg`;
- `../../docs/EMPRESA.md` › Em uma frase, Nome e marca, Pessoas fictícias e
  Fontes;
- `../../docs/ROADMAP.md` › Fase 3, Fase 4 › Formato e lista de pranchas, e
  Decisões.

## 2. Tarefa

Transforme a versão escolhida no sistema do site e na primeira prancha:

1. `pranchas/base.css` — os tokens e a moldura, a partir do `tokens.css` da
   escolhida.
2. `pranchas/GUIA.md` — a identidade e as regras de composição, para que cada
   prancha da Fase 4 saia coerente sem reabrir a Fase 3.
3. `pranchas/index.html` — a Home, a piloto, a partir do `index.html` da
   escolhida.
4. O nome e o slogan no cânone.

### O que a piloto precisa provar

Que Sameline é uma empresa em operação em 2035, e não um estudo: a Home
explica a promessa, os números e as duas jornadas sem nada de estudo à vista.
Serve aos critérios de originalidade e de cuidado.

### O sistema

- **Fonte:** a hospedagem, deixada em aberto pelo prompt 01, decide-se aqui.
  Archivo é servida pelo próprio site, em `pranchas/assets/fonts/`, com a
  licença OFL ao lado: a prancha abre com duplo clique sem internet, e o site
  publicado não depende de terceiro. Só o subconjunto latino, que cobre o
  texto em inglês e os nomes em português.
- **`base.css`:** os tokens de cor, tipo e espaço; os papéis; a moldura comum —
  topo, navegação, botões, seções, rodapé —; o elemento gráfico da planta; e
  os componentes que mais de uma prancha vai usar — o quadrado da data, a
  linha de meses, a faixa dos números, os cartões da jornada e o painel da
  planta. O que é só da Home fica na Home.
- **`GUIA.md`:** nome e slogan; a marca e o uso dela; a paleta com papéis e
  contraste; a tipografia e a escala; a voz; os elementos gráficos e a regra
  do contorno da lima; a composição — o topo escuro, a leitura longa no claro
  —; os componentes; e o que uma prancha nova deve e não deve fazer. Curto: é
  regra, não diário.
- **O logotipo** fica com `<text>` em Archivo, agora servida pelo site.
  Converter o texto em caminhos pede ferramenta ou dependência, e não vale o
  tempo: a página que mostra a marca já carrega a fonte.

### A piloto

A Home da escolhida, sem mudança de conteúdo, com:

- o `base.css` no lugar do `tokens.css`, e o CSS próprio da página só com o
  que é dela;
- a navegação como na rodada: as páginas da Fase 4 aparecem sem link até
  existirem;
- nenhum texto de estudo.

### O cânone

Autorizado, e só isto:

- `EMPRESA.md` › Nome e marca: o nome definitivo, **Sameline**, com a origem;
  o slogan, **"Your power has a date."**; o endereço `sameline.pages.dev`; e a
  conferência do nome, com o que ficou pendente.
- A troca de "Religa" por "Sameline" em todo o cânone, inclusive na citação de
  Sérgio Benevides. Ficam como registro histórico a menção ao nome provisório,
  em Nome e marca, e a fonte do religa.me, em Fontes.
- `ROADMAP.md` › Decisões: o nome, o slogan e a identidade escolhidos.

### Pré-condições

- A escolha do proprietário registrada em `rodada-4/README.md` › Retorno do
  proprietário.
- `pranchas/` ainda não existe.

### Critérios de aceite

1. `pranchas/index.html` abre com duplo clique, sem internet, com a Archivo
   carregada da pasta `assets/fonts/`.
2. A piloto mostra o mesmo conteúdo e a mesma composição da versão B da
   rodada 4.
3. Toda cor, tamanho e espaço da piloto vem de token do `base.css`; a página
   não redefine token.
4. Todo fato visível está no cânone, e o nome no cânone é Sameline, sem
   "Religa" fora do registro histórico.
5. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
6. O `GUIA.md` basta para fazer a próxima prancha sem abrir a pasta da Fase 3.

### Validação

- `node scripts/captura.mjs pranchas/index.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- `grep -rn "Religa" docs/EMPRESA.md pranchas/`.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links, a publicação e
  qualquer fato novo do cânone além do nome e do slogan.
- Não apague nem edite as rodadas em `docs/evidencias/fase-3/`, salvo o
  registro do retorno.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/evidencias/fase-3/rodada-4/`: a escolhida, a versão B.
- `../../docs/EMPRESA.md` › Em uma frase, Nome e marca, Números de 2035,
  Produto, Pessoas fictícias, Lugares e datas e Fontes.
- `../../docs/ROADMAP.md` › Fase 3, Fase 4 e Decisões.
- `../TEMPLATE-PRANCHA.md`: a forma dos prompts da Fase 4, que vão citar o
  `GUIA.md`.
