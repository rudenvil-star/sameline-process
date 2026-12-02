# O portal na Home — proveniência das imagens

Execução de `Prompts/fase-5-publicacao/07-portal-no-site.md`.

## Cabeçalho

| Campo  | Valor                                                                         |
| ------ | ----------------------------------------------------------------------------- |
| IA     | Claude Code (Claude Opus 5.5)                                                 |
| Data   | 2026-12-02                                                                    |
| Aceite | D3 da proposta do portal, em 02/12/2026, na versão recomendada                |
| Bloco  | `pranchas/index.html`, depois de "Two sides. One date." e antes do depoimento |

## Fonte, captura e destino

As imagens são as capturas da interface, sem edição: nenhum corte, nenhuma
ferramenta de imagem, nenhuma geração por IA. As duas interfaces foram
recapturadas uma por vez, sem aviso.

| Papel            | Arquivo                                              | SHA-256                                                            |
| ---------------- | ---------------------------------------------------- | ------------------------------------------------------------------ |
| fonte HTML       | `pranchas/portal-buyer.html`                         | `2a53b3b09f73ad7f4b47669c3a043fe2aaf92ea79c0b625f0c327c690db9b92b` |
| fonte CSS        | `pranchas/base.css`                                  | `47a81701d36076e61bb7b03385613924c7d4b4b2e494edcab265c4c5b24b01b4` |
| captura, desktop | `tmp/capturas/pranchas__portal-buyer/desktop-01.png` | `7c8709efffee7dff80d5da6f541cb198aab4ff7d2245a68d1a7b42a5461e1ed8` |
| destino, desktop | `pranchas/assets/portal/buyer-desktop.png`           | `7c8709efffee7dff80d5da6f541cb198aab4ff7d2245a68d1a7b42a5461e1ed8` |
| captura, celular | `tmp/capturas/pranchas__portal-buyer/mobile-01.png`  | `9dafe0f7a459062ce90e115516fa0943e1b6be01af066d270592816c5b1c51d9` |
| destino, celular | `pranchas/assets/portal/buyer-mobile.png`            | `9dafe0f7a459062ce90e115516fa0943e1b6be01af066d270592816c5b1c51d9` |

Os destinos são idênticos às capturas, byte a byte. Se `portal-buyer.html` ou
`base.css` mudar, as duas imagens são recapturadas e esta tabela, refeita.

## Enquadramento

| Imagem  | Tamanho  | Mostra                                                                                                                          | Fica de fora                                             |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| desktop | 1440×900 | cabeçalho com a conta e a referência; Maracanaú 02; "Validated · Date confirmed"; o cartão da data; "Next for you" com a tarefa | as etapas, cortadas no cabeçalho da tabela, sem prejuízo |
| celular | 390×844  | cabeçalho com a conta e a referência; Maracanaú 02; "Validated · Date confirmed"; o resumo; o cartão da data                    | "Next for you", logo abaixo da primeira tela             |

No site, a `picture` usa a imagem do celular até 860 px, como o bloco de
celular de `base.css`, e a do desktop acima disso. As duas têm `width` e
`height`, o texto alternativo e a legenda aprovados em D3.

## A Home

| Tamanho | Antes | Depois | Telas |
| ------- | ----- | ------ | ----- |
| desktop | 4064  | 4689   | 5 → 6 |
| celular | 6258  | 7529   | 8 → 9 |

A proposta estimava cerca de 700 px no desktop e 1.100 px no celular. As
telas anteriores ao bloco saíram idênticas, byte a byte; mudaram só desktop
04 a 06 e celular 07 a 09. A captura não deu aviso, e os 15 links conferem,
dois deles novos: `portal-buyer.html` e `portal-owner.html`. As duas
interfaces voltam à Home pelo logotipo e por "Back to the site".

## Decisão para o proprietário

**D1 — A tarefa na imagem do celular.** O prompt pede sítio, data, estado e
tarefa nos dois tamanhos. No celular, a primeira tela da interface mostra os
três primeiros; a tarefa fica logo abaixo. Resolver exige mudar a composição
da abertura do portal no celular, o que o prompt devolve ao proprietário.

| Opção                                        | Efeito                                                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| A. Manter a captura como está (recomendada)  | nada muda; no celular, a tarefa está a um toque, em "See the buyer’s view"                                    |
| B. Compactar a abertura do portal no celular | resumo em duas colunas e menos respiro; a tarefa sobe, mas talvez só o título caiba; recaptura das duas telas |
| C. Usar a segunda tela do celular            | mostra a tarefa e as etapas, e perde sítio, data e estado                                                     |

Recomendo A: sítio, estado e data são o que a imagem precisa provar na Home;
a tarefa aparece na imagem do desktop e na própria interface.

**Aceite:** em 02/12/2026, o proprietário escolheu A, a versão recomendada.
