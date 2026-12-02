# Crítica da banca ao site — Claude

**Resposta bruta, sem edição, ao prompt `fase-4-pranchas/06-banca.md`, parte B,
01/12/2026.** Uma instância do subagente `banca` no Claude Code (Claude Opus
5.5), sem herdar a conversa do agente principal, com o pedido do prompt
palavra por palavra. A parte B rodou antes da A, como o prompt permite.

Pasta que a banca leu: `tmp/banca-04/`, com apenas `CASE.md`, `EMPRESA.md`,
`pranchas/` inteira, com `assets/`, e as 94 capturas das seis páginas em
`capturas/`, feitas uma página por vez antes da rodada, todas sem aviso. A
pasta foi conferida byte a byte contra as fontes no repositório: 106
arquivos, nenhum diferente.

SHA-256 do que a banca leu, para a parte A comparar:

- `EMPRESA.md`: `258500414DDCDCDE4584323CAAEF8900821FE084E28D5740B41E47FCF0F7370D`
- `CASE.md`: `B71FD075306A2642E94A7E83F6AC508313C7E0F8707D095F43FF2250E57BF1AD`
- `pranchas/`, manifesto: `52DCB500DABB5F4A70B8EEFDD459538E67D0BCEDFC56067F26AB77BD2E6BBA14`.
  É o SHA-256 da lista de todos os arquivos da pasta, uma linha por arquivo,
  com o caminho relativo a `pranchas/` em barras `/`, um espaço e o SHA-256
  dele em maiúsculas; linhas em ordem alfabética do caminho, unidas por `\n`,
  sem `\n` no fim.

---

## Banca: o site da Sameline (tmp/banca-04)

