# Fase 5 — Prancha: os valores na Story

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o, em especial O cânone e Revisão de
prancha.

Em 02/12/2026, o proprietário aceitou a segunda versão da proposta de valores,
`03-valores.md`, com a evidência em
`../../docs/evidencias/fase-5/03-valores-proposta-2.md`: "aceito os três
valores, a redação e a posição na Story". Este prompt os implementa: primeiro
no cânone, depois na Story.

Antes de editar, confira `git status`. Outra IA pode estar escrevendo em
`docs/PROCESSO.md`, `docs/ROADMAP.md` ou `Prompts/README.md`: preserve o que
não é seu, edite esses arquivos por trecho e releia antes de gravar.

## 2. Tarefa

1. Acrescente ao cânone a seção dos valores.
2. Depois, insira o bloco na Story, entre a faixa "Where we are now." e
   "An engineer and a financier.".

### O que a prancha precisa provar

Que a Sameline tem critério, não só produto: três princípios, cada um provado
por uma prática, logo antes das pessoas que os tomaram. Serve a
"originalidade" e a "pensamento e cuidado".

### O texto aceito

Palavra por palavra. Só a tipografia muda: apóstrofo curvo (’), como no resto
do site.

| Parte          | Texto                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| olho           | Values                                                                                                                          |
| `h2`           | What we won’t trade.                                                                                                            |
| valor 1, `h3`  | Certainty before size.                                                                                                          |
| valor 1, texto | A map you can plan on beats a bigger one. Six in ten sites stop before we buy.                                                  |
| valor 2, `h3`  | Whoever sets the date carries the risk.                                                                                         |
| valor 2, texto | If a plant leaves before a buyer’s load is approved, we pay its contracted demand until we resell.                              |
| valor 3, `h3`  | No side doors.                                                                                                                  |
| valor 3, texto | We work by the public rule. Utilities are neither our clients nor our partners, and we never sell more than the contract holds. |

Nenhuma palavra muda sem aceite. Se a captura pedir troca, é decisão do
proprietário, com alternativas e uma recomendação.

### O cânone

Este prompt autoriza uma seção nova em `EMPRESA.md`, **Valores**, entre "Por
que ela dominou" e "Modelo de negócio", escrita antes de a Story mudar:

- uma frase de abertura: os valores são uma leitura das práticas do cânone,
  aceita pelo proprietário em 02/12/2026, e não acrescentam fato;
- uma tabela com o valor em português, o título e o texto em inglês, como no
  site, e a prática de origem, com a seção:

  | Valor                             | Prática de origem                                                                                                                                             |
  | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Certeza antes de escala           | a pré-validação recusa seis de cada dez sítios; a Sameline só compra onde a carga de inferência passa (Produto › A jornada do vendedor; Por que ela dominou)  |
  | Quem marca a data carrega o risco | sem comprador na saída, a Sameline assume a titularidade e paga a demanda contratada até revender (Produto › Por trás)                                        |
  | Sem porta lateral                 | a troca segue a regra pública; a distribuidora não é cliente nem parceira, e não paga nem recebe; aumentar a demanda fica fora da promessa (Público; Produto) |

- a marcação `[ficção]`, como o resto do que a empresa inventada faz;
- uma frase no **Estado**, no topo do cânone: a seção entrou por este prompt,
  na data da execução, com o aceite de 02/12/2026.

Antes de mexer na Story, confira com `grep` em `EMPRESA.md` cada fato do texto
visível: seis de cada dez; a demanda paga sem comprador; a regra pública; a
distribuidora que não é cliente nem parceira; a mesma demanda. Nenhum fato
novo entra.

### A composição

- Uma `section.secao` clara, com `aria-labelledby` no `h2`. Ela vem depois da
  faixa escura, então não leva `.sem-topo`. A seção dos fundadores passa a
  ser a segunda de duas claras seguidas e ganha `.sem-topo`
  (`GUIA.md` › Componentes).
- O olho e o `h2` soltos, como na faixa "Where we are now.". Sem `.cabeca`,
  que pede um parágrafo ao lado.
- Os três valores numa `ul`, cada um com `h3` e um parágrafo. No desktop, três
  colunas lado a lado, alinhadas pelo topo e sem painel: os painéis em Fern
  são dos fundadores, logo abaixo, e não devem se repetir. No celular, uma
  coluna.
- CSS local, numa regra comentada, como a dos fundadores, só com tokens de
  `base.css`: espaço, cor e tipo. Sem token novo.

### Pré-condições

- `03-valores.md` em `aceito` na fila.
- A ordem com `09-celular.md`: recomendada **depois** dele. O 09 fixa as
  alturas atuais da Story em Limites e corrige títulos e citações no celular,
  correções que o bloco novo herda. Se este prompt rodar antes, troque em
  `09-celular.md` › Limites só as duas alturas da Story pelas novas, e diga
  isso no handoff.

### Critérios de aceite

1. `EMPRESA.md` tem a seção Valores, e o Estado registra a entrada.
2. A Story mostra o bloco no lugar aceito, com o texto da tabela, sem uma
   palavra a mais ou a menos.
3. Em 1440×900, os três valores ficam lado a lado; em 390×844, um abaixo do
   outro, sem texto cortado ou sobreposto.
4. A captura da Story não tem aviso em desktop nem em celular, e o handoff
   traz as alturas antes e depois, nas duas larguras.
5. Os headings seguem a ordem: `h2` no bloco, `h3` em cada valor.
6. `base.css`, `GUIA.md` e as outras cinco páginas não mudaram.

### Validação

- `node scripts/captura.mjs pranchas/story.html`; olhe todas as telas,
  desktop e celular, e registre o veredito no handoff.
- A lista de `AGENTS.md` › Revisão de prancha.
- `git diff --stat`: só os arquivos dos Entregáveis.

### Tempo

No máximo 45 minutos.

### Entregáveis

- `../../docs/EMPRESA.md`: a seção Valores e a frase no Estado.
- `../../pranchas/story.html`: o bloco, a regra CSS e a `.sem-topo` dos
  fundadores.
- `../../Prompts/README.md`: este prompt em `entregue`.
- `../../docs/ROADMAP.md`: em Fase 5 › Portal do cliente, a frase sobre os
  valores passa a dizer que eles estão no cânone e na Story. Nada mais muda
  no Roadmap.
- `../../docs/PROCESSO.md`: a entrada no diário.

## 3. Restrições

- Fora do escopo: as outras páginas, a navegação, o portal do cliente e a
  conferência em 390×844 do resto do site.
- Na Story, só o bloco novo e a `.sem-topo` dos fundadores mudam.
- `base.css` e `GUIA.md` não mudam. Se o bloco pedir um componente comum,
  pare e descreva o caso.
- Cânone: autorizados só a seção Valores e a frase no Estado.
- Sem dependência. JavaScript: nenhum.
- Texto visível em inglês.
- Não faça commit.

## 4. Referências

- `../../docs/evidencias/fase-5/03-valores-proposta-2.md`: a proposta aceita.
- `../../docs/EMPRESA.md` › o Estado no topo, Público, Produto e Por que ela
  dominou.
- `../../pranchas/GUIA.md` › Voz, Composição e Componentes.
- `../../pranchas/story.html`: a faixa "Where we are now.", a seção dos
  fundadores e a regra `.fundadores`, de modelo.
- `../../Prompts/fase-5-publicacao/09-celular.md` › Pré-condições e Limites.
