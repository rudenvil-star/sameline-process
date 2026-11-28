# [Fase N] — Prancha: [nome]

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, pare e proponha a adição; não
invente na prancha.

## 2. Tarefa

Construa `pranchas/[arquivo].html`: [o que a prancha mostra], como se fosse
[a página do site, a tela do aplicativo, a notícia…] de uma empresa em operação
em 2035.

### O que a prancha precisa provar

[Em uma ou duas frases: o que a banca deve acreditar depois de vê-la, e qual
critério da banca ela serve.]

### Conteúdo

Blocos, na ordem:

1. [bloco] — fatos de `EMPRESA.md` › [seção].
2. [bloco] — […].

### Pré-condições

- `pranchas/base.css` e `pranchas/GUIA.md` existem.
- [Prancha ou fato predecessor de que esta depende.]

### Critérios de aceite

Um observável por critério.

1. [Resultado visível principal.]
2. Todo fato visível está no cânone, e as contas fecham.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. [Estado, detalhe ou interação específica desta prancha.]

### Validação

- `node scripts/captura.mjs pranchas/[arquivo].html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: [outras pranchas, navegação, publicação].
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha.
- Não altere o cânone, salvo se este prompt autorizar: [sim — quais seções |
  não].
- Sem dependência. JavaScript: [nenhum | o mínimo para — razão].
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › [seções].
- `../../pranchas/GUIA.md` › [seção].
- `../../docs/ROADMAP.md` › Fase 4.
- [Referências visuais: caminho ou link, e o que tomar delas.]
