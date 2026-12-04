# Correção — Portal do comprador e carta: o atraso da troca não tem consequência

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

A falha não é de layout, é uma lacuna: a banca por IA, `00-banca-ia.md`,
notou que o portal promete a data e que nenhuma página diz o que o
comprador recebe se uma troca já validada atrasar. A causa está no cânone,
que não tem esse fato. O proprietário aceitou a correção em 04/12/2026
("aceito as recomendações"), e por isso este prompt autoriza um fato novo no
cânone, antes da prancha.

## 2. Tarefa

Acrescente ao cânone o que acontece quando a troca de titular atrasa, e
mostre-o em dois lugares:

- **O fato novo** `[ficção]`: se a troca atrasar, a Sameline paga a demanda
  contratada até a troca, e os 50% finais esperam com ela; passados seis
  meses, o comprador pode desistir, e os 50% que pagou voltam.
- **Portal do comprador**, na etapa do handover: a frase da procuração ganha
  a ressalva da carta, "if the utility accepts it", e a etapa ganha o fato
  novo.
- **Carta, risco 3**, em What we do: uma frase com o fato novo.

### Antes e depois

| Momento        | O quê                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Reprodução     | `grep -n "cannot sign" pranchas/portal-buyer.html` e as capturas do `portal-buyer.html` e do `letter.html`               |
| Causa          | `docs/EMPRESA.md` › Produto › A jornada do comprador, o Handover, e › Por que ela dominou › Riscos aceitos, a procuração |
| Captura depois | as mesmas telas, com o fato novo, sem texto cortado e sem rolagem horizontal                                             |
| Alcance        | o portal do proprietário fica como está: a ressalva interessa ao comprador                                               |

### Critérios de aceite

1. O fato novo entra no cânone antes das pranchas, com a marca `[ficção]`.
2. As contas fecham: 10% + 40% = 50% pagos antes do handover, os mesmos
   50% que voltam.
3. O resto das duas pranchas não mudou.

### Validação

- `node scripts/captura.mjs pranchas/portal-buyer.html` e
  `pranchas/letter.html`, antes e depois.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Não mude a Home, o Capacity Map nem o Site File.
- Não mude o risco 4; ele é do `04-fix-contrato.md`.
- Não faça commit.

## 4. Referências

- Prompts originais: `../fase-5-publicacao/07-portal-no-site.md` e
  `../fase-5-publicacao/15-relatorio.md`.
- Evidência: `../../docs/evidencias/fase-6/00-banca-ia.md` › A comparação,
  achado 7B.
