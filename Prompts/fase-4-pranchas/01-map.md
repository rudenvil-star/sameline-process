# Fase 4 — Prancha: Capacity Map

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, e que este prompt não
autoriza, pare e proponha a adição; não invente na prancha.

## 2. Tarefa

Construa `pranchas/map.html`: os 16 sítios que a Sameline tem em Bridge Lease
no fim de 2035, por região, com MW e data de entrega, como se fosse o Capacity
Map do site — a tela em que um operador de data center escolhe um sítio pela
data.

### O que a prancha precisa provar

Que a capacidade da Sameline é um estoque real, com data em cada sítio, e não
uma promessa: o comprador vê onde, quanto e quando antes de falar com alguém.
Serve ao critério de cuidado — os números da Home viram uma lista que fecha —
e ao de originalidade, porque o produto é a data, não o terreno.

### Primeiro, o cânone

O cânone tem os totais, não a lista. Este prompt autoriza **uma** adição,
feita **antes** da prancha: a subseção `EMPRESA.md` › Lugares e datas ›
Sítios em Bridge Lease no fim de 2035, com uma linha por sítio:

| Coluna | Regra |
| --- | --- |
| Sítio | município real da região e número de dois dígitos, como Maracanaú 01. O número conta todos os sítios comprados no município; Maracanaú 01, entregue em 2031, já existe |
| Região | uma das sete de Portfólio no fim de 2035 |
| MW | demanda contratada do sítio |
| Bridge Lease desde | o ano da assinatura |
| Entrega | mês e ano da saída da fábrica, que é o dia da troca de titular |
| Estado | validado, com comprador, ou aberto à reserva |
| Data | confirmada, se a fábrica já deu o aviso de 180 dias, ou planejada |

As contas que a lista precisa fechar, conferidas e escritas no cânone ao lado
da tabela:

- **por região**, os sítios e os MW de Portfólio no fim de 2035, coluna Em
  Bridge Lease: 16 sítios e 390 MW no total;
- **por ano de assinatura**, o que sobra de Por ano depois das 22 entregas:
  3 sítios e 68 MW assinados até 2032; 5 e 122 em 2033; 4 e 100 em 2034; 4 e
  100 em 2035 — total de 16 e 390;
- **quatro sítios validados**, com entrega em 2036, como diz Números de 2035 ›
  Validações; os outros doze, abertos;
- **toda entrega depois de dezembro de 2035**, e os sítios mais antigos
  entregando primeiro;
- **data confirmada** só até 180 dias depois de dezembro de 2035, pela regra
  de Produto › A jornada do vendedor › Saída; as demais, planejadas;
- **sítio aberto** com entrega a pelo menos 14 meses de dezembro de 2035, o
  prazo médio da reserva à troca, em Números de 2035;
- **tamanho** entre 15 e 40 MW, perto da média de 25 MW.

Se as contas não fecharem juntas — por região e por ano ao mesmo tempo —,
pare e relate antes de forçar um número.

Nomes de distribuidora real não entram, nem no cânone nem na prancha: a
distribuidora aparece como "the local utility" ou pela região
(`AGENTS.md` › Ficção honesta). Municípios reais entram como lugar, que é
contexto. Preço por sítio também não entra: é do Site File.

### Conteúdo

Blocos, na ordem:

1. **Abertura escura** — o olho "Capacity Map", um `h1` na voz do `GUIA.md`,
   e os totais: 390 MW em 16 sítios, sete regiões, "as of December 2035".
2. **O mapa** — as sete regiões num desenho esquemático em SVG, cada uma com
   os MW em Bridge Lease. Posição aproximada pela geografia real; sem o
   contorno do país, se ele não couber bem. O desenho tem texto alternativo, e
   os números do desenho também estão em texto na página.
3. **Os sítios por data** — os 16, em ordem de entrega, com sítio, região, MW,
   mês de entrega, estado e se a data é confirmada ou planejada. A data é a
   lima, pela regra do `GUIA.md`. Vale reaproveitar a linha de meses do
   `base.css`, com `--meses` e `--antes`, para mostrar onde cada entrega cai
   de 2036 em diante.
4. **Como reservar** — os passos Reservation e Validation de Produto › A
   jornada do comprador, com os percentuais.
5. **Rodapé** — o da Home.

### Pré-condições

- `pranchas/base.css` e `pranchas/GUIA.md` existem; a Home está aprovada.
- A lista dos 16 sítios está no cânone, com as contas fechando.

### Critérios de aceite

1. A página mostra os 16 sítios, e a soma na tela dá 390 MW, por região e no
   total.
2. Todo fato visível está no cânone, e as contas da lista fecham por região,
   por ano de assinatura e com as quatro validações de 2036.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. No celular, a lista de sítios se lê sem rolagem horizontal.
5. A navegação marca Capacity Map como a página atual, com
   `aria-current="page"`, e segue sem link.

### Validação

- `node scripts/captura.mjs pranchas/map.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- As contas da lista refeitas no handoff, por região e por ano.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links, a publicação e
  qualquer mudança na Home.
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha.
- Altere o cânone só para a subseção Sítios em Bridge Lease no fim de 2035.
- Sem dependência. JavaScript: nenhum. Nada de filtro ou botão que não
  funciona.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › Produto, Números de 2035, Lugares e datas ›
  Portfólio no fim de 2035 e Por ano, e Modelo de negócio › Um sítio completo:
  Maracanaú 01, o modelo de um sítio.
- `../../pranchas/GUIA.md` › A regra da lima, Composição e Componentes.
- `../../pranchas/index.html`: o cabeçalho, a navegação e o rodapé a copiar.
- `../../docs/ROADMAP.md` › Fase 4 › Formato e lista de pranchas.
