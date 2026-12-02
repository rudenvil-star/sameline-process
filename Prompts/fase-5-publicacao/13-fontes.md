# Fontes reais com link no Investors

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- `../../docs/EMPRESA.md` › Fontes, a lista das fontes com link;
- `../../docs/evidencias/fase-2/02-fontes.md`, para saber qual fonte sustenta
  qual fato;
- em `../../pranchas/model.html`, as citações visíveis: os `<small>` da seção
  "Why now" (`#h-porque`), o "(eixos)" da nota de "Who pays" e a menção à
  Bloomberg em "Market";
- `../../docs/evidencias/fase-5/09-celular.md` › Alturas.

Decisão do proprietário em 02/12/2026 (`ROADMAP.md` › Decisões): fontes reais
com link no Investors, no lugar de parcerias ou artigos fictícios. O mundo
real entra como registro público de 2026, nunca como endosso.

## 2. Tarefa

Transforme em link cada citação de fonte pública que o Investors já mostra,
apontando para o endereço registrado em `EMPRESA.md` › Fontes. O texto
visível fica como está: o nome da fonte vira o link.

### Por que link na citação, e não uma lista no pé

No celular, o Investors tem 12.638 px: 15 telas, o limite da captura, com
22 px de folga. Uma lista nova passaria de 15 telas, e a captura cortaria a
página com aviso. O link na citação não muda a altura, não muda o texto e
deixa a fonte ao lado do fato que ela sustenta.

### Mapa das citações

Antes do HTML, monte em `docs/evidencias/fase-5/13-fontes.md` uma tabela com
uma linha por citação visível:

| Campo           | O quê                                                       |
| --------------- | ----------------------------------------------------------- |
| Onde            | linha de `model.html` e o fato citado                       |
| Citação         | o texto visível, como está                                  |
| Fonte no cânone | a entrada de `EMPRESA.md` › Fontes                          |
| Endereço        | o link do cânone; para lei e regra, a fonte primária        |
| Conferência     | resposta do endereço, data, e se a página ainda traz o fato |

- A REN 1.000 aponta para o texto da ANEEL, a fonte primária, e não para a
  cópia da LegisWeb.
- Se duas notícias da mesma casa disputam uma citação, como "eixos", o mapa
  diz qual sustenta qual fato, por `02-fontes.md`.
- "Our estimate" não ganha link: é estimativa nossa. "Set in law · EC 132"
  ganha o link da EC 132, como as citações "Public".
- Citação sem fonte no cânone, ou com fonte cujo link não abre: pare e liste.
  Não acrescente fonte nem troque endereço por conta própria.

### Critérios de aceite

1. Toda citação de fonte pública do Investors tem link, e todo link está no
   cânone.
2. Altura igual: 8099 px no desktop e 12.638 px no celular, com 15 telas e
   sem aviso.
3. Mesmas palavras visíveis: o texto da página, sem as tags, não muda.
4. O link se lê como link nos dois fundos da página, com o contraste do GUIA
   e o foco visível do teclado.
5. Cada endereço abre no navegador na data da conferência. Um site que
   recusa leitura automática é aberto pelo Edge da captura, e o resultado vai
   para a tabela.

### Validação

- `node scripts/captura.mjs pranchas/model.html`, antes e depois. A captura
  não confere link com `https:`; os externos são conferidos por um script em
  `tmp/`, sem dependência, com o resultado na tabela.
- Entrada em `docs/PROCESSO.md`; fila e Roadmap atualizados.

## 3. Restrições

- Só `pranchas/model.html`, e `base.css` apenas se o estilo de link não
  servir nos dois fundos; nesse caso, recapture as páginas que usam a regra.
- Sem `target="_blank"`: o link abre na mesma aba.
- Não mude o cânone, salvo apontar em `EMPRESA.md` › Fontes que a fonte
  agora tem link no site.
- Fora do escopo: as citações de outras páginas e o relatório anual da
  Sameline. Liste no handoff o que encontrar.
- Não faça commit.

## 4. Referências

- `docs/ROADMAP.md` › Decisões, a linha de 02/12/2026 sobre fundadores e
  fontes.
- `docs/evidencias/fase-5/02-revisao-cruzada.md`: os artigos da REN 1.000
  conferidos no texto oficial.
