# Fase 5 — A carta anual da Sameline

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- `../../docs/EMPRESA.md` › Números de 2035, › Lugares e datas (com Por ano
  e Sítios em Bridge Lease no fim de 2035), › Por que ela dominou (os
  Riscos aceitos), › Valores e › Pessoas fictícias;
- `../../pranchas/GUIA.md` inteiro: é uma prancha nova;
- `../../pranchas/model.html` e `../../pranchas/story.html`, só para saber o
  que já está no site e não repetir;
- `../../docs/evidencias/fase-5/09-celular.md` › Alturas.

Decisão do proprietário em 02/12/2026 (`ROADMAP.md` › Decisões): o
relatório anual da Sameline entra, no lugar de parcerias ou artigos
fictícios, e com a estrutura modelada em relatórios reais do setor de
energia. A pessoa nova formada no ITA foi cortada.

## 2. Tarefa

Faça a carta anual da Sameline: uma prancha nova, em que a empresa presta
contas do ano, como fazem as empresas reais do setor. O conteúdo que ela traz
e o site ainda não tem são **os riscos**: os Riscos aceitos do cânone não
aparecem em nenhuma página.

O trabalho tem uma parada no meio, para o aceite do proprietário.

### Etapa 1 — Os modelos reais

Leia inteiros, e não pelos resumos de busca:

| Modelo                                                                                                                                                            | Para quê                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Brookfield Infrastructure, [2025 Annual Letter to Unitholders](https://bip.brookfield.com/bip/reports-filings/letters-unitholders/bip-q4-2025-letter-unitholders) | o modelo principal: a forma de carta, a ordem das seções, o tom, como os números do ano entram no texto     |
| Ørsted, [Annual reporting 2025](https://orsted.com/en/investors/financial-reports/annual-reporting-2025), a seção Enterprise risk management                        | o modelo dos riscos: como um risco aparece junto com a resposta a ele                                       |

Os relatórios de 2025 das distribuidoras brasileiras (Energisa, Neoenergia,
EDP, Enel) são de sustentabilidade, no padrão GRI: servem de vocabulário, se
servirem, e não de modelo.

Registre em `docs/evidencias/fase-5/15-relatorio.md`, com link e data de
acesso: a estrutura de cada modelo, seção a seção, e o que cada seção faz. Se
um documento não abrir, diga e siga com o outro; não invente o que não leu.

**A regra:** dos modelos se aproveitam a estrutura, o tipo de informação de
cada seção e o tom. Não se aproveitam texto, frase traduzida, marca,
identidade visual, número nem nome. Nenhuma empresa real aparece no site; os
modelos ficam só na evidência.

### Etapa 2 — A proposta

Na mesma evidência, proponha a carta da Sameline:

- **A estrutura**, seção a seção, dizendo de qual seção do modelo cada uma
  vem e qual parte do cânone a preenche.
- **A data.** O site vive em dezembro de 2035: o Capacity Map diz "as of
  December 2035", e o portal está em 03/12/2035. Uma carta de 2035 depois de
  31/12 ficaria à frente do resto do site. Proponha uma data no fim de
  dezembro de 2035 e confira que nada na carta só se saberia depois dela.
  Sem data de cada troca de 2035 no cânone, a carta fala das seis trocas do
  ano sem datá-las, ou a data delas entra no cânone primeiro.
- **O que não repetir.** O modelo de negócio, a receita, a margem e o mercado
  estão no Investors; a história e os valores, na Story. A carta cita o que
  precisar e manda ao Investors pelo link.
- **O texto para o cânone**, em inglês, como vai aparecer: a carta, os riscos
  e as respostas, e todo número novo com a conta.
- **As decisões do proprietário**, com a recomendação:

| Decisão           | Opções                                                                                                                                                                                                     | Recomendação da IA que escreveu este prompt                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D1 — quem assina  | os fundadores, Melon Dusk e Peter The'ill, como o CEO assina a carta do modelo; ou a empresa                                                                                                               | os fundadores, com tom sóbrio: a paródia já está no cânone e na Story, e não se reabre (`ROADMAP.md` › Decisões, 2026-12-01)                                                     |
| D2 — os riscos    | os seis Riscos aceitos; ou os quatro mais fortes                                                                                                                                                           | os quatro: um fundo grande copia; a fábrica deixa de pagar ou entra em recuperação judicial; a distribuidora recusa o acordo por procuração; a ANEEL restringe a troca quando o contrato é pago |

**Pare aqui.** Apresente a proposta ao proprietário e espere o aceite da
estrutura, da data, do texto do cânone, da D1 e da D2. Nada entra no cânone
nem em `pranchas/` antes disso.

### Etapa 3 — Cânone e prancha

Depois do aceite:

1. O texto aceito entra em `EMPRESA.md`, numa seção nova, antes de qualquer
   HTML. Conta nova fecha com as que existem.
2. A prancha nova, `pranchas/letter.html`, salvo outro nome aceito na
   Etapa 2: topo escuro com o `h1`, leitura longa no claro, uma faixa escura
   no máximo, o cabeçalho e o rodapé da Home, os componentes do GUIA.
3. A entrada no site, sem mudar o menu, que fica com cinco itens: um link no
   Investors e, se couber, no rodapé.

### Critérios de aceite

1. A evidência traz a estrutura dos dois modelos, lida nos documentos, com
   link e data, e a proposta aceita pelo proprietário.
2. Nenhum texto, marca, identidade ou nome dos modelos no site.
3. Todo fato visível da carta está no cânone, entrou antes do HTML, e as
   contas fecham.
4. Os riscos aparecem cada um com a resposta da Sameline, sem esconder o que
   o cânone marca como premissa.
5. A captura passa sem aviso em 1440 e em 390; a carta cabe em 15 telas no
   celular.
6. O Investors continua com 15 telas no celular: ele está no limite, com
   22 px de folga. O link novo entra numa frase que já existe, sem linha nova.
7. As outras páginas não mudam, salvo o link: com movimento reduzido, as
   telas delas são idênticas às de antes, byte a byte.

### Validação

- `node scripts/captura.mjs` na carta e nas páginas que ganharem o link,
  antes e depois, com a comparação por hash das que não deviam mudar.
- A revisão de prancha de `AGENTS.md`, inteira.
- Entrada em `docs/PROCESSO.md`, com o que os modelos reais ensinaram; fila
  e Roadmap atualizados.

## 3. Restrições

- Até 3h30 a 4h30 no todo. Se a carta não estiver aceita até quinta,
  03/12, às 14h, o proprietário decide se corta e segue para a Fase 6.
- Não toque nas páginas `portal-*.html`: as imagens do portal na Home saem
  delas, e os hashes estão em `evidencias/fase-5/07-portal-no-site.md`.
- Sem movimento novo, sem JavaScript, sem imagem de banco.
- Nenhuma empresa, pessoa ou instituição real em papel de endosso. Lei e
  regra aparecem como contexto, como a REN 1.000 já aparece.
- Não faça commit nem push sem autorização: push em `main` publica.

## 4. Referências

- `docs/PROCESSO.md`, a entrada de 02/12/2026 "Prompt do movimento;
  fundadores e fontes avaliados": de onde veio o relatório anual.
- `docs/evidencias/fase-5/13-fontes.md`: como uma fonte real entra no site
  sem endosso.
