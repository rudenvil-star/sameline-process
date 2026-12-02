# Fase 5 — Revisão cruzada: o site contra o cânone

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial O cânone e Ficção
honesta.

Esta é a segunda entrega da Fase 5. O risco que o `AGENTS.md` chama de mais
importante é a ficção se contradizer: um preço numa página, outro na seguinte.
As bancas da Fase 4 refizeram as contas principais e procuraram fatos fora do
cânone, mas pela leitura, sem inventário. Depois delas, entraram a faixa "The
plant leaves. The line stays.", na Home, e a nota do R$ 800, no Investors. E
os artigos da REN 1.000, a regra que sustenta o negócio, só foram lidos numa
cópia de terceiro (`../../docs/evidencias/fase-4/06-sintese.md` › Achados
conferidos, achado 9).

Antes de editar, confira `git status`.

## 2. Tarefa

Cruze o site em três direções e corrija o que não bater:

1. o cânone contra o texto oficial da REN 1.000;
2. cada página contra o cânone, fato por fato;
3. as páginas entre si, com cada conta visível refeita.

### O que a entrega precisa provar

Que o site não se contradiz: cada número, data e nome visível está no cânone
com o mesmo valor, toda conta fecha, e a regra da troca de titular foi lida no
texto oficial. Serve a "pensamento e cuidado".

### Quem roda

Uma IA, numa sessão nova; ela também corrige. A recomendada é o Codex: as
páginas e o cânone foram escritos no Claude Code, e esta leitura é de quem não
os escreveu.

### Antes de rodar

- A navegação aceita, no commit `4edc473`.
- O texto oficial da REN 1.000, que o proprietário salvou no navegador em
  02/12/2026, às 4h46, porque o site da ANEEL recusa leitura automática:
  `tmp/ren20211000.mhtml`, da página
  <https://www2.aneel.gov.br/cedoc/ren20211000.html>. O agente não baixa o
  texto de novo nem contorna o bloqueio.

O arquivo é MHTML, o arquivo único do navegador. Para ler:

- o texto está na primeira parte `text/html`, em quoted-printable e UTF-8.
  Decodifique antes de buscar: as quebras do quoted-printable cortam
  palavras, e um `grep` direto por "Art. 139" pode falhar;
- o texto compilado traz redação revogada riscada (`line-through`) e notas
  como "(Redação dada pela REN ANEEL 1.059, de 07.02.2023)". Cite só a
  redação vigente;
- as notas vão até a RN 1.150, de 27/01/2026, e a cópia do LegisWeb vai até a
  RN 1.174/2026. Confira na cópia se alguma alteração posterior toca os
  artigos citados.

### A REN 1.000 no texto oficial

Liste com `grep` toda citação da REN 1.000 no cânone e nas páginas, onde ela
aparece como "REN 1,000" e "Normative Resolution 1,000". O ponto de partida,
de 02/12/2026:

| Artigo                             | O que o cânone diz                                                                                                                                           | Onde aparece                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| art. 139, I e II                   | no grupo A, o contrato muda de titular nas mesmas condições, com acordo dos dois consumidores no ato da solicitação                                          | cânone; Home, For plant owners, Investors e Story |
| arts. 139, 140, II, e 142          | a troca encerra o vínculo da fábrica, e o contrato segue com o comprador; que ela não gere a cobrança por encerramento antecipado é `[premissa]`, uma lacuna | cânone                                            |
| arts. 140, § 7º, e 142, I          | encerrar antes do fim custa 6 meses de demanda em 69 ou 138 kV, mais um mínimo pelos meses que faltam                                                        | cânone; For plant owners                          |
| art. 140, § 9º                     | contrato encerrado deixa a instalação desativada até uma conexão nova                                                                                        | cânone; For plant owners                          |
| art. 155                           | reduzir a demanda pede 180 dias de aviso                                                                                                                     | cânone; For plant owners                          |
| art. 63, II, e parágrafo único, II | aumentar a demanda pede orçamento; a carga que torna a troca tecnicamente impossível vira conexão nova                                                       | cânone                                            |

Para cada citação, registre o trecho oficial, palavra por palavra, só o inciso
ou parágrafo que importa; se ele diz o que o cânone diz; e o destino.

Se o texto oficial confirmar, o cânone passa a citá-lo: a entrada da REN em
Fontes ganha o endereço, a versão e a data, e os fatos dela perdem a marca
"cópia de terceiro". Se ele mudar a tese — a troca de titular, o prazo ou o
custo de sair —, pare e leve ao proprietário antes de mexer no cânone.

### Cada página contra o cânone

Faça o inventário de tudo o que é fato no texto visível das seis páginas:
número, data, nome de pessoa, empresa, lugar e produto, citação, fonte e
artigo.

- O texto visível inclui o SVG dos gráficos e do mapa, `alt`, `aria-label`,
  `title`, o `<title>` da página e o texto que o CSS gera, como o "Date: " do
  `map.html`.
- Liste os números por script, para que nenhum escape da leitura: todo trecho
  com algarismo e os números por extenso, como "eighteen". As páginas põem
  `&nbsp;` entre o símbolo e o número, como em `R$&nbsp;800`: decodifique as
  entidades antes de buscar. O script fica em `tmp/`, sem dependência.
- O cânone escreve em português, e o site, em inglês: 1.200 no cânone é 1,200
  no site, e 10,75 é 10.75.
