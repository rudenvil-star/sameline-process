# Fase 2 — Crítica: a banca lê o cânone

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial Papel: banca, O cânone e
Agentes.

Em 29/11/2026, o proprietário aceitou o cânone do prompt `02-canone.md`, com o
modelo de cobrança, o preço, o tamanho do portfólio e a lista de pranchas, e
pediu esta rodada antes de fechar a Fase 2. As contas do cânone foram escritas
e conferidas pelo mesmo agente; esta é a primeira leitura de fora.

O prompt roda em duas IAs, em sessões separadas. Faça só a parte da sua
ferramenta, em Ordem e quem escreve.

## 2. Tarefa

No modo **criticar**, aplicado ao cânone: a `banca` lê `docs/EMPRESA.md` no
Codex e no Claude Code, com o mesmo pedido. O agente principal confere cada
achado, corrige os erros e leva ao proprietário o que for decisão.

### Ordem e quem escreve

Uma IA de cada vez, nunca as duas ao mesmo tempo: um escritor por arquivo.

| Parte | Ferramenta  | O que faz                                                                             | Escreve                                               |
| ----- | ----------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| A     | Codex       | monta a pasta da banca, roda o papel `banca` com o pedido e grava a resposta          | `03-banca-codex.md` e a entrada do Codex no diário    |
| B     | Claude Code | monta a pasta de novo, roda o subagente `banca` com o mesmo pedido e grava a resposta | `03-banca-claude.md`                                  |
| C     | Claude Code | com os dois pareceres gravados: a síntese, as correções e o handoff                   | `03-sintese.md`, `EMPRESA.md`, Roadmap, fila e diário |

A ordem recomendada é A, B e C. Se o Claude Code vier primeiro, a parte B vai
antes, e a C espera o parecer do Codex. O Codex não escreve síntese, cânone,
Roadmap nem fila.

### A pasta da banca

Na Fase 1, uma ordem de "não leia" não isolou a banca: duas instâncias viram,
numa busca, notas que não deviam ver (`../../docs/PROCESSO.md` › 2026-11-29 —
Fase 1 — Crítica da banca às quatro finalistas). Desta vez, a banca lê uma
pasta que só tem o que ela pode ler.

Antes de cada rodada, esvazie `tmp/banca-03/`, que fica fora do Git, e copie
para ela, com os caminhos a partir da raiz:

- `docs/CASE.md`;
- `docs/EMPRESA.md`;
- `docs/evidencias/fase-2/02-fontes.md`.

Mais nada. O cânone não muda entre as partes A e B: as duas bancas leem o
mesmo texto.

### O pedido à banca

Passe o texto abaixo palavra por palavra, sem acrescentar contexto nem opinião
sobre o cânone. Os caminhos partem da raiz do repositório.

```text
O seu papel é o de AGENTS.md › Papel: banca, e os critérios estão em
tmp/banca-03/CASE.md › Enunciado.

O objeto desta rodada é o cânone de uma empresa fictícia de 2035,
tmp/banca-03/EMPRESA.md, lido inteiro, e a conferência das fontes de 2026
que o sustentam, tmp/banca-03/02-fontes.md. Ainda não há site: você avalia a
empresa como ficção, antes de ela virar páginas.

Fora o AGENTS.md, leia e busque só em tmp/banca-03/. O resto do repositório
traz críticas e notas anteriores, que ancorariam a sua. A web serve para
conferir fontes e procurar concorrentes.

Responda em português, com estes nove itens:

1. Li: cada arquivo e cada página da web que você abriu.
2. Notas de 1 a 5, como num case entre cem, com até duas linhas de
   justificativa cada:
   - originalidade;
   - pensamento e cuidado: as contas fecham, o produto é concreto, e o
     "por que 2035" se defende?
   O uso de IA mede o processo e não leva nota aqui. Diga em uma linha se a
   empresa cai em "X com IA".
3. Contas refeitas, numa tabela com o número, a seção, a conta refeita e se
   fecha:
   - receita, margem bruta, EBITDA, capital imobilizado e margem por kW, em
     Modelo de negócio e Números de 2035;
   - as somas do portfólio, por região e por ano, em Lugares e datas, contra
     os totais de Números de 2035;
   - entradas, saídas, lucro e TIR de Maracanaú 01;
   - TAM, SAM, SOM, a participação e a sensibilidade, em Mercado;
   - as datas, em ordem, e os prazos declarados batendo com elas.
   Acrescente qualquer outro número que pareça não fechar.
4. Fontes: abra até cinco links de Fontes, os que sustentam os números
   maiores, e diga se cada um diz o que o cânone diz.
5. Quem já faz isso em 2026: até três buscas na web, com link e data. Diga se
   o que existe torna a empresa derivada, ou se ela tem algo que nenhum deles
   tem.
6. O argumento mais forte contra a empresa, como está no cânone, num
   parágrafo.
7. Achados, do mais grave para o menos, no formato de Papel: banca. Procure
   em especial:
   - a mesma informação com dois valores, ou uma conta que não fecha;
   - fato de 2026 sem fonte, ou com fonte que não o sustenta; premissa sem
     conta; ficção apresentada como fato;
   - um "por que 2035" fraco: a mudança entre 2026 e 2035 é concreta e
     datada, e explica por que essa empresa não existe hoje?
   - mecanismo que não se sustenta: por que o data center não faz isso
     sozinho, por que um fundo não copia, o que acontece quando a
     distribuidora recusa;
   - empresa, pessoa ou marca real em papel de cliente, parceira, investidora
     ou autora de depoimento; nome fictício igual ao de uma empresa real.
8. Veredito, uma de três respostas: o cânone está pronto para virar site;
   pronto depois das correções marcadas "bloqueia"; ou não está, e por quê.
9. As duas frases finais de Papel: banca: o que faria você lembrar deste case
   entre cem, e o que faria você descartá-lo.

No máximo 1.200 palavras, fora a tabela de contas. Somente leitura: não
edite, não crie subagentes, não delegue.
```

