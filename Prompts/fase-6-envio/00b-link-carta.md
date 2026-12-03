# Correção — Home: a carta anual não tem entrada visível

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- em `../../pranchas/index.html`, a seção `#h-numeros` ("Where we stand") e
  a regra `.mais`, no `<style>` da própria página;
- `../../docs/EMPRESA.md` › Carta anual de 2035, só o primeiro parágrafo;
- `../../docs/evidencias/fase-5/15-relatorio.md` › A entrada no site;
- `../../docs/evidencias/fase-5/09-celular.md` › Alturas.

Antes de editar, reproduza a falha:
`grep -rn 'href="letter.html"' pranchas/` deve achar um único link, em
`model.html`, e nenhum na Home. Se achar outro, pare e relate.

**Quando publicar.** A edição pode ser feita a qualquer hora. O push, que
publica, só vem depois de o proprietário colher as respostas do
`00-banca-ia.md`, porque esse teste mede se as IAs acham a carta no site como
ele está hoje.

## 2. Tarefa

Corrija só **a falta de uma entrada visível para a carta anual**, observada
no site no ar em 03/12/2026.

A carta (`letter.html`) não está no menu nem no rodapé, por decisão da Fase 5.
O único caminho é um link em `model.html`, nas palavras "At the end of 2035",
no começo da frase de "Why we lead", perto do fim da página. O texto do link
não diz "letter", e só o sublinhado o distingue do texto em volta. Numa
leitura de controle do `00-banca-ia.md`, a IA só achou a carta porque varreu
todos os links do site. Um leitor que siga o menu não a encontra.

### A correção

Na Home, ao fim da seção "Where we stand" (`#h-numeros`), depois da lista
`.miudos`, entra um parágrafo com a classe que a Home já usa para o link de
seção ("See the numbers behind these dates"):

```html
<p class="mais"><a href="letter.html">Read our 2035 letter to investors</a></p>
```

O texto é exatamente este. A seção abre com "At the end of 2035" e mostra os
números do ano, e a carta é a prestação de contas desse mesmo ano.

### Por que na Home, e não no topo do Investors

| Página    | Celular hoje | Limite da captura      | Uma linha a mais                       |
| --------- | ------------ | ---------------------- | -------------------------------------- |
| Investors | 12.638 px    | 12.660 px, em 15 telas | passa do limite, e a captura corta     |
| Home      | 6.258 px     | 12.660 px              | cabe; é a página que todo leitor abre |

O link do Investors, em `model.html`, fica como está.

### Antes e depois

| Momento        | O quê                                                                     |
| -------------- | ------------------------------------------------------------------------- |
| Reprodução     | o `grep` acima, e a captura da Home sem link para a carta                 |
| Causa          | entrada só no Investors, por `15-relatorio.md` › A entrada no site        |
| Captura depois | a seção "Where we stand" com o link, em desktop e celular                 |
| Alcance        | só a Home; o `grep` passa a achar dois links, na Home e no Investors      |

A tabela preenchida vai no handoff e no diário.

### Critérios de aceite

1. Depois da correção, a Home tem um link para `letter.html`, com o texto
   "Read our 2035 letter to investors", na seção "Where we stand", que abre
   na mesma aba.
2. O resto da Home não mudou. As telas antes da seção são idênticas às de
   antes, conferidas por SHA-256. A altura cresce no máximo o parágrafo novo
   em cada tamanho. A captura não dá aviso.
3. O link se lê como link no fundo escuro da seção: é sublinhado, tem o
   contraste do GUIA e o foco do teclado é visível.
4. Em 390 × 844, não há rolagem horizontal e o texto do link não fica
   cortado.
5. No cânone, `EMPRESA.md` › Carta anual de 2035 diz "com links a partir da
   Home, em Where we stand, e do Investors", no lugar de "com o link a partir
   do Investors". Nada mais muda no cânone.

### Validação

- `node scripts/captura.mjs pranchas/index.html`, antes e depois. Abra e olhe
  as telas da seção nos dois tamanhos.
- Compare as telas de antes e de depois por SHA-256, com um script sem
  dependência em `tmp/`.
- `grep -rn 'href="letter.html"' pranchas/`: um resultado antes, dois depois.
- Registre a entrada em `docs/PROCESSO.md` e atualize a fila em
  `Prompts/README.md`.

## 3. Restrições

- Só `pranchas/index.html`, e no cânone só a frase do critério 5. Não toque
  em `base.css`: a regra `.mais` já existe na Home.
- Não mexa no menu, que tem cinco itens, nem no rodapé, nem em `model.html`
  ou em `letter.html`.
- Não redesenhe a seção. Nada de botão nem destaque novo: o link segue o
  padrão de "See the numbers behind these dates".
- Não corrija outros achados do `00-banca-ia.md` no caminho, como a
  divergência entre "we buy the contract" e "We don't sell the contract" ou o
  preço fixo: eles esperam a comparação das respostas e a decisão do
  proprietário. Liste no handoff o que encontrar.
- Não faça commit nem push sem autorização: push em `main` publica.

## 4. Referências

- Prompt original: `../fase-5-publicacao/15-relatorio.md`, que criou a carta
  e a entrada pelo Investors.
- Evidência: `curl` nas nove páginas no ar em 03/12/2026, todas com 200,
  e um único `href="letter.html"`, em `model.html`, no texto "At the end of
  2035".
- `../../docs/evidencias/fase-5/09-celular.md` › Alturas: os 22 px de folga
  do Investors no celular.
