# Fase 5 — Navegação

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Esta é a primeira entrega da Fase 5. É também a única correção que as duas
bancas da Fase 4 marcaram como "bloqueia": o site não navega
(`../../docs/evidencias/fase-4/06-sintese.md` › Achados conferidos, achado 1).
O menu é `<li>` sem `<a>`, e os dois botões da Home são `<span>`. Quem recebe o
link fica preso na Home.

Antes de editar, confira `git status`, `../../pranchas/GUIA.md` e
`../../pranchas/base.css`. Esta entrega não muda conteúdo: nenhum fato, bloco
ou frase nova, salvo o link da faixa da Home, descrito abaixo.

## 2. Tarefa

Ligue as seis páginas com links relativos: o cabeçalho de todas, os botões da
Home e poucos links no texto, que levam ao Site File e ao Investors. A captura
passa a avisar link quebrado.

### O que a entrega precisa provar

Que a banca, de qualquer página, no computador ou no celular, chega a todas as
outras com um clique, e que nenhum link leva a lugar nenhum. Serve a
"pensamento e cuidado": um site que navega parece empresa, não mockup.

### Os links

| Página       | Onde                                      | Texto que vira link                                                    | Destino                                                          |
| ------------ | ----------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- |
| as seis      | cabeçalho                                 | o logotipo                                                             | `index.html`                                                     |
| as seis      | navegação                                 | Capacity Map, Site Files, For plant owners, Investors, Story           | `map.html`, `site.html`, `sell.html`, `model.html`, `story.html` |
| `index.html` | abertura                                  | Find a site by date                                                    | `map.html`                                                       |
| `index.html` | abertura                                  | Check your contract                                                    | `sell.html`                                                      |
| `index.html` | How it works, quem vende                  | Contract Check                                                         | `sell.html`                                                      |
| `index.html` | How it works, quem compra                 | Capacity Map; Site File                                                | `map.html`; `site.html`                                          |
| `index.html` | faixa "The plant leaves. The line stays." | link novo, depois das três datas: "See the numbers behind these dates" | `model.html#why-now`                                             |
| `map.html`   | How to reserve, a nota final              | "Site File", em "Each Site File carries the price."                    | `site.html`                                                      |
| `sell.html`  | o caso                                    | "Maracanaú 01", no olho                                                | `site.html`                                                      |
| `model.html` | Maracanaú 01, start to finish             | "Our first site", no parágrafo                                         | `site.html`                                                      |
| `story.html` | 2028                                      | "Maracanaú 01", em "the first Bridge Lease"                            | `site.html`                                                      |

- O link da faixa é a ligação com o Investors prevista no D1, que o
  proprietário aceitou numa versão sutil. Nem a Home nem o link dizem "why".
  O destino é a seção do olho "Why now", com `id="why-now"` na própria
  `<section>`, para que o olho apareça na chegada. O id fica em inglês porque
  aparece no endereço.
- Na página atual, o item da navegação também é link. Ele leva
  `aria-current="page"` no `<a>`, não mais no `<li>`.
- Fora da tabela, não entra link nenhum:
  - nada que leve ao que não existe: formulário do Contract Check, contato,
    outros sítios;
  - nenhum link externo;
  - nada de `href="#"`;
  - nenhum caminho que comece com `/`.
- O logotipo vai para `index.html`, nunca para `./` ou `/`, porque o arquivo
  abre com duplo clique.

### O desenho dos links

Vai em `base.css`, uma vez para o site inteiro:

- O link herda a cor da superfície: Pine no claro, Bone no escuro. Não entra
  par novo de texto e fundo.
- No texto, o link é sublinhado, para não depender só da cor.
- Na navegação, o sublinhado aparece só no hover. O da página atual fica como
  está: é o lima aprovado na piloto.
- Hover e foco não usam lima, porque a lima é a data (`GUIA.md` › A regra da
  lima).
- O foco é um anel visível, com contraste de pelo menos 3:1 contra o fundo em
  volta. Atenção ao `.cta` na abertura escura: um anel na cor do texto do
  botão, que é Pine, some sobre o Pine.
- No celular, cada item da navegação tem área de toque de pelo menos 24 px de
  altura, sem aumentar a altura do cabeçalho.
- Sem animação nova.

### A captura confere os links

`scripts/captura.mjs` passa a avisar todo `href` que:

- está vazio ou é só `#`;
- começa com `/` ou `file:`;
- é relativo e aponta para um arquivo que não existe;
- tem um `#id` que não existe na página de destino.

O aviso sai uma vez por página, não uma vez por tamanho de tela. O script
continua sem dependência. Duas descrições da captura passam a citar o link
quebrado: o cabeçalho do script e a frase de `AGENTS.md` › Revisão de prancha.

### Pré-condições

- As seis páginas aceitas, no commit da Fase 4.

### Critérios de aceite

1. Pelo cabeçalho, cada página leva a cada uma das outras com um clique, no
   desktop e no celular.
2. Existem os links da tabela, e nenhum outro.
3. A página atual tem `aria-current="page"` no `<a>`, com o mesmo estilo de
   antes.
4. Uma página de prova em `tmp/` tem um link para um arquivo que não existe e
   outro para uma âncora que não existe. A captura dela dá os dois avisos.
5. As seis páginas saem da captura sem aviso.
6. No celular, nenhuma página muda de altura, salvo a Home, por causa do link
   da faixa. O Investors está a 38 px do limite de 15 telas da captura.
7. Com o teclado, o anel de foco aparece em todo link, inclusive no botão lima
   da abertura.

### Validação

- `node scripts/captura.mjs` com as seis páginas na mesma chamada. Olhe o
  cabeçalho de cada uma, no desktop e no celular, e as telas que têm link
  novo no texto. Compare as alturas do celular com as do commit da Fase 4:
  - index: 6199;
  - map: 7055;
  - site: 9466;
  - sell: 7545;
  - model: 12622;
  - story: 5299.
- O anel de foco: o CSS usa só pares da tabela de contraste do `GUIA.md`, e
  isso se vê com Tab no navegador, ou numa captura de prova fora do
  repositório.
- A lista de `AGENTS.md` › Revisão de prancha.
- No `GUIA.md`, Uma prancha nova troca "Navegação sem link até a Fase 5" pela
  regra nova: o cabeçalho copiado da Home, com os links, e só link relativo
  para arquivo que existe. Componentes ganha a linha do link.
- Uma entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo:
  - o conteúdo das páginas e o cânone;
  - o rodapé, que fica igual;
  - a revisão cruzada e a REN 1.000;
  - a hospedagem, o favicon e a prévia do link, que vão para o prompt da
    hospedagem;
  - um link para pular a navegação, porque as páginas já têm `<main>`.
- Não redesenhe nenhum bloco. Se um link pedir mudança de layout, pare e
  descreva o caso.
- Token novo vai para `base.css` e é declarado no handoff.
- `AGENTS.md`: só a frase da captura, em Revisão de prancha.
- Sem dependência. JavaScript nas pranchas: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/evidencias/fase-4/06-sintese.md` › Achados conferidos, achado
  1, e Decisões para o proprietário, D1.
- `../../docs/evidencias/fase-4/06-banca-claude.md` › Achados, o item 1, com
  os links sugeridos.
- `../../pranchas/GUIA.md` › Paleta, A regra da lima, Componentes e Uma
  prancha nova.
- `../../pranchas/base.css`: `.nav`, `.cta` e `.cta-2`.
- `../../scripts/captura.mjs`.
- `../../docs/ROADMAP.md` › Fase 5.
