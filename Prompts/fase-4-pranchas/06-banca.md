# Fase 4 — Crítica: a banca lê o site

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial Papel: banca, O cânone,
Ficção honesta e Agentes.

A saída da Fase 4 pede as pranchas do núcleo aprovadas e revisadas pela banca
(`../../docs/ROADMAP.md` › Fase 4). O site tem seis páginas: o núcleo — a
Home, o Capacity Map, o Site File, For plant owners e Investors — e a Story,
que o proprietário decidiu manter. Rode este prompt quando as seis estiverem
aceitas. As pranchas foram escritas e revisadas pelo mesmo agente; esta é a
primeira leitura de fora.

O prompt roda em duas IAs, em sessões separadas. Faça só a parte da sua
ferramenta, em Ordem e quem escreve.

## 2. Tarefa

No modo **criticar**, aplicado ao site: a `banca` lê as pranchas no Codex e no
Claude Code, com o mesmo pedido. O agente principal confere cada achado,
corrige os erros e leva ao proprietário o que for decisão.

### Ordem e quem escreve

Uma IA de cada vez, nunca as duas ao mesmo tempo: um escritor por arquivo.

| Parte | Ferramenta  | O que faz                                                                             | Escreve                                                |
| ----- | ----------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| A     | Codex       | monta a pasta da banca, roda o papel `banca` com o pedido e grava a resposta          | `06-banca-codex.md` e a entrada do Codex no diário     |
| B     | Claude Code | monta a pasta de novo, roda o subagente `banca` com o mesmo pedido e grava a resposta | `06-banca-claude.md`                                   |
| C     | Claude Code | com os dois pareceres gravados: a síntese, as correções e o handoff                   | `06-sintese.md`, pranchas, Roadmap, fila e diário      |

A ordem recomendada é A, B e C. Se o Claude Code vier primeiro, a parte B vai
antes, e a C espera o parecer do Codex. O Codex não escreve síntese, prancha,
cânone, Roadmap nem fila.

### A pasta da banca

Como na Fase 2, a banca lê uma pasta que só tem o que ela pode ler. Antes de
cada rodada:

1. rode `node scripts/captura.mjs` para cada uma das seis páginas, uma por
   vez;
2. esvazie `tmp/banca-04/`, que fica fora do Git;
3. copie para ela, e mais nada:
   - `docs/CASE.md`, como `tmp/banca-04/CASE.md`;
   - `pranchas/` inteira, com `assets/`, como `tmp/banca-04/pranchas/`;
   - as capturas das seis páginas, de `tmp/capturas/`, como
     `tmp/banca-04/capturas/`;
   - `docs/EMPRESA.md`, como `tmp/banca-04/EMPRESA.md`.

As pranchas não mudam entre as partes A e B: as duas bancas leem o mesmo site.

### O pedido à banca

Passe o texto abaixo palavra por palavra, sem acrescentar contexto nem opinião
sobre o site. Os caminhos partem da raiz do repositório.

```text
O seu papel é o de AGENTS.md › Papel: banca, e os critérios estão em
tmp/banca-04/CASE.md › Enunciado.

O objeto desta rodada é o site de uma empresa fictícia de 2035: as páginas
em tmp/banca-04/pranchas/ e as capturas delas em tmp/banca-04/capturas/, em
desktop 1440×900 e em celular 390×844. A banca real verá só o link do site.

Leia em duas etapas. Primeiro, só as capturas e as páginas, e responda os
itens 2 a 4 antes de abrir qualquer outro arquivo: é a leitura que a banca
real fará. Depois, tmp/banca-04/EMPRESA.md, o cânone da ficção, para os
itens 5 a 7. Se a sua ferramenta não abrir imagem, diga no item 1 e avalie
pelas páginas.

Fora o AGENTS.md, leia e busque só em tmp/banca-04/. O resto do repositório
traz críticas e notas anteriores, que ancorariam a sua. A web serve para
conferir se um nome fictício existe de verdade.

Responda em português, com estes nove itens:

1. Li: cada arquivo e cada página da web que você abriu, na ordem.
2. Em um minuto, só pelo site: para quem é a empresa, como ela resolve o
   problema e o que a torna possível em 2035. Para cada resposta, diga em
   que página a achou, ou que não achou.
3. Notas de 1 a 5, como num case entre cem, com até duas linhas de
   justificativa cada: originalidade; pensamento e cuidado. O uso de IA mede
   o processo e não leva nota aqui. Diga em uma linha se o site parece
   empresa real ou mockup, e por quê, e em outra se a empresa cai em
   "X com IA".
4. A página mais forte e a mais fraca, com a razão.
5. Contas refeitas na tela, numa tabela com o número, a página, a conta
   refeita e se fecha:
   - as somas do Capacity Map, por região e no total;
   - as parcelas e o preço do Site File;
   - a margem por kW, a receita, o EBITDA e o resultado de 2035, no
     Investors;
   - TAM, SAM, SOM e a participação;
   - as datas da Story, em ordem e iguais às das outras páginas;
   - todo número que aparece em mais de uma página: o valor é o mesmo?
   Acrescente qualquer outro número que pareça não fechar.
6. Fatos fora do cânone: todo número, data, nome ou citação visível que não
   está em EMPRESA.md, ou que está lá com outro valor.
7. Achados, do mais grave para o menos, no formato de Papel: banca. Procure
   em especial:
   - texto cortado ou sobreposto nas capturas; rolagem horizontal ou quebra
     no celular; placeholder;
   - o mesmo fato com valores diferentes entre páginas;
   - promessa sem número, ou voz que muda de uma página para outra;
   - elemento que parece link ou botão e não faz nada;
   - um "por que 2035" fraco ou difícil de achar;
   - empresa, pessoa, marca ou instituição real em papel de cliente,
     parceira, investidora ou autora de depoimento; nome fictício igual ao
     de uma empresa real.
8. Veredito, uma de três respostas: o site está pronto para publicar; pronto
   depois das correções marcadas "bloqueia"; ou não está, e por quê.
9. As duas frases finais de Papel: banca: o que faria você lembrar deste
   case entre cem, e o que faria você descartá-lo.

No máximo 1.200 palavras, fora a tabela de contas. Somente leitura: não
edite, não crie subagentes, não delegue.
```