- Uma linha por fato, não por ocorrência, com as páginas onde ele aparece e a
  seção do cânone que o guarda.

Cada fato recebe um estado:

- **igual:** está no cânone com o mesmo valor; citação e nome de produto,
  letra por letra;
- **conta:** sai de números do cânone, e a conta foi refeita;
- **diverge:** o cânone tem outro valor;
- **fora:** o cânone não tem.

Fato público na página, com fonte, é `[fato]` ou `[agendado]` no cânone, com a
mesma fonte; premissa não aparece como dado público. Nome fictício que o
cânone não registra como buscado na web é **fora**. Empresa, pessoa ou
instituição real aparece só como contexto ou fonte.

### As páginas entre si e as contas

- **O mesmo fato, o mesmo valor:** todo fato que aparece em mais de uma página
  tem um valor só, com o mesmo arredondamento. "Jun" numa tabela e "June" no
  texto não é erro.
- **Toda conta visível refeita:** soma, total, diferença entre datas,
  porcentagem, preço vezes MW. O ponto de partida é o item 5 de
  `../fase-4-pranchas/06-banca.md` › O pedido à banca. Acrescente os meses da
  faixa da Home, que entraram depois das bancas.

### O destino de cada achado

Como na Fase 4:

- **Erro:** fato com outro valor, conta que não fecha, o mesmo fato com dois
  valores, artigo que o texto oficial não confirma. Corrija nesta tarefa; a
  página segue o cânone. Se o erro estiver no cânone, corrija em `EMPRESA.md`,
  refaça as contas que dependem dele e procure cada uso (`grep -rn "<fato>"
  pranchas/`).
- **Decisão:** fato fora do cânone, tese mudada pela REN, ou mudança de bloco,
  voz ou composição. Vai ao proprietário com alternativas e uma recomendação, e
  só entra depois do aceite dele.
- **Rejeitado:** falso positivo ou fora do escopo, com a razão.

### Tempo

No máximo 2h. Se não couber, nesta ordem: a REN, os fatos em mais de uma
página, as contas e o resto do inventário. A revisão diz o que ficou de fora.

### Entregáveis

- `../../docs/evidencias/fase-5/02-revisao-cruzada.md`, com até 800 palavras
  fora as tabelas:
  1. cabeçalho: a IA e o modelo, a data, o commit lido e a versão do texto
     oficial;
  2. por página, quantos fatos há em cada estado;
  3. a REN 1.000, com os trechos oficiais;
  4. os achados, com o destino de cada um;
  5. os fatos em mais de uma página e as contas refeitas;
  6. as decisões para o proprietário.
- `../../docs/evidencias/fase-5/02-inventario.md`: o inventário inteiro, uma
  linha por fato, e quantos trechos com número o script achou em cada página.
- As páginas e o cânone com os erros corrigidos. Se o cânone mudar, o Estado,
  no topo dele, ganha uma frase com a data e este prompt.
- `../../docs/ROADMAP.md`: a próxima ação.
- `../../Prompts/README.md`: este prompt em `entregue`.
- `../../docs/PROCESSO.md`: a entrada no diário e a linha da ferramenta em
  Ferramentas de IA usadas.

### Critérios de aceite

1. Todo trecho com número que o script achou está no inventário, e a contagem
   de cada página fecha.
2. Cada fato tem um estado, e cada conta visível foi refeita.
3. Todo fato que aparece em mais de uma página tem um valor só.
4. Cada citação da REN tem o trecho oficial ao lado, e a revisão diz se
   alguma alteração posterior à RN 1.150 toca os artigos citados.
5. Os erros estão corrigidos, nenhum valor antigo sobrou, e a captura das seis
   páginas não tem aviso.
6. Nenhum fato novo, bloco ou mudança de voz entrou sem o aceite do
   proprietário.

### Validação

- `node scripts/captura.mjs` com as seis páginas na mesma chamada. Compare as
  alturas do celular com as de hoje: index 6258, map 7055, site 9466, sell
  7545, model 12622, story 5299. O Investors está a 38 px do limite de 15
  telas: uma correção ali não pode alongar o texto.
- `grep -rn` de cada valor corrigido, em `pranchas/` e `docs/EMPRESA.md`.
- A lista de `AGENTS.md` › Revisão de prancha, para cada página mexida.

## 3. Restrições

- Fora do escopo:
  - a conferência em 390×844 e a hospedagem, que têm prompt próprio;
  - texto, voz e composição, salvo onde um fato está errado;
  - os fundadores, paródia deliberada (`EMPRESA.md` › Pessoas fictícias);
  - o que a Fase 4 já decidiu ou rejeitou: D1 a D5 e os achados 5, 11 e 15 de
    `06-sintese.md`.
- O cânone só muda para corrigir erro e para trocar a fonte da REN.
- Não edite parecer bruto nem evidência de fase anterior.
- Sem dependência. Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../AGENTS.md` › O cânone, Ficção honesta e Revisão de prancha.
- `../../docs/EMPRESA.md`, inteiro.
- `../../docs/evidencias/fase-4/06-sintese.md` › Achados conferidos e Contas
  do agente principal.
- `../../Prompts/fase-4-pranchas/06-banca.md` › O pedido à banca, item 5, e A
  síntese, para os destinos.
- `../../docs/evidencias/fase-2/01-conexao.md`: a leitura da REN na cópia do
  LegisWeb.
- `../../scripts/captura.mjs`.
