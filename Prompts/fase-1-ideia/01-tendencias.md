# Fase 1 — Exploração: o que muda entre 2026 e 2035

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Leia `../../docs/CASE.md` e `../../docs/IDEIAS.md` › Filtro: o mapa que este
prompt produz é a matéria-prima das ideias, e o filtro diz o que elas vão
precisar provar. Se `IDEIAS.md` › Tendências já estiver preenchida, pare e diga.

## 2. Tarefa

Mapeie, no modo **divergir**, as mudanças entre 2026 e 2035 que criam problemas
novos ou liberam soluções que hoje não são possíveis.

O foco são as **viradas datadas**: prazos regulatórios, patentes que expiram,
cruzamentos demográficos, curvas de custo que atravessam um limiar,
infraestrutura que entra em operação. Elas respondem "por que só em 2035"
melhor que qualquer tendência vaga, e esse é o ponto mais difícil do case.

Escopo: o mundo, com atenção especial ao Brasil e à América Latina.

### Frentes

As três frentes são independentes e podem rodar em paralelo, uma por agente.

- **A. Tecnologia** — IA e agentes, robótica, computação e criptografia,
  espaço, energia e armazenamento, biotecnologia.
- **B. Pessoas e economia** — demografia e envelhecimento, trabalho, saúde,
  educação, finanças e pagamentos, confiança, identidade e mídia sintética.
- **C. Planeta e regras** — clima (calor, água, eventos extremos, seguro),
  carbono e mercados regulados, agro e alimentos, minerais críticos, cidades e
  mobilidade, reformas regulatórias e tributárias.

### Formato de cada mudança

- **Nome curto.**
- **Fato 2026:** número ou evento recente, com link da fonte e data.
- **Virada até 2035:** o que muda e em que ano. `[agendado]` se for lei, prazo,
  patente, contrato ou obra com data; `[projeção — fonte]` se for projeção.
- **Tensão:** o problema novo que surge ou a solução que fica possível, e para
  quem — concreto: quem sofre, e quanto.
- **Evidência:** alta (fato agendado, fonte primária), média (projeção de fonte
  reconhecida) ou baixa (opinião ou especulação).

### Síntese

Depois das três frentes:

- as **dez tensões mais promissoras** para um case — as que juntam virada
  datada, dor clara e pagador identificável;
- os **cruzamentos**: duas viradas que juntas criam algo que nenhuma cria
  sozinha. É onde a originalidade costuma estar.

### Entregáveis

- `IDEIAS.md` › Tendências preenchida: as três frentes, as dez tensões e os
  cruzamentos.
- Entrada em `docs/PROCESSO.md`.

### Critérios de aceite

1. Cada frente tem pelo menos oito mudanças.
2. Todo fato de 2026 tem link e data; toda projeção cita a sua fonte.
3. Pelo menos dez viradas têm ano definido entre 2026 e 2035.
4. Nenhuma ideia de empresa aparece ainda: tensões, não soluções. Misturar cedo
   empobrece a divergência do prompt 02.
5. Fontes primárias têm preferência: governo, regulador, organismo
   multilateral, artigo científico, relatório anual. Notícia só sem primária.

## 3. Restrições

- Não escreva em `EMPRESA.md`.
- Não invente link: só cite o que foi aberto ou apareceu na busca. Número sem
  fonte é marcado `[premissa]`.
- Evite o óbvio sem ângulo ("a IA vai crescer"): procure a consequência de
  segunda ordem.
- Não faça commit.

## 4. Referências

- `../../docs/CASE.md` › Enunciado e Nossa leitura.
- `../../docs/IDEIAS.md` › Filtro.
