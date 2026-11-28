# Correção — [prancha]: [falha observada]

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, reproduza a falha: rode a captura e confirme que ela aparece.
Se não aparecer, ou se a causa estiver fora da prancha citada — no cânone, ou
em `base.css` afetando outras pranchas —, pare e apresente o diagnóstico; não
amplie a correção.

## 2. Tarefa

Corrija só **[falha]**, observada em [tamanho, navegador, tela da captura ou
passo].

### Antes e depois

| Momento        | O quê                                                  |
| -------------- | ------------------------------------------------------ |
| Reprodução     | [comando de captura e a tela onde a falha aparece]     |
| Causa          | [regra, trecho ou fato responsável, confirmado]        |
| Captura depois | [a mesma tela, sem a falha]                            |
| Alcance        | [outras pranchas que usam a mesma regra, recapturadas] |

### Critérios de aceite

1. A falha aparece na captura de antes e não aparece na de depois.
2. O resto da prancha não mudou: as demais telas continuam iguais.
3. Se a correção tocou `base.css`, cada prancha afetada foi recapturada sem
   aviso novo.

### Validação

- `node scripts/captura.mjs pranchas/[arquivo].html`, antes e depois.
- Entrada em `docs/PROCESSO.md` — e, se a falha ensinou algo, o "Não
  funcionou" conta isso.

## 3. Restrições

- Não redesenhe a prancha.
- Não corrija outros problemas encontrados no caminho: liste-os no handoff.
- Se a causa for um fato do cânone, pare: mudar o cânone é decisão do
  proprietário.
- Não faça commit.

## 4. Referências

- Prompt original: `[caminho]`.
- Evidência: `[captura ou descrição]`.
