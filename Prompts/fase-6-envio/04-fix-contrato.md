# Correção — Carta: o risco 4 nega o que as outras páginas dizem

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

A falha não é de layout, é de texto: a banca por IA, `00-banca-ia.md`, achou
uma contradição entre páginas, e a causa está no cânone. O proprietário
aceitou a correção em 04/12/2026 ("aceito as recomendações"), e por isso
este prompt autoriza mudar o cânone, antes da prancha.

## 2. Tarefa

Corrija só **a resposta do risco 4 da carta**, que hoje diz "We don’t sell
the contract", enquanto a Home diz "we buy the high-voltage connection
contract" e o Investors diz que o comprador paga "The validated site: land,
substation and contract".

A saída escolhida é a (b) de `docs/evidencias/fase-6/00-banca-ia.md` › As
correções e as decisões: a resposta assume o risco em vez de negá-lo. O
preço inclui o lugar da fábrica no contrato; a troca segue a regra pública;
a Sameline acompanha as consultas da ANEEL sobre ela; e, se a regra mudar,
vende o terreno, a subestação e a validação, e o comprador assume o
contrato nas condições novas.

### Antes e depois

| Momento        | O quê                                                                                                          |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| Reprodução     | `grep -n "don’t sell the contract" pranchas/letter.html` e a captura do `letter.html` na tela do risco 4       |
| Causa          | `docs/EMPRESA.md` › Por que ela dominou › Riscos aceitos, o último item, e › Carta anual de 2035, o risco 4    |
| Captura depois | a mesma tela, com a resposta nova, sem texto cortado                                                           |
| Alcance        | nenhuma outra página diz "don’t sell the contract"; a Story diz "We don’t sell land", citação que não contradiz |

### Critérios de aceite

1. O cânone muda antes da prancha, nos dois lugares, e diz a mesma coisa.
2. Nenhuma página nega que a Sameline compra e vende o lugar no contrato.
3. O resto da carta não mudou: as demais telas da captura são iguais.

### Validação

- `node scripts/captura.mjs pranchas/letter.html`, antes e depois.
- Entrada em `docs/PROCESSO.md`.

## 3. Restrições

- Não redesenhe a carta nem mude os outros riscos; o risco 3 é do
  `05-fix-atraso.md`.
- Não mude a Home, o Investors nem o Modelo de negócio.
- Não faça commit.

## 4. Referências

- Prompt original: `../fase-5-publicacao/15-relatorio.md`.
- Evidência: `../../docs/evidencias/fase-6/00-banca-ia.md` › A comparação,
  achado 7A.
