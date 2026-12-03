# Fase 5 — Movimento no site

Execução do `Prompts/fase-5-publicacao/14-movimento-site.md` em 02/12/2026,
com Claude Code (Claude Opus 5.5). Leva ao site os três movimentos aceitos
na versão 3 de `12-movimento.md`. Só CSS, sem script.

## O que mudou

| Arquivo      | Mudança                                                                                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `base.css`   | Os estilos de base do pulso e do véu (`.pz`, `.pz-rede`, `.pz-descida`, `.pz-saida`, `.pz-carga`), junto das regras `.p-*`. Parados, ficam invisíveis.                                                           |
| `index.html` | R1: o véu e dois pulsos, antes e depois da data, no `svg` de `planta-t`, antes do `.p-galpao`; no `<style>`, o ciclo de 8,9 s, dentro de `prefers-reduced-motion: no-preference`.                                  |
| `site.html`  | R3: as classes `antes` e `depois` nos dois `svg`, um pulso em cada, o véu sobre a fiação do antes; no `<style>`, o ciclo de 7,1 s.                                                                                 |
| `map.html`   | R2: o filtro `m-neon` e o grupo `.m-brilho`, com uma cópia de cada um dos 16 quadrados, dentro do bloco do mapa, com um comentário dizendo que entrou à mão; no `<style>`, o brilho lima em laço de 4 s.            |
| `GUIA.md`    | A regra da lima ganhou a segunda exceção, o brilho dos sítios no Capacity Map; A planta de situação ganhou o pulso.                                                                                               |

O CSS é o dos protótipos da versão 3, copiado sem mudança de valor; só os
seletores ganharam o escopo da página (`.sitio`, `.antes`, `.depois`). Os
nomes `.antes` e `.depois` já existiam nos meses da linha do tempo, mas as
regras deles pedem `i` dentro de `.meses` e não alcançam o `svg`.

## As comparações

**Parado.** Captura das oito páginas antes de editar e depois, com movimento
reduzido, como a captura sempre faz: as 117 telas, em 1440 e em 390, têm o
mesmo SHA-256 antes e depois (`tmp/movimento/antes.sha256` e
`depois.sha256`). As alturas não mudaram: a Home tem 4689 e 7529 px; o
Capacity Map, 4103 e 7055 px; o Site File, 5393 e 9466 px. Nenhum aviso,
nenhum link quebrado.

**O portal na Home.** O `base.css` mudou, e o `07-portal-no-site.md` pede,
nesse caso, recapturar as imagens do portal e refazer a tabela. A captura
nova de `portal-buyer.html` saiu idêntica à anterior, e as imagens ficaram
como estavam: `buyer-desktop.png` com
`7c8709efffee7dff80d5da6f541cb198aab4ff7d2245a68d1a7b42a5461e1ed8` e
`buyer-mobile.png` com
`9dafe0f7a459062ce90e115516fa0943e1b6be01af066d270592816c5b1c51d9`. Só o
hash do `base.css` foi atualizado na tabela.

**Em movimento.** `node tmp/movimento/quadros.mjs --site` abre as próprias
pranchas, sem movimento reduzido, congela as animações e fotografa o ciclo.
As folhas estão em `tmp/movimento/quadros/folha-site-*.png`.

| Página     | Animações | Erros de script | O que os quadros mostram                                                                     |
| ---------- | --------- | --------------- | -------------------------------------------------------------------------------------------- |
| Home       | 9         | nenhum          | o galpão sai, o pulso chega à fábrica, o galpão volta, o mesmo pulso chega a ele, descanso   |
| Site File  | 8         | nenhum          | o pulso no antes chega à fiação; no depois, ao galpão; no celular, as duas plantas cabem juntas |
| Capacity Map | 1       | nenhum          | os 16 quadrados com o brilho lima, do apagado ao pico e de volta                             |

O descanso de cada volta é o desenho de hoje a olho, com a diferença de
bordas declarada em `12-movimento.md` › Versão 2: com o laço rodando, o
navegador troca o antisserrilhado das letras e dos contornos.

**Cânone.** Nenhum fato novo: o movimento não escreve texto, número nem data.

## O que não foi testado

- **Safari e iPhone de verdade.** As técnicas são as básicas da tabela de
  Compatibilidade de `12-movimento.md`, mas não houve aparelho da Apple
  nesta rodada.
- **Custo no celular.** O laço não para fora da tela. Se a página travar ao
  rolar, a saída é um script de poucas linhas que pausa o laço fora da tela.
  Não foi acrescentado.

## Publicação

Commit `0ffba60`, enviado ao `main` em 02/12/2026 com a autorização do
proprietário. Em 12 s o Pages publicou, e `tmp/hospedagem-confere.mjs`
conferiu `https://sameline.pages.dev/`: 12 arquivos, idênticos ao commit. O
push levou também o `7ee413c`, as fontes com link no Investors, que estava
commitado e aceito, mas ainda não tinha sido enviado.
