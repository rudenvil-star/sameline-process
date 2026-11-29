# Fase 1 — Exploração: a lista longa de empresas para 2035

Este prompt foi escrito para rodar em mais de uma IA, cada uma sem ver a
resposta das outras. A comparação entre elas faz parte do método.

- **Claude Code ou Codex, neste repositório:** execute a partir da Âncora.
- **Outra IA** (ChatGPT, Gemini e outras): cole este prompt inteiro e, logo
  depois, o conteúdo de `docs/CASE.md` e de `docs/IDEIAS.md` › Tendências. A
  resposta volta ao repositório pelo agente principal.

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o — fora do repositório, ignore esta
linha.

Leia `../../docs/CASE.md` e `../../docs/IDEIAS.md` › Tendências e Filtro. As
ideias partem do mapa de tendências; o que já está em Descartadas não volta.

## 2. Tarefa

No modo **divergir**, proponha **25 empresas** que existiriam e dominariam o
seu mercado em 2035.

### Cada empresa

- **Nome provisório.**
- **Em uma frase:** o que ela faz, para quem.
- **Problema em 2035:** quem sofre, e quanto.
- **Por que só em 2035:** a virada do mapa que a torna possível — cite qual. "A
  IA ficou melhor" não basta.
- **Quem paga, e quanto:** ordem de grandeza.
- **Por que ela domina:** o fosso — efeito de rede, dado próprio,
  infraestrutura, regulação, custo de troca.
- **O que se mostra nas pranchas:** que telas, que página, que momento do
  produto convence alguém de que ela existe.
- **Origem:** tensões ou cruzamentos do mapa de onde ela veio.

### Diversidade obrigatória

- Pelo menos oito ideias nascem de um **cruzamento** de duas viradas.
- Pelo menos cinco ideias não têm o Brasil como mercado principal.
- Pelo menos cinco ideias não têm software como produto principal.
- Nenhum setor aparece mais de quatro vezes.

### Evite

"X com IA", "Uber de X", marketplace genérico, chatbot, aplicativo de bem-estar
genérico e "plataforma que conecta A a B" — a não ser que o mecanismo seja
realmente novo, e a ideia diga qual é.

### Fecho

Marque as suas três favoritas e diga, em uma linha cada, por quê. Diga também
qual ideia você acha mais arriscada e que ainda assim valeria a aposta.

### Entregáveis

- A resposta bruta de cada IA, sem edição, em
  `docs/evidencias/fase-1/02-<ia>.md` — é a evidência do vídeo.
- `IDEIAS.md` › Lista longa, com a origem de cada ideia: qual IA a propôs, ou o
  proprietário. Ideias parecidas de IAs diferentes viram uma só, com as duas
  origens.
- `IDEIAS.md` › Divergência entre IAs, quando houver mais de uma resposta: onde
  convergiram, onde divergiram, o que só uma viu.
- Entrada em `docs/PROCESSO.md`.

### Critérios de aceite

1. São 25 ideias, cada uma com todos os campos.
2. Cada ideia cita a virada ou o cruzamento de origem.
3. As quatro regras de diversidade foram cumpridas.
4. Nenhuma decisão foi tomada: as favoritas são recomendação, não escolha.

## 3. Restrições

- Não escreva em `EMPRESA.md`.
- Não aplique o filtro nem corte ideias: isso é o prompt 03.
- Não faça commit.

## 4. Referências

- `../../docs/CASE.md` › Enunciado e Nossa leitura.
- `../../docs/IDEIAS.md` › Tendências, Filtro e Descartadas.
