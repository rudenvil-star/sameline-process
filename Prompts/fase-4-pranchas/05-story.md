# Fase 4 — Prancha: Story

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Esta prancha está fora do núcleo, mas o proprietário decidiu mantê-la, em
01/12/2026; se o prazo apertar, ela continua a primeira a cair
(`../../docs/ROADMAP.md` › Corte de escopo). Ela roda depois do Investors e
antes da banca, que lê o site inteiro. O "por que 2035" já está no Investors:
esta página o conta como história, não o repete como tabela.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, pare e proponha a adição;
não invente na prancha.

## 2. Tarefa

Construa `pranchas/story.html`: a história da Sameline de 2026 a 2035,
contada em 2035, como a página "Story" do site.

### O que a prancha precisa provar

Que a mudança entre 2026 e 2035 tem datas e personagens: uma fábrica que saía,
um data center que esperava, uma regra que já existia e uma reforma que deu às
fábricas motivo para sair. Serve ao "what makes it possible in 2035" do
enunciado, contado como história.

### Conteúdo

Blocos, na ordem:

1. **Abertura escura** — o olho "Story", um `h1` na voz do `GUIA.md`, e a
   citação de Melon Dusk: "We don't sell land. We sell the date the power
   comes on."
2. **A origem, 2026** — a fábrica de 30 MW que encerrou o contrato e o data
   center, a três quilômetros, que pediu conexão e recebeu um prazo de obra de
   quatro anos.
3. **Os anos** — de 2026 a 2035, uma linha com os marcos de Por que só em
   2035 e de Lugares e datas: a fundação, em 15 de março de 2027, em São
   Paulo; o primeiro Bridge Lease, em novembro de 2028; o escritório de
   Fortaleza, em 2028; a primeira troca de titular, em julho de 2031; o de
   Curitiba, em 2032; o fim do ICMS, em 2033; 22 sítios e 560 MW entregues em
   2035. A primeira troca é a data, em lima.
4. **Hoje** — a faixa escura com 2035: 80 pessoas, sete regiões, 14
   compradores e oito distribuidoras com troca validada.
5. **Os fundadores** — Melon Dusk e Peter The'ill, com as biografias de
   Pessoas fictícias. Sem retrato: nada de foto, ilustração ou rosto gerado.
6. **Rodapé** — o da Home.

### Os fundadores

São paródia deliberada, decisão do proprietário (`EMPRESA.md` › Pessoas
fictícias). Os nomes aparecem como estão, com as biografias da ficção, e nada
na página aponta para as pessoas reais: nem retrato, nem empresa, nem frase
delas.

### Pré-condições

- As pranchas do núcleo aceitas, com o Investors, cujo "por que 2035" a Story
  não repete.

### Critérios de aceite

1. A página conta a história de 2026 a 2035 em ordem, com a primeira troca de
   titular em lima.
2. Todo fato visível está no cânone, e as datas seguem em ordem.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. Os fundadores aparecem só com nome e biografia da ficção, sem imagem.
5. A navegação marca Story como a página atual, com `aria-current="page"`, e
   segue sem link.

### Validação

- `node scripts/captura.mjs pranchas/story.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links e a publicação.
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha.
- Não altere o cânone. Episódio que não está nele não entra.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › Em uma frase, Por que só em 2035, Pessoas
  fictícias, Lugares e datas e Números de 2035.
- `../../pranchas/GUIA.md` › Voz, A regra da lima e Composição.
- `../../pranchas/index.html`: o cabeçalho, a navegação, a citação e o
  rodapé.
- `../../docs/ROADMAP.md` › Corte de escopo.