Páginas em `d:\Compass\tmp\banca-04\pranchas\`; capturas em `d:\Compass\tmp\banca-04\capturas\pranchas__<página>\`.

**1. O que li**

Na ordem:
- `AGENTS.md`, que já estava no contexto.
- `d:\Compass\tmp\banca-04\CASE.md` inteiro, antes das páginas, porque traz os critérios. Inclui "Nossa leitura", que vai além do Enunciado.
- A listagem da pasta.
- Cada página seguida das suas capturas: `index.html` (11), `map.html` (14), `site.html` (18), `sell.html` (15), `model.html` (24), `story.html` (12).
- Uma busca por `href` em `pranchas\`, que devolveu também uma linha de `GUIA.md`: "Navegação sem link até a Fase 5".
- Uma busca por hover e cursor em `base.css`.

Os itens 2 a 4 ficaram fechados nesse ponto e não mudaram depois. Em seguida li `d:\Compass\tmp\banca-04\EMPRESA.md` inteiro. Na web fiz seis buscas, sem abrir nenhuma página: Carnaúba Compute, Fiação Jacaúna, Sameline, Renata Okubo, Sérgio Benevides e Melon Dusk. A ferramenta abre imagem, e vi as 94 capturas.

**2. Em um minuto, só pelo site**

- **Para quem é:** para o operador de data center de inferência que precisa de dezenas de MW numa metrópole, numa data certa. Do outro lado, para a fábrica que vai sair. Está na primeira tela da Home, em "Two sides. One date." e em For plant owners.
- **Como resolve:** a empresa compra o imóvel e a posição no contrato de alta tensão anos antes da saída. Arrenda tudo de volta a 9% ao ano, valida a carga com a distribuidora e vende o sítio em parcelas de 10/40/50%. No dia da saída a distribuidora troca o titular, e a conexão não caduca. Está na Home, em "How it works", e o Site File mostra o caso inteiro.
- **O que torna possível em 2035:**
  - o ICMS cai de 2029 a 2032 e acaba em 2033;
  - a troca de titular existe desde 2021;
  - a transmissão virou fila;
  - a inferência precisa de potência perto do usuário.

  Completo, só em Investors › Why 2035, nas telas 6 a 8 de 9. Story traz parte; For plant owners, uma linha. **Na Home não está.** E, como não há links, quem abre o endereço não sai da Home.

**3. Notas**

- **Originalidade: 4.** Não é "X com IA": é arbitragem de conexão elétrica, com um gatilho regulatório brasileiro que tem data. Perde um ponto porque terreno com energia para data center já é tese corrente. O original é o mecanismo: Bridge Lease, validação e data.
- **Pensamento e cuidado: 4.** As contas fecham página a página. Há engenharia de verdade (fator de potência, MVA, a carga de treino recusada) e fato separado de estimativa. Perde um ponto porque o site não navega e a Home não diz por que agora.
- **Empresa real ou mockup:** parece empresa real de infraestrutura, com mapa de 16 datas, ficha de sítio e regras citadas. Vira mockup no primeiro clique no menu.
- **Cai em "X com IA"?** Não. A IA é a demanda; o produto é capacidade elétrica com data.

**4. Página mais forte e mais fraca**

- **Mais forte: Site File.** Um único caso mostra a empresa funcionando:
  - ficha técnica e antes e depois;
  - 51 meses de linha do tempo;
  - a recusa da carga de treino, que explica o que a validação vende;
  - parcelas que fecham e as duas pontas falando.
- **Mais fraca: Story.**
  - Repete os números da Home.
  - A origem é vaga num site obsessivamente preciso: que fábrica, que cidade?
  - Não tem imagem.
  - Os fundadores-paródia são o único ponto em que a ficção pisca para o leitor.

**5. Contas refeitas**

| Número | Página | Conta refeita | Fecha? |
|---|---|---|---|
| Fortaleza 2·44, Recife 2·52, Salvador 3·75 | Map | 26+18; 24+28; 30+21+24 | sim |
| Goiânia–Anápolis 3·70, Vitória 2·46, Interior SP 2·55, Curitiba 2·48 | Map | 24+21+25; 16+30; 34+21; 18+30 | sim |
| Total 16·390; 12 abertos; 4 validados | Map | 44+52+75+70+46+55+48 = 390; abertos 1+1+2+3+2+2+1 = 12; 98 + 292 MW | sim |
| 2 confirmadas, 14 planejadas | Map | só fev e abr/2036 caem a menos de 180 dias de dez/2035 | sim |
| Primeira data aberta fev/2037, "14 months out" | Map | dez/2035 + 14 meses | sim |
| Posição da data nas barras; lado do quadrado = 4,4·√MW | Map | conferidas as 16 linhas | sim |
| R$ 96,0 mi = 9,6 + 38,4 + 48,0 | Site | 32.000 × 3.000; 10/40/50% | sim |
| 34,8 MVA, "15% to spare"; naves com 40% do terreno | Site | 32/0,92; 40/34,8 = 1,15; 5,6/14 | sim |
| 32 meses de aluguel; 51 meses; obra de 18 meses | Site | dez/2028 a jul/2031; 32+1+18; jul/2031 + 18 = jan/2033 | sim |
| R$ 51,2 mi; R$ 384 mil/mês; R$ 12,3 mi | Sell | 32.000 × 1.600; 9% × 51,2 / 12; × 32 = 12,29 | sim |
| 38 de 95; 57 recusados; "six in ten"; 33 + 5 | Sell | 95 − 38; 57/95 = 60%; 33 + 5 = 38 | sim |
| Margem de 1.388/kW, 46% | Investors | 3.000 + 432 − (1.600 + 300 + 24 + 120); 24 = 57 × 0,4 mi ÷ 950 MW | sim |
| Receita 536 | Investors | 160.000 × 3.000 = 480; 390.000 × 144 = 56,2 (base de fim de ano; a média do ano, ~420 MW, daria ~60: é conservador) | sim |
| Margem bruta 153 (32%); EBITDA 161 (30%) | Investors | 160.000 × 956; 153 + 56 − 48 (80 × 0,6); 161/536 | sim |
| Juros 26; resultado 135 | Investors | 7% × 374; 161 − 26 | sim |
| Capital 624, dívida 374; pico de 805 = 483 + 322 | Investors | 390.000 × 1.600; 60%; 503.000 × 1.600 = 804,8 | sim |
| Portfólio por ano | Investors | 38·950 − 22·560 = 16·390; acumulado 78 → 199 → 351 → 446 → 503 → 497 → 450 → 390 | sim |
| Maracanaú 01: 108,3 − 65,4 = 42,9 em 41 meses; TIR 28% | Investors | 96,0 + 12,3; saídas do cânone somam 65,4; jun/2028 a out/2031; fluxo mensal refeito dá 27,6% | sim |
| 37,3 com dívida; 5,6 de juros; TIR do capital próprio 50% | Investors | 60% × 51,2 = 30,7; os 5,6 só fecham com 0,565% ao mês pagos mês a mês (com 7%/12 daria 5,7); TIR refeita ≈ 50% | sim, com convenção |
| "Três anos" de aluguel e de carregamento | Investors | a tabela por ano implica ~3,5 anos (os 22 entregues: assinatura média em 2030,0, entrega em 2033,5) | aproximação conservadora |
| TAM 6,66 GW · R$ 20,0 bi | Investors | 6/0,85 = 7,06; − 0,40; × 3.000 = 19,98 | sim |
| SAM 2,33 · R$ 7,0 bi; SOM 0,56 · R$ 1,68 bi; 24%, "one in four" | Investors | 35% × 6,66; 560.000 × 3.000; 0,56/2,33 | sim |
| Caso baixo, 44% | Investors | (3,42/0,85 − 0,40) × 35% = 1,27; 0,56/1,27 | sim |
| 4,7% a 9,3% do custo da obra | Investors | 3.000/64.500 a 4.500/48.375 | sim |
| Mercado maior que a receita | Investors | TAM 20,0 > SOM 1,68 > receita anual 0,536 (bi) | sim |
| Datas da Story | Story | 2026 → 15/03/2027 → nov/2028 → 2029 → jul/2031 → 2032 → 2033 → 2035, em ordem; iguais às de Investors, Site, Sell e rodapés | sim |
| Números repetidos entre páginas | todas | 560·22, 390·16, 7, 8, 14, 80, R$ 3.000, R$ 1.600, 9%, 10/40/50, 180 dias, 10 dias úteis, 1.300, 38/95/57, 32 MW, datas de Maracanaú, escritórios de 2028 e 2032, as citações | iguais |

**6. Fatos fora do cânone**

Nenhum. Todo número, data, nome e citação visível está em EMPRESA.md com o mesmo valor. Há dois desvios no sentido inverso:
- O cânone tem dois números que o site deveria usar e não usa (achados 3 e 4).
- O custo de US$ 10,75 por watt aparece sem fonte numa página que promete "Public facts carry their source". No cânone a fonte é a Bloomberg Línea.

**7. Achados**

1. **Bloqueia: o site não navega.**
   - **Onde:** nas seis páginas. O menu é `<li>` sem `<a>`, e "Find a site by date" e "Check your contract" são `<span>` com cara de botão (index desktop-01 e mobile-01).
   - **Evidência:** não há nenhum `href` além do `base.css`. A banca abre a Home e nunca chega ao mapa, à ficha, ao modelo nem ao porquê.
   - **Sugestão:**
     - links relativos no menu e na marca;
     - "Find a site by date" para `map.html` e "Check your contract" para `sell.html`;
     - na Home, os cartões Capacity Map e Site File para `map.html` e `site.html`.

   O GUIA deixa isso para a Fase 5, mas sem isso o site não pode ser publicado.
2. **Enfraquece: o porquê está longe da Home.**
   - **Onde:** `index.html`. O porquê só aparece em `model.html`, nas capturas desktop-06 a 08.
   - **Evidência:** a Home responde só duas das três perguntas do enunciado.
   - **Sugestão:** uma faixa na Home, na voz de 2035, com link para Why 2035: "The ICMS incentives that brought these plants ended in 2033. Their grid contracts don't have to."
3. **Enfraquece: a promessa ao comprador não tem número.**
   - **Onde:** Home e Map.
   - **Evidência:** "Your power has a date" nunca diz quanto antes. O cânone diz: da decisão à energia, 32 a 38 meses com o sítio validado, contra 42 a 60 pela rede.
   - **Sugestão:** pôr essa linha sob o lede do Map e na Home.
4. **Enfraquece: R$ 800 e R$ 3.000 por kW lado a lado, sem explicação.**
   - **Onde:** Investors, em Why 2035 › 2026 e em Who pays.
   - **Evidência:** o leitor de VC vai perguntar por que pagar 3,75 vezes mais. O cânone responde: o lance compra só margem na rede básica; terreno, conexão e obra ficam com quem ganha.
   - **Sugestão:** uma frase com essa resposta em Who pays.
5. **Detalhe: artigos de lei tirados de cópia de terceiro.**
   - **Onde:** Sell e Investors (REN 1.000, arts. 139, 140, 142 e 155).
   - **Evidência:** EMPRESA.md › Fontes marca a REN como cópia do LegisWeb.
   - **Sugestão:** conferir no texto oficial da ANEEL antes de publicar.
6. **Detalhe: fundadores-paródia.**
   - **Onde:** Story, na abertura e nos cartões (desktop-01 e 04).
   - É decisão registrada do proprietário, e não reabro. Registro só o efeito: é o único ponto em que o site para de fingir que existe.
7. **Detalhe: a voz escapa da ficção.**
   - "Why 2035" fala com a banca; "Why now" manteria a ficção.
   - A TIR por sítio é mais pitch que site, mas é aceitável, porque o enunciado pede o modelo.
8. **Detalhe: o SOM mostra o realizado.**
   - **Onde:** Investors › Market.
   - **Sugestão:** chamar a linha de "Delivered", ou somar a carteira de 2036 a 2038.
9. **Detalhe: quebra de linha no rodapé da tabela do Map.**
   - **Onde:** "4 validated, 12 / open" e "2 confirmed, 14 / planned" (map desktop-04).
   - **Sugestão:** `nowrap`.
10. **Detalhe: rótulo fora da margem.**
    - **Onde:** o "2033" da linha do tempo do Site File passa da margem direita (site desktop-04).
11. **Detalhe: Story repete a Home.**
    - **Onde:** a faixa "Where we are now".
    - **Sugestão:** trocar por um fato novo e dar à origem uma cidade, com adição ao cânone.

Nas 94 capturas não há texto cortado, sobreposição, rolagem horizontal nem placeholder. Nenhuma marca real aparece em papel de endosso. As buscas não acharam empresa nem pessoa real com os nomes fictícios. Os mais próximos são Samline Ltd., Samelin AS e uma usina solar chamada Carnaúba, no Piauí, todos de outros setores.

**8. Veredito**

Pronto depois da correção marcada "bloqueia", que é a navegação. Recomendo fazer junto os achados 2 a 4: cada um é uma frase, e os dados já estão no cânone.

**9. As duas frases**

Eu lembraria deste case entre cem por vender a data em que a energia chega, comprada de uma fábrica que a reforma tributária vai tirar do lugar, com cada número conferível até o kVA. Eu o descartaria se o menu não levasse a lugar nenhum e eu ficasse com uma Home bonita que não diz por que isso só existe em 2035.

Fontes das buscas: [Samline Ltd.](https://panjiva.com/Samline-Ltd/63215071), [Samelin AS](https://village.ai/company/samelin), [Carnaúba solar farm](https://gem.wiki/Carna%C3%BAba_solar_farm).