### A síntese

A parte C, em `../../docs/evidencias/fase-4/06-sintese.md`, com até 800
palavras fora as tabelas:

1. **O minuto da banca.** As respostas das duas ao item 2, lado a lado: o que
   o site diz sem que se procure, e o que nenhuma das duas achou.
2. **Notas e vereditos** das duas bancas, lado a lado.
3. **Achados conferidos.** A banca erra com a mesma confiança com que acerta:
   confira cada achado na prancha, na captura e no cânone, e refaça cada conta
   que ele aponta, antes de corrigir. Numa tabela: o achado; quem o viu,
   Codex, Claude ou as duas; a severidade que cada uma deu; confirmado ou
   falso positivo, com a razão; e o destino.
4. **Divergência entre as IAs:** nota que difere em dois pontos ou mais,
   achado que só uma viu, conta que uma fechou e a outra não.
5. **Vazamento:** se a lista "Li" de uma banca sai da pasta e da web, o que
   ela leu e o que isso contamina.

O destino de cada achado confirmado:

- **Erro:** fato fora do cânone ou com outro valor, conta que não fecha, texto
  cortado, placeholder, quebra no celular. Corrija na prancha nesta tarefa e
  recapture. Se o erro estiver no cânone, corrija em `EMPRESA.md`, refaça as
  contas que dependem dele e procure cada uso (`grep -rn "<fato>"
  pranchas/`).
- **Decisão:** bloco novo, mudança de composição ou de voz, ou qualquer fato
  novo no cânone. Vai ao proprietário no handoff, com alternativas e uma
  recomendação, e só entra depois do aceite dele.
- **Rejeitado:** falso positivo, ou fora do escopo. A razão fica na síntese.

Os fundadores são paródia deliberada, decisão do proprietário (`EMPRESA.md` ›
Pessoas fictícias). Achado sobre eles não muda a página: a síntese registra a
reação de cada banca, e ela vai ao proprietário.

### Evidência

- O parecer bruto não se edita, nem para corrigir um erro da banca: a
  correção fica na síntese.
- Fato novo trazido por uma banca, como um nome real igual a um fictício, só
  vai ao proprietário depois de o agente principal reabrir a fonte, com link e
  data de consulta.

### Entregáveis

- `../../docs/evidencias/fase-4/06-banca-codex.md` e `06-banca-claude.md`: os
  pareceres brutos, sem edição, com o cabeçalho de
  `../../docs/evidencias/fase-2/03-banca-claude.md`: a IA e o modelo, a data e
  a pasta que a banca leu.
- `../../docs/evidencias/fase-4/06-sintese.md`.
- As pranchas com os erros corrigidos e as capturas refeitas sem aviso.
- `../../docs/ROADMAP.md`: a Fase 4 em `aguardando aceite` até o proprietário
  decidir, e em `concluída` depois, com a próxima ação apontando a Fase 5.
- `../../Prompts/README.md`: o prompt 06 em `entregue` e, depois do aceite, em
  `aceito`.
- `../../docs/PROCESSO.md`: uma entrada do Codex e uma do Claude Code, e a
  linha de cada ferramenta em Ferramentas de IA usadas.

### Critérios de aceite

1. Dois pareceres brutos, um de cada IA, com os nove itens do pedido. Se uma
   IA falhar, o diário diz como, e ninguém escreve o parecer por ela.
2. A lista "Li" de cada parecer não sai da pasta e da web; se sair, a síntese
   registra o vazamento.
3. Cada achado foi conferido antes de virar correção, e a síntese diz se foi
   confirmado ou falso positivo, com a razão.
4. Os erros confirmados estão corrigidos, e a captura de cada prancha mexida
   não tem aviso.
5. Nenhuma decisão de conteúdo e nenhum fato novo entraram sem o aceite do
   proprietário.
6. O commit da Fase 4 só acontece com a autorização dele.

## 3. Restrições

- A banca: até três buscas na web, por IA. O prompt inteiro: 1h30, no máximo.
- Não crie prancha nova, e não amplie as que existem: a correção mexe no que
  está lá, e bloco novo é decisão.
- Não edite parecer bruto, desta rodada ou das anteriores.
- Não faça commit sem a autorização do proprietário.

## 4. Referências

- `../../AGENTS.md` › Papel: banca, O cânone, Ficção honesta, Revisão de
  prancha e Agentes.
- `../../docs/CASE.md` › Enunciado e Nossa leitura.
- `../../docs/EMPRESA.md`, inteiro.
- `../../Prompts/fase-2-canone/03-banca.md`: o modelo desta rodada.
