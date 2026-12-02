# Fase 5 — Movimento no site

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- `../../docs/evidencias/fase-5/12-movimento.md`: as recomendadas e as
  seções Versão 2 e Versão 3, que valem sobre a primeira;
- `../../pranchas/GUIA.md` › A regra da lima e › A planta de situação;
- em `../../pranchas/base.css`, as regras `.p-*` da planta e o bloco
  `prefers-reduced-motion` no fim;
- os protótipos aceitos, versão 3, em `../../tmp/movimento/`:
  `r1-home-planta.html`, `r3-site-antes-depois.html` e `r2-mapa-datas.html`.
  O bloco `<style id="movimento">` de cada um é o movimento pronto; o
  gerador é `monta.mjs`. A pasta `tmp/` fica fora do Git: se ela não
  existir, a especificação abaixo basta.

Decisões do proprietário em 02/12/2026 (`ROADMAP.md` › Decisões): R1 e R3 em
laço, mais rápidos; R2 como brilho lima dos 16 sítios, sem data; o tempo
comprimido do R1 aceito.

## 2. Tarefa

Leve ao site os três movimentos da versão 3, nesta ordem: **R1**, a planta
da Home; **R3**, as plantas de antes e depois do Site File; **R2**, o brilho
dos sítios no Capacity Map. Só CSS, sem script.

### A especificação

| Peça             | O quê                                                                                                                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O pulso          | Três caminhos por cima das linhas, na cor delas: rede `M60 48H300`, Bone, traço 14, trecho de 44; descida `M300 51V150` e saída `M332 182H396V258H420`, lima, traço 20, trecho de 30. Parado, o trecho fica antes do começo do caminho, invisível. |
| A velocidade     | 360 unidades do `viewBox` por segundo; o pulso some 64/360 s dentro da subestação. Os tempos saem do comprimento de cada caminho.                                                                                                                  |
| A chegada        | Um véu Fern sobre a fábrica, de opacidade 0 a 0,16 e de volta; no galpão, o preenchimento de 0,16 a 0,4 e de volta. 1,1 s.                                                                                                                          |
| R1, Home         | Volta de 8,9 s: o galpão sai, o pulso chega à fábrica, o galpão volta na data, o mesmo pulso chega ao galpão, 2 s de descanso.                                                                                                                      |
| R3, Site File    | Volta de 7,1 s: o pulso chega à fiação no antes; 0,6 s depois, corre no depois e chega ao galpão; 1,8 s de descanso. Nada some.                                                                                                                    |
| R2, Capacity Map | Uma cópia de cada um dos 16 quadrados, por baixo dele, com o filtro `m-neon` (dois desfoques, 3 e 9, somados): o aberto cheio, o validado em contorno de 6. Opacidade de 0 a 0,85 e de volta em 4 s, todos juntos, em lima.                          |
| O laço           | Cada volta começa e termina no desenho de hoje. As animações só existem dentro de `@media screen and (prefers-reduced-motion: no-preference)`; os estilos de base, que deixam tudo invisível, ficam fora dele.                                     |

### Onde cada coisa mora

- **`base.css`**, junto das regras `.p-*`: os estilos de base do pulso e do
  véu, que valem para as duas páginas com planta.
- **No `<style>` de cada prancha**: os keyframes do ciclo dela e o seu uso.
- **`index.html`**: os três caminhos do pulso, duas vezes (o pulso antes e
  o pulso depois da data), e o véu, no `svg` de `planta-t`, antes do
  `.p-galpao`. O seletor do galpão não pode alcançar outra planta.
- **`site.html`**: as classes `antes` e `depois` nos dois `svg`, os caminhos
  em cada um e o véu sobre a `.p-fabrica` do antes.
- **`map.html`**: o filtro e o grupo do brilho dentro do bloco
  `mapa:inicio`–`mapa:fim`, depois de "ATLANTIC OCEAN" e antes do primeiro
  sítio, com um comentário dizendo que entrou à mão: o gerador do mapa não
  está no repositório. O grupo leva `aria-hidden`, como o resto do bloco.
- **`GUIA.md`**: em A planta de situação, uma linha sobre o pulso: a cor da
  própria linha, o laço que descansa no desenho de hoje, e o movimento
  reduzido. Em A regra da lima, a segunda exceção, ao lado da do
  sublinhado da navegação: o brilho dos sítios no Capacity Map, decisão do
  proprietário em 02/12/2026.

### Critérios de aceite

1. Com movimento reduzido, as oito páginas são idênticas às de antes, byte a
   byte, tela a tela, em 1440 e em 390: a captura e a banca no celular não
   veem diferença. As alturas não mudam.
2. Sem movimento reduzido, cada página com movimento tem prova em quadros: o
   pulso nas linhas, o galpão saindo e voltando no R1, o brilho no R2; o
   descanso de cada volta é o desenho de hoje, a olho, com a diferença de
   bordas declarada (`12-movimento.md` › Versão 2).
3. Nenhum script novo, nenhum erro de script, nenhum aviso novo na captura.
4. As imagens do portal na Home têm os mesmos hashes de
   `evidencias/fase-5/07-portal-no-site.md`.
5. Nenhum fato novo: o cânone não muda.
6. O GUIA traz o pulso e a exceção da lima, e nenhuma outra regra muda.

### Validação

- Antes de editar: `node scripts/captura.mjs` nas oito páginas e uma cópia
  de `tmp/capturas/` em `tmp/movimento/antes/`. Depois: a captura de novo e
  a comparação por hash, tela a tela.
- A prova do movimento: o `tmp/movimento/quadros.mjs`, apontado para as
  páginas do site, em 1440 e em 390. Os quadros ficam em `tmp/`; se o
  proprietário quiser as folhas no vídeo, copie as de desktop para
  `docs/evidencias/fase-5/`.
- Registro em `docs/evidencias/fase-5/14-movimento-site.md`: o que mudou,
  as comparações, os quadros e a diferença de bordas.
- Entrada em `docs/PROCESSO.md`; fila e Roadmap atualizados.

## 3. Restrições

- R1 e R3 vêm primeiro, de 1h15 a 1h45. O R2, de 45 min a 1h, é o primeiro
  a cair se o prazo apertar (`ROADMAP.md` › Corte de escopo): pare depois do
  R3 e pergunte, se a Fase 6 estiver em risco.
- Só `pranchas/index.html`, `site.html`, `map.html`, `base.css` e `GUIA.md`.
- Sem JavaScript, biblioteca, npm, vídeo ou GIF. Sem `:has()`,
  `offset-path`, `animation-timeline` ou SMIL: as técnicas são as da
  tabela de Compatibilidade de `12-movimento.md`.
- Não mude o desenho parado de nenhuma planta nem o tamanho dos quadrados do
  mapa: o tamanho é o MW.
- Se o celular mostrar custo, como a página travando ao rolar, não
  acrescente script por conta própria: anote no handoff, com a saída de
  pausar o laço fora da tela.
- Não faça commit nem push: com a hospedagem ligada ao `main`, push publica.

## 4. Referências

- `Prompts/fase-5-publicacao/12-movimento.md`: a exploração.
- `docs/evidencias/fase-5/09-celular.md` › Alturas.
- `docs/evidencias/fase-5/07-portal-no-site.md`: os hashes das imagens do
  portal na Home.
