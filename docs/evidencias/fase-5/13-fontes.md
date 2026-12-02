# Fontes reais com link no Investors

Execução de `Prompts/fase-5-publicacao/13-fontes.md`.

## Cabeçalho

| Campo  | Valor                                                                     |
| ------ | ------------------------------------------------------------------------- |
| IA     | Claude Code (Claude Opus 5.5)                                             |
| Data   | 2026-12-02                                                                |
| Aceite | decisão de 02/12/2026 (`ROADMAP.md` › Decisões); link na citação aprovado |
| Página | `pranchas/model.html`                                                     |

## Mapa das citações

A fonte de cada fato vem de `evidencias/fase-2/02-fontes.md`; o endereço, de
`EMPRESA.md` › Fontes. A conferência abriu cada endereço no Edge da captura,
em 02/12/2026, e procurou no texto da página o número citado.

| Linha | Fato citado                                 | Citação                                 | Fonte no cânone             | Conferência                       |
| ----- | ------------------------------------------- | --------------------------------------- | --------------------------- | --------------------------------- |
| 712   | lances de cerca de R$ 800 por kW            | (eixos)                                 | eixos, 07/10/2026           | 200; "800" no texto               |
| 884   | US$ 10,75 por watt em São Paulo             | (Bloomberg Línea)                       | Bloomberg Línea, 08/08/2026 | 200; "10,75" no texto             |
| 902   | troca de titular no grupo A                 | Public · REN 1,000, art. 139            | REN ANEEL 1.000/2021, ANEEL | 403 para navegador automático     |
| 906   | o ICMS cai de 2029 a 2032 e acaba em 2033   | Public · EC 132, ADCT arts. 128 and 129 | EC 132/2023, Planalto       | 200; arts. 128 e 129 no texto     |
| 910   | 26,2 GW de pedidos em novembro de 2025      | Public · Cenário Energia, opinion piece | Cenário Energia, 26/05/2026 | 200; "26,2" no texto              |
| 911   | acesso à transmissão por temporadas         | Public · Decree 12,772/2025             | Decreto 12.772/2025, Câmara | 200; "12.772" no texto            |
| 915   | carga de 2030 sobe 2,2 GW, para 5,6 GW      | Public · Agência iNFRA                  | Agência iNFRA, 18/08/2026   | 200; "5,6" e "2,2" no texto       |
| 916   | 451 MW por 228 MW, a cerca de R$ 800 por kW | Public · eixos                          | eixos, 07/10/2026           | 200; "451", "228" e "800"         |
| 917   | PDE 2036: de 3 TWh a 30 TWh                 | Public · eixos                          | eixos, 08/10/2026           | 200; "30 TWh" no texto            |
| 921   | duas temporadas de acesso por ano           | Scheduled · eixos                       | eixos, 07/10/2026           | 200; a mesma matéria da linha 916 |
| 930   | o ICMS cai a 9/10 em 2029                   | Set in law · EC 132, ADCT art. 128      | EC 132/2023, Planalto       | 200; art. 128 no texto            |
| 946   | o ICMS acaba em 2033                        | Set in law · EC 132, ADCT art. 129      | EC 132/2023, Planalto       | 200; art. 129 no texto            |

Ficaram sem link as três citações "Our estimate": são estimativas da
Sameline. O link usa o nome da fonte como texto; o resto da citação fica
fora dele.

**A ANEEL.** O site da ANEEL responde com a verificação do Cloudflare,
"Attention Required!", a navegador automático. O cânone já registrava a
recusa: o proprietário salvou o texto pelo navegador dele em 02/12/2026, às
07:46 GMT, para a revisão cruzada. O link ficou na fonte primária, como pede
o prompt; uma pessoa no navegador passa pela verificação. A página não tem
âncora por artigo, só marcadores do Word, então o link abre o texto inteiro, e
a citação já diz "art. 139".

## A página antes e depois

| Tamanho | Antes    | Depois   | Telas |
| ------- | -------- | -------- | ----- |
| desktop | 8099 px  | 8099 px  | 9     |
| celular | 12638 px | 12638 px | 15    |

Sem aviso na captura. Mudaram só as telas com citação: desktop 02, 06, 07 e
08; celular 03 e 09 a 12. Tirando as tags `<a>`, o HTML é idêntico ao do
commit `f785638`. Os links herdam a cor do texto e vêm sublinhados, pela
regra de `a` em `base.css`, com o foco de `a:focus-visible`; nenhum estilo
novo.

## O que não funcionou

A primeira aplicação dos links corrompeu duas linhas: no `replace` do
JavaScript, o `$&` de "R$&nbsp;" na substituição quer dizer "o texto
encontrado". A captura mostrou na hora: a página cresceu 68 px no desktop e
passou de 15 telas no celular. Restaurei `model.html` do commit e refiz com
uma função de substituição, que não interpreta `$`.

## Fora do escopo

- Em "Market", o cenário baixo cita "PDE 2036, 3.42 GW average" pelo nome do
  plano, sem fonte entre parênteses; não ganhou link.
- O For plant owners também cita leis pelo nome, em três pontos; não foi
  tocado.
- O relatório anual da Sameline continua para depois, se houver tempo.
