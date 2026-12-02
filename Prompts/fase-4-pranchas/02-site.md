# Fase 4 — Prancha: Site File de Maracanaú 01

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, e que este prompt não
autoriza, pare e proponha a adição; não invente na prancha.

## 2. Tarefa

Construa `pranchas/site.html`: o Site File de Maracanaú 01, o primeiro sítio
que a Sameline entregou, como a ficha que o site mostra de um sítio já
entregue — da fábrica ao data center, com a recusa e a validação.

### O que a prancha precisa provar

Que o produto é concreto: um sítio com contrato, subestação, terreno, preço e
datas, e uma história que passou por uma recusa sem perder a data. Serve ao
critério de cuidado e mostra o que a validação vende: o risco de a
distribuidora recusar fica com a Sameline, não com o comprador.

### Primeiro, o cânone

O cânone tem a história e o dinheiro de Maracanaú 01, mas não a ficha técnica.
Este prompt autoriza **uma** adição, feita **antes** da prancha: a lista
**Ficha**, ao fim de `EMPRESA.md` › Modelo de negócio › Um sítio completo:
Maracanaú 01, marcada `[ficção]`, com quatro itens:

| Item           | Regra                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Preço do sítio | 32.000 kW × R$ 3.000 = R$ 96 mi, que fecha com as parcelas da tabela: 9,6 + 38,4 + 48,0                                              |
| Subestação     | 69/13,8 kV, no terreno; transformação de pelo menos 34,8 MVA (32 MW ÷ 0,92), com o número e a potência dos transformadores e a conta |
| Ramal          | o trecho de 69 kV entre a linha da distribuidora e a subestação, de 0,5 a 2 km                                                       |
| Naves          | a área construída da fiação, menos da metade dos 14 ha                                                                               |

Nada além disso: nem dinheiro novo, nem data, nem pessoa. A distribuidora
continua sem nome: "the local utility".

### Conteúdo

Blocos, na ordem:

1. **Abertura escura** — o olho "Site File", o nome do sítio como `h1`, o
   estado "Delivered" e a data da troca de titular, julho de 2031, em lima.
   Em linha, os números da ficha: 32 MW, 69 kV, 14 ha, fibra a 3 km, Greater
   Fortaleza, CE.
2. **A ficha** — contrato (demanda, tensão, titular antes e depois),
   subestação, ramal, terreno e naves, fibra, validação (carga de inferência,
   aprovada em junho de 2031) e preço: R$ 3.000 por kW, R$ 96 mi, com o valor
   de cada parcela de 10%, 40% e 50%. Pode trazer a lista dos documentos do
   sítio — o contrato, o compromisso de troca, as respostas da distribuidora —,
   com a data quando o cânone a tem, e sem link.
3. **Antes e depois** — a planta de situação duas vezes, pela regra de
   `GUIA.md` › A planta de situação: a fábrica antes, o galpão depois.
4. **A linha do tempo** — os marcos da tabela de Maracanaú 01, de março de
   2028 a janeiro de 2033, e a linha de meses do `base.css`, do Bridge Lease
   à energia no data center: os meses de antes, a troca em lima, a obra
   depois, com `--meses` e `--antes` conferidos com as datas. Confira a linha
   no celular: muitos meses viram quadrados pequenos demais.
5. **A recusa** — a faixa escura: em setembro de 2030, um cluster de
   treinamento reservou; em fevereiro de 2031, a distribuidora recusou a carga
   oscilante, e o depósito voltou; em abril, a Carnaúba Compute reservou para
   inferência, e a data de julho não mudou.
6. **As duas pontas** — as citações de Sérgio Benevides e de Renata Okubo: a
   fábrica que saiu e o data center que entrou.
7. **Rodapé** — o da Home.

O lado da Sameline — preço de compra, aluguel, custos, lucro e TIR — fica fora:
é da página Investors.

### Pré-condições

- `pranchas/base.css`, `pranchas/GUIA.md`, a Home e o `map.html` aceitos.
- A Ficha de Maracanaú 01 no cânone, antes da prancha.

### Critérios de aceite

1. A página mostra a ficha de Maracanaú 01, o antes e o depois, e a linha do
   tempo de março de 2028 a janeiro de 2033, com a troca em lima.
2. Todo fato visível está no cânone; as parcelas somam R$ 96 mi, e as datas
   seguem a tabela de Maracanaú 01.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. A recusa aparece com as datas e o depósito devolvido, e a troca continua
   em julho de 2031.
5. A navegação marca Site Files como a página atual, com
   `aria-current="page"`, e segue sem link.

### Validação

- `node scripts/captura.mjs pranchas/site.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- As contas da Ficha refeitas no handoff.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links e a publicação.
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha. Componente usado por duas páginas também vai para o
  `base.css`: se reaproveitar a data em texto do `map.html` (`.dia`), mova-a
  e recapture as duas páginas.
- Altere o cânone só para a Ficha de Maracanaú 01.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › Produto, Modelo de negócio › Um sítio completo:
  Maracanaú 01, Pessoas fictícias e Lugares e datas.
- `../../pranchas/GUIA.md` › A regra da lima, Composição, Componentes e A
  planta de situação.
- `../../pranchas/index.html`: o cabeçalho, a navegação, o rodapé, a planta e
  a linha de meses a reaproveitar.
- `../../pranchas/map.html`: a data em texto e a linha de meses de cada
  sítio.
- `../../docs/ROADMAP.md` › Fase 4 › Formato e lista de pranchas.
