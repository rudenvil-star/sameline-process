# Fase 4 — Prancha: For plant owners

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, pare e proponha a adição;
não invente na prancha.

## 2. Tarefa

Construa `pranchas/sell.html`: a página "For plant owners" do site, com o
Contract Check e a oferta de Bridge Lease, falando com o dono da fábrica que
vai se consolidar ou sair.

### O que a prancha precisa provar

Que o outro lado do mercado tem motivo para vender: sair do jeito comum custa
caro e apaga a conexão, e sair com a Sameline vira caixa anos antes da
mudança. Serve ao critério de originalidade — a empresa compra o que ia
sumir — e ao de cuidado, com as regras reais da saída e um caso com números.

### Conteúdo

Blocos, na ordem:

1. **Abertura escura** — o olho "For plant owners", um `h1` na voz do
   `GUIA.md`, falando com o dono, e o lede: a Sameline compra o imóvel e a
   posição no contrato anos antes da saída, e a fábrica segue operando, como
   titular, até sair.
2. **Sair do jeito comum** — o que o contrato custa a quem sai sem a
   Sameline: 180 dias de aviso para reduzir a demanda; 6 meses de demanda para
   encerrar antes do fim, em 69 ou 138 kV, mais um mínimo pelos meses que
   faltam; e a instalação desativada até alguém pedir conexão nova. São regras
   reais, citadas como regra (REN ANEEL 1.000), sem tom de alarme. Ao lado, a
   mesma saída com a Sameline, em três linhas.
3. **A oferta** — os quatro passos do vendedor — Contract Check,
   Pre-validation, Bridge Lease e Exit —, com mais detalhe que a Home: o que o
   Contract Check pergunta e o prazo da oferta indicativa; quantos sítios param
   na pré-validação; o que a fábrica assina no dia do Bridge Lease; o aluguel
   de 9% ao ano sobre o preço; e o aviso de 180 dias. O cartão da data, em
   lima, é a saída.
4. **Um caso** — a Fiação Jacaúna, de Maracanaú 01: o Contract Check em março
   de 2028, o Bridge Lease em novembro, R$ 51,2 mi pagos na assinatura, 32
   meses de aluguel de R$ 0,384 mi, e a saída em julho de 2031. Só números que
   o cânone já tem; uma conta nova, como o valor líquido, entra antes no
   cânone ou não entra.
5. **Os números** — a faixa escura: 1.300 Contract Checks desde 2028; 95
   sítios estudados e 38 comprados; seis de cada dez recusados na
   pré-validação; 33 das 38 plantas vindas de estados que davam incentivo de
   ICMS.
6. **Quem pode vender** — o perfil de Público: contrato de 10 a 60 MW, em 69
   ou 138 kV, numa planta que vai se consolidar ou sair; só distribuição,
   nada na rede básica. Pode ir junto da oferta.
7. **A citação** de Sérgio Benevides.
8. **Rodapé** — o da Home.

O Contract Check aparece como lista do que se pergunta, não como formulário:
nada de campo ou botão que não funciona. O preço de compra, se aparecer, é a
média do portfólio, R$ 1.600 por kW, dito como média.

### Pré-condições

- `pranchas/base.css`, `pranchas/GUIA.md` e a Home aceitos.

### Critérios de aceite

1. A página mostra o custo de sair do jeito comum, a oferta em quatro passos
   com a saída em lima, e o caso da Fiação Jacaúna.
2. Todo fato visível está no cânone, e as contas fecham: o aluguel mensal é
   9% ao ano sobre R$ 51,2 mi.
3. A captura não tem aviso em desktop 1440×900 nem em mobile 390×844.
4. Os textos dos passos não contradizem os da Home.
5. A navegação marca For plant owners como a página atual, com
   `aria-current="page"`, e segue sem link.

### Validação

- `node scripts/captura.mjs pranchas/sell.html`; olhe todas as telas e
  registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Fora do escopo: as outras pranchas, a navegação com links e a publicação.
- Token novo vai para `base.css` e é declarado no handoff; não redefina token
  dentro da prancha.
- Não altere o cânone.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/EMPRESA.md` › O problema em 2035, Público, Produto › A jornada
  do vendedor, Modelo de negócio, Mercado › A oferta, Números de 2035 e
  Pessoas fictícias.
- `../../pranchas/GUIA.md` › Voz, A regra da lima, Composição e Componentes.
- `../../pranchas/index.html`: o cabeçalho, a navegação, o rodapé e a pista
  "If you own the plant".
- `../../docs/ROADMAP.md` › Fase 4 › Formato e lista de pranchas.