### A síntese

A parte C, em `../../docs/evidencias/fase-2/03-sintese.md`, com até 800
palavras fora as tabelas:

1. **Notas e vereditos** das duas bancas, lado a lado.
2. **Achados conferidos.** A banca erra com a mesma confiança com que acerta:
   confira cada achado no cânone e refaça cada conta que ele aponta, antes de
   corrigir. Numa tabela: o achado; quem o viu, Codex, Claude ou as duas; a
   severidade que cada uma deu; confirmado ou falso positivo, com a razão; e o
   destino.
3. **Divergência entre as IAs:** nota que difere em dois pontos ou mais,
   achado ou concorrente que só uma viu, conta que uma fechou e a outra não.
4. **A Fase 1 de volta:** compare com a seção L09 das duas bancas da Fase 1 e
   diga que achados reaparecem. Achado que volta é resposta do cânone que não
   convenceu.
5. **Vazamento:** se a lista "Li" de uma banca sai da pasta e da web, o que
   ela leu e o que isso contamina.

O destino de cada achado confirmado:

- **Erro:** conta que não fecha, o mesmo fato com dois valores, data fora de
  ordem, rótulo ou fonte errados. Corrija em `EMPRESA.md` nesta tarefa. Refaça
  a conta de cada número mudado e de tudo que depende dele, e procure cada uso
  fora do cânone (`grep -rn "<fato>" docs/ --exclude-dir=evidencias`). O
  diário e as evidências ficam como estão: registram o que valia na data.
- **Decisão:** preço, modelo de cobrança, tamanho do portfólio, mecanismo,
  lista de pranchas, ou qualquer fato novo, inclusive um risco aceito novo.
  Vai ao proprietário no handoff, com alternativas e uma recomendação, e só
  entra no cânone depois do aceite dele.
- **Rejeitado:** falso positivo, ou fora do escopo. A razão fica na síntese.

### Evidência

- O parecer bruto não se edita, nem para corrigir um erro da banca: a
  correção fica na síntese.
- As contas que o agente principal refizer ficam na síntese, com o resultado.
- Fato novo trazido por uma banca, seja um concorrente, um número ou uma
  regra, só vai ao proprietário depois de o agente principal reabrir a fonte,
  com link e data de consulta.

### Entregáveis

- `../../docs/evidencias/fase-2/03-banca-codex.md` e `03-banca-claude.md`: os
  pareceres brutos, sem edição. O cabeçalho segue o de
  `fase-1/04-banca-claude.md`: a IA e o modelo, a data e a pasta que a banca
  leu.
- `../../docs/evidencias/fase-2/03-sintese.md`.
- `../../docs/EMPRESA.md` com os erros corrigidos e, depois do aceite, as
  decisões aceitas.
- `../../docs/ROADMAP.md`: a Fase 2 em `aguardando aceite` até o proprietário
  decidir, e em `concluída` depois, com a próxima ação apontando a Fase 3.
- `../../Prompts/README.md`: o prompt 03 em `entregue` e, depois do aceite, em
  `aceito`.
- `../../docs/PROCESSO.md`: uma entrada do Codex e uma do Claude Code, e a
  linha de cada ferramenta em Ferramentas de IA usadas.

### Critérios de aceite

1. Dois pareceres brutos, um de cada IA, com os nove itens do pedido. Se uma
   IA falhar, o diário diz como, e ninguém escreve o parecer por ela.
2. A lista "Li" de cada parecer não sai da pasta e da web; se sair, a síntese
   registra o vazamento.
3. Cada achado foi conferido no cânone antes de virar correção, e a síntese
   diz se foi confirmado ou se era falso positivo, com a razão.
4. Os erros confirmados estão corrigidos, e as contas continuam fechando:
   preço × volume = receita; as somas do portfólio batem com os totais;
   SOM < SAM < TAM; as datas seguem em ordem.
5. Nenhuma decisão material e nenhum fato novo entraram no cânone sem o aceite
   do proprietário.
6. O commit da Fase 2 só acontece com a autorização dele.

## 3. Restrições

- A banca: até cinco fontes abertas e três buscas, por IA. O prompt inteiro:
  1h30, no máximo.
- Não crie pranchas, nem `GUIA.md` ou `base.css`: são da Fase 3.
- Não decida o nome: Religa é provisório.
- Não amplie a empresa: a correção mexe no que existe, e seção nova é decisão.
- Não edite parecer bruto, desta rodada ou das anteriores.
- Não faça commit sem a autorização do proprietário.

## 4. Referências

- `../../AGENTS.md` › Papel: banca, O cânone, Ficção honesta e Agentes.
- `../../docs/CASE.md` › Enunciado e Nossa leitura.
- `../../docs/EMPRESA.md`, inteiro.
- `../../docs/evidencias/fase-2/02-fontes.md`.
- Só para a síntese, nunca para a banca:
  `../../docs/evidencias/fase-1/04-banca-claude.md` › L09 Religa e
  `../../docs/evidencias/fase-1/04-banca-codex.md` › L09 — Religa.
