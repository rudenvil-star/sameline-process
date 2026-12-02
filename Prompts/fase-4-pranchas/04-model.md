# Fase 4 — Prancha: Investors

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, e que este prompt não
autoriza, pare e proponha a adição; não invente na prancha.

## 2. Tarefa

Construa `pranchas/model.html`: a página "Investors" do site, com o modelo de
negócio de 2035 — quem paga, quanto, quanto sobra por kW, o tamanho do
mercado e por que a empresa só existe agora —, como a página de uma empresa
que presta contas.

### O que a prancha precisa provar

Que a empresa fecha como negócio e que o momento é o de 2035. O enunciado pede
"who pays, how much, and how big the market could be" e "what makes it
possible in 2035", e esta é a página do núcleo que responde às duas. Serve aos
critérios de cuidado — as contas fecham na tela — e de originalidade, pelo
"por que 2035".

### Primeiro, o cânone

Este prompt autoriza **uma** adição, feita **antes** da prancha: a coluna
"Em Bridge Lease no fim do ano", em sítios · MW, na tabela de `EMPRESA.md` ›
Lugares e datas › Por ano, com a conta acumulada de cada ano — assinados
menos trocas — escrita abaixo da tabela. Ela tem de bater com o que o cânone
já diz: 503 MW no pico, em 2032, e 16 sítios e 390 MW em 2035.

### Conteúdo

Blocos, na ordem; os marcados "se couber" são os primeiros a sair:

1. **Abertura escura** — o olho "Investors", um `h1` na voz do `GUIA.md`, e
   três números de 2035: receita de R$ 536 mi, EBITDA de R$ 161 mi, 30% da
   receita, e resultado de R$ 135 mi depois dos juros.
2. **Quem paga, quanto e quando** — a tabela de Modelo de negócio: o
   comprador, R$ 3.000 por kW, em 10%, 40% e 50%; a fábrica, R$ 144 por kW ao
   ano, até sair.
3. **Um kW, do estudo à entrega** — uma cascata: R$ 3.000 da venda e R$ 432
   de aluguel, menos R$ 2.044 de custo (1.600 + 300 + 24 + 120); sobram
   R$ 1.388, 46% do preço.
4. **O portfólio, ano a ano** — de 2028 a 2035, os Bridge Leases assinados e
   as trocas de titular, e os MW em Bridge Lease no fim de cada ano: o pico de
   503 MW em 2032, com R$ 805 mi de capital, e os 390 MW de 2035.
5. **2035 em números** — a faixa escura: receita, margem bruta, EBITDA,
   juros, resultado, capital nos sítios, dívida, pessoas, compradores e
   distribuidoras.
6. **O mercado** — TAM, SAM e SOM, em GW e em reais; a participação de 24% do
   SAM; a sensibilidade do cenário baixo, numa linha; e a tomada contra a
   obra: menos de um décimo.
7. **Por que 2035** — as quatro coisas que só coincidem na década de 2030 e a
   linha de marcos de 2021 a 2035 de Por que só em 2035: a regra, a reforma,
   a fila da rede, a Sameline. Fato real com o nome da norma; premissa dita
   como premissa.
8. **Por que ela dominou** (se couber) — o canal, a validação, o dado, a
   liquidez, e quem tentou competir.
9. **Um sítio, do começo ao fim** (se couber) — Maracanaú 01: R$ 108,3 mi
   entram, R$ 65,4 mi saem, lucro de R$ 42,9 mi em 41 meses, TIR de 28% ao
   ano e 50% no capital próprio, com a dívida.
10. **Rodapé** — o da Home.

### Cuidados com os números

- **As duas margens não se misturam.** 32% é a margem bruta das vendas de
  2035, sem aluguel; 46% é a margem por kW, do estudo à entrega, com três anos
  de aluguel. Cada uma diz de onde vem.
- **Depois de 2035, nada de entregas por ano.** 2036 tem só os quatro sítios
  validados, 98 MW, contra 160 MW em 2035, e a queda pede uma explicação que o
  cânone não tem. O estoque aparece como 390 MW em Bridge Lease, com entrega
  de 2036 a 2038. Se a página precisar da curva futura, pare e proponha.
- **Série que o cânone não tem não entra**, como a receita de outros anos.
- **Reais de 2026**, como no cânone: uma nota diz uma vez que os valores
  estão em reais constantes de 2026.
- **Gráficos** em SVG ou CSS, sem biblioteca, com o número escrito em cada
  barra e texto alternativo. A lima não pinta barra, porque não é data. Se o
  agente tiver uma skill de visualização de dados — no Claude Code,
  `dataviz` —, carregue-a antes do primeiro gráfico.
- **No celular**, tabela larga vira lista, sem rolagem horizontal.

### Pré-condições

- `pranchas/base.css`, `pranchas/GUIA.md` e a Home aceitos.
- A coluna "Em Bridge Lease no fim do ano" no cânone, antes da prancha.

### Critérios de aceite

1. A página responde, sem procurar, quem paga, quanto, quanto sobra por kW, o
   tamanho do mercado e por que só em 2035.
2. Todo fato visível está no cânone, e as contas fecham na tela: a cascata dá
   R$ 1.388; a receita dá R$ 480 mi de vendas mais R$ 56 mi de aluguel; o
   EBITDA dá R$ 153 mi mais R$ 56 mi menos R$ 48 mi; SOM < SAM < TAM.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. Os gráficos têm texto alternativo e o número de cada barra em texto.
5. A navegação marca Investors como a página atual, com
   `aria-current="page"`, e segue sem link.

### Validação

- `node scripts/captura.mjs pranchas/model.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- As contas da página refeitas no handoff, uma por bloco.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links e a publicação.
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha.
- Altere o cânone só para a coluna de Por ano.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › Por que só em 2035, Por que ela dominou, Modelo
  de negócio, Mercado, Números de 2035 e Lugares e datas › Por ano.
- `../../docs/CASE.md` › Enunciado e Nossa leitura.
- `../../pranchas/GUIA.md` › Paleta, A regra da lima, Composição e
  Componentes.
- `../../pranchas/index.html`: o cabeçalho, a navegação, o rodapé e a faixa
  dos números.
- `../../docs/ROADMAP.md` › Fase 4 › Formato e lista de pranchas.
