# Fase 5 — Exploração: movimento de energia no site

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- `../../pranchas/GUIA.md` › A regra da lima, e as regras de acessibilidade
  (`prefers-reduced-motion`);
- o bloco `prefers-reduced-motion` no fim de `../../pranchas/base.css`;
- em `../../scripts/captura.mjs`, a emulação de movimento reduzido: a
  captura fotografa o estado parado, nunca o movimento;
- `../../docs/EMPRESA.md` › Produto e › Em uma frase, para que o movimento
  conte o produto, e não só enfeite.

O site está no ar em `https://sameline.pages.dev/`, e a Fase 5 foi aceita em
02/12/2026. Esta rodada não muda o site: estuda e propõe.

## 2. Tarefa

Responda: **que movimento, ligado a energia e potência, faria o site parecer
uma empresa viva em 2035, sem virar clichê nem atrapalhar a leitura?** O modo
é divergir e depois convergir: estude as possibilidades, traga propostas e
recomende no máximo três.

### As sementes do proprietário

1. **How it works**, a planta em `pranchas/index.html` (o `svg` de
   `planta-t`): um pulso de energia caminhando nas linhas — da rede
   (`.p-rede`) pelo ramal (`.p-ramal`) até a subestação (`.p-sub`) e a carga.
2. **Capacity Map**, o mapa em `pranchas/map.html` (o `svg` de `mapa-t`): um
   arco luminoso pulsando nos quadrados dos sítios. Hoje há 4 `.m-validado` e
   12 `.m-aberto`.
3. Outros detalhes de energia e potência que valham a pena; candidatos para
   avaliar, não obrigações: as duas plantas do Site File em
   `pranchas/site.html`, antes e depois da troca; o cartão da data; os
   números do Investors; a próxima etapa no portal.

### O que cada proposta traz

| Campo       | O quê                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| Onde        | arquivo, elemento e seletor                                                                             |
| O que conta | o fato do produto que o movimento mostra, com a seção do cânone                                         |
| Como        | técnica em CSS ou SVG; JavaScript só se o CSS não fizer, sem biblioteca                                 |
| Parado      | como fica com movimento reduzido, que é também o que a captura e a banca no celular podem ver           |
| Riscos      | lima fora da data, contraste, distração da leitura, desempenho no celular, compatibilidade com o Safari |
| Custo       | horas para implementar e revisar, com a recaptura das páginas afetadas                                  |

### Critérios para recomendar

- **O movimento diz algo verdadeiro.** Um bom exemplo: na planta, o pulso
  chega à fábrica e, depois da data, segue pela mesma linha até o galpão — a
  mesma conexão, um novo titular. Pulso que só enfeita perde para nenhum.
- **A lima continua sendo a data.** Brilho lima só onde há data; um sítio
  aberto não pulsa como um validado.
- **Pouco e lento.** No máximo um movimento por página; nada piscando; nada
  que dispute com o texto. Se o movimento rodar em laço, ele é lento e
  discreto; se não, roda uma vez quando entra na tela.
- **Parado, a prancha está completa.** O estado sem movimento é o desenho de
  hoje, ou melhor que ele. A captura e as imagens do portal na Home não
  podem mudar por causa do movimento.
- **Contra o clichê.** Diga, para cada proposta, o que a afasta do neon de
  "energia do futuro" que a banca já viu cem vezes.

### Evidência

- Um protótipo por proposta recomendada, em `tmp/movimento/`, fora do site:
  uma cópia da prancha ou um recorte do `svg`, aberto com duplo clique, para
  o proprietário ver o movimento de verdade.
- Prova do movimento: uma sequência de quadros pelo navegador, sem
  movimento reduzido, ou uma gravação curta; a captura comum só mostra o
  estado parado.
- Compatibilidade: para cada técnica fora do básico — como
  `animation-timeline` ou `offset-path` —, a fonte e a data de onde vem o
  suporte em Safari, Chrome e Firefox.

### Entregáveis

- `docs/evidencias/fase-5/12-movimento.md`: as opções estudadas, as
  descartadas e o porquê, a tabela das recomendadas, os protótipos e a
  decisão para o proprietário, com a recomendação.
- Entrada em `docs/PROCESSO.md`.
- Fila e Roadmap atualizados; se houver aceite, o prompt de implementação
  vem depois, como um novo prompt.

### Critérios de aceite

1. As duas sementes do proprietário estão avaliadas, com proposta ou com o
   motivo de não fazer.
2. No máximo três recomendações, cada uma com os campos da tabela e um
   protótipo que abre com duplo clique.
3. Nenhuma recomendação usa lima fora da data, e todas têm estado parado
   completo.
4. Nenhuma decisão foi tomada em nome do proprietário.

## 3. Restrições

- Até 1h30. Se o tempo acabar, entregue as sementes do proprietário primeiro.
- Não edite `pranchas/`, `base.css`, `GUIA.md` nem o cânone.
- Sem biblioteca, sem npm, sem vídeo ou GIF dentro das pranchas.
- Movimento é extra: pelo Roadmap › Corte de escopo, é o primeiro a cair se
  o prazo apertar.
- Não faça commit.

## 4. Referências

- `pranchas/index.html`, `pranchas/map.html`, `pranchas/site.html`.
- `docs/evidencias/fase-5/09-celular.md`: as alturas e o estado das páginas
  no celular.
- `docs/evidencias/fase-5/07-portal-no-site.md`: os hashes das imagens do
  portal na Home.
