# Fase 6 — O diagrama unifilar de Maracanaú 01: a proposta

Resposta a `Prompts/fase-6-envio/03-unifilar.md`, Etapa 1, em 03/12/2026.
**Estado: aceito pelo proprietário em 03/12/2026.** As Etapas 1 e
2 estão abaixo, na ordem em que aconteceram.

A primeira versão pedia ao proprietário uma revisão de engenharia em sete
perguntas. Ele respondeu: "Eu não entendo da engenharia de um sítio desse;
para avaliar a estrutura proposta é preciso que você pesquise a fundo". A
revisão virou pesquisa: três subagentes de leitura da web, um por frente. As
respostas brutas estão em `03-unifilar-pesquisa.md`. Os pontos que mudaram a
proposta foram reabertos na fonte pelo agente principal: a REN 1.000, na cópia
compilada publicada pela Cemig, arts. 25, 26, 228, 235 e 302.

## O que a pesquisa disse

| Frente                       | Veredito sobre a primeira versão                                                                                                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A conexão, pela regulação    | **O ramal estava errado.** Em 69 kV, o ponto de conexão fica na seção de entrada da subestação do consumidor (REN 1.000, art. 25, V), e a distribuidora opera e mantém o sistema até ali (art. 26): o ramal é dela. A chave da derivação também é dela. |
| A medição                    | **Certa.** No ponto de conexão (art. 235), instalada e mantida pela distribuidora (art. 228), antes do disjuntor geral.                                                                                                |
| A entrada                    | **Ajustar.** Faltavam a lâmina de terra na seccionadora e os TCs de proteção antes do disjuntor geral, que é de 72,5 kV.                                                                                              |
| O arranjo                    | **Certo, conservador.** Disjuntor geral e um disjuntor por vão; secundário em duas seções com interligação normalmente aberta é o mais usual e o mais defensável.                                                      |
| A interligação               | **Corrigir.** Com um transformador fora, fechar a interligação põe 34,8 MVA numa unidade de 20 MVA, 174%. Só funciona com rejeição de carga, e a folha tem de dizer.                                                  |
| Os transformadores           | **Ajustar a placa.** O usual é "20/25 MVA ONAN/ONAF", Dyn1, com comutador sob carga e neutro aterrado por resistor.                                                                                                    |
| O painel de 13,8 kV          | **Certo**, com saídas de 630 A, barra de 1.250 A e 25 kA; faltava um banco de capacitores por seção, porque 0,92 é o mínimo de fator de potência do grupo A (art. 302).                                               |
| O comprador de data center   | **O ramal único não inviabiliza o sítio**: pelo Uptime Institute, o gerador é a fonte primária e a rede não conta para o Tier. Mas **"firm" estava errado**: com uma linha só, a capacidade firme contra a perda da linha é zero. A folha diz as duas coisas. |
| O limite de fornecimento     | **Plausível, até generoso**: o mercado costuma parar na conexão ou na subestação. Faltava dizer de quem é cada coisa depois da venda.                                                                                   |

## Os fatos, revistos

Entrariam em `EMPRESA.md` › Um sítio completo: Maracanaú 01 › Ficha, depois
de Subestação e Ramal. O único número existente que muda é a placa dos
transformadores, e só se a D4 for "20/25".

| #   | Fato proposto                                                                                                                                                                                     | Marca e apoio                                                            |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| F1  | **Ponto de conexão:** na seção de entrada da subestação. A distribuidora opera e mantém o sistema até ali.                                                                                       | `[fato — REN 1.000, arts. 25, V, e 26]`                                  |
| F2  | **Ramal:** deriva em tap da linha de 69 kV da distribuidora, por uma chave seccionadora tripolar operada por ela. Foi construído pela fiação e incorporado à distribuidora, que o opera; atende só o sítio. | `[ficção]`, no arranjo da norma de uma distribuidora real                 |
| F3  | **Medição para faturamento:** em 69 kV, logo após o ponto de conexão e antes do disjuntor geral; três TCs, três TPs e o medidor, da distribuidora. O painel de medição foi instalado pelo sítio. | `[fato — REN 1.000, arts. 228 e 235]`; o painel, `[ficção]`               |
| F4  | **Entrada:** para-raios, seccionadora tripolar com lâmina de terra, TCs de proteção e disjuntor geral de 72,5 kV com relé.                                                                       | `[ficção]`, no arranjo da mesma norma                                    |
| F5  | **Arranjo:** barra de 69 kV com dois vãos, cada um com seccionadora e disjuntor; T1 e T2 de 69/13,8 kV, Dyn1, com comutador sob carga e neutro aterrado por resistor; painel de 13,8 kV de 25 kA, em duas seções, uma por transformador, com interligação normalmente aberta. | `[ficção]`                                                               |
| F6  | **Saídas:** seis disjuntores de 630 A, três por seção, para o comprador; e um banco de capacitores por seção, que mantém o fator de potência em 0,92 ou acima.                                   | `[ficção]`; o 0,92, `[fato — REN 1.000, art. 302]`                         |
| F7  | **Limite de fornecimento:** o ponto de entrega são os terminais de saída dos seis disjuntores. A montante, a Sameline constrói, ensaia e energiza, e tudo é do comprador desde o handover, que passa a operar a subestação. A jusante, o projeto é dele: cabos, subestações unitárias, UPS, geradores e qualquer redundância. | `[ficção]`; fecha com o data hall ligado em 01/2033                       |
| F8  | **Alimentação e um transformador fora:** uma linha radial de 69 kV, sem segunda alimentação. Com um transformador fora, a interligação só fecha depois de rejeitar carga até 23 MW com ventilação forçada, ou 18,4 MW sem ela. Acima disso, ou se a linha cair, a carga vai para o backup do comprador. | `[ficção]`, com as contas abaixo                                         |
| F9  | **A revisão de 2031**, de agosto a outubro: relés trocados e ajustados, com a lógica de transferência e rejeição de carga; os dois transformadores ensaiados; as saídas das naves preparadas para o comprador. Cabe nos R$ 9,0 mi que o cânone já dá ao desmonte e à revisão. | `[ficção]`, sem número novo                                              |
| F10 | **A folha:** "Single-line diagram, as delivered", outubro de 2031.                                                                                                                                | `[ficção]`; depois da troca de titular, de 07/2031, na lista de documentos |

**A placa, se a D4 for "20/25":** "Subestação: 69/13,8 kV, no terreno, com
dois transformadores de 20/25 MVA ONAN/ONAF, 40 MVA no total sem ventilação
forçada". O resto da linha do cânone não muda: os 34,8 MVA e os 15% de folga
continuam certos, na base ONAN. No Site File, a ficha passa de "2 × 20 MVA,
40 MVA in all" a "2 × 20/25 MVA ONAN/ONAF, 40 MVA in all without fans", e
`grep` acha só esse uso nas páginas.

## As contas

Refeitas por script, com os números do cânone:

| Conta                                                    | Resultado                                     |
| -------------------------------------------------------- | --------------------------------------------- |
| A carga em MVA: 32 ÷ 0,92                                | 34,8 MVA, como no cânone                      |
| A folga com os dois, em ONAN: 40 ÷ 34,8                  | 15%, como no cânone                           |
| Um fora, com ventilação forçada: 25 × 0,92               | 23 MW, 71,9% dos 32; rejeição de 9 MW         |
| Um fora, sem ventilação: 20 × 0,92                       | 18,4 MW, 57,5% dos 32; rejeição de 13,6 MW    |
| Cada seção, com a interligação aberta: 16 ÷ 0,92         | 17,4 MVA: 87% em ONAN, 70% em ONAF            |
| Corrente de um transformador a 25 MVA, em 13,8 kV        | 1.046 A, abaixo da barra de 1.250 A           |
| Por saída, carga cheia em seis                           | 243 A, 39% de um disjuntor de 630 A           |
| Curto-circuito em 13,8 kV, estimado por uma das pesquisas | 12 a 14 kA, abaixo dos 25 kA do painel        |

Na página entram só os números do cânone, a placa, os 630 A e os 23 e 18,4 MW
de F8.

## O esboço, versão 2

`tmp/unifilar/esboco.html`, fora do Git. A captura, sem aviso: 1.245 px no
desktop e 1.654 px no celular. Com a seção, o Site File passaria de 9.466 px
para cerca de 11.100 px no celular, 14 telas de 15: cabe, com pouca folga.

O que mudou da versão 1:

- uma linha tracejada curta marca o ponto de conexão na entrada da subestação,
  e a chave 2 diz que o ramal é da distribuidora;
- a entrada segue a ordem da norma: para-raios, medição com TC e TP, seccionadora
  com lâmina de terra, TC de proteção e disjuntor geral;
- o neutro de cada transformador vai à terra por um resistor;
- cada seção do painel de 13,8 kV ganhou um banco de capacitores;
- a chave e três notas dizem a placa, a linha única, a rejeição de carga e o
  que não está desenhado: TPs de barra, serviço auxiliar e cubículos de
  reserva;
- o texto do SVG passou de 24 para 26 unidades: no celular, cerca de 12,4 px,
  acima do mínimo do prompt.

A lima continua só no ramal, como na planta da mesma página. O ramal é da
distribuidora, mas a lima não marca dono: marca a conexão que o contrato cobre.

## O que a pesquisa não confirmou

- A norma de distribuidora usada é de uma só empresa e anterior à REN 1.000;
  outras distribuidoras podem diferir nos detalhes da entrada.
- O texto oficial do PRODIST Módulo 5, do Uptime Institute e da TIA-942 não
  foi lido: o primeiro devolveu 403, e os outros dois são pagos. As
  afirmações sobre eles vêm de fontes secundárias.
- O nível de curto-circuito em 69 kV no local e a impedância dos
  transformadores são supostos.
- O degrau ONAF usual pode ser 25 ou 26,6 MVA; a proposta usa 25.

Nada disso aparece na página como fato; tudo o que é do sítio é ficção do
cânone.

## As decisões do proprietário

| Decisão                     | Opções                                                                                                   | Recomendação                                                                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1 — a linha única e um transformador fora | dizer na folha, em duas notas, a linha radial sem segunda alimentação e a rejeição de carga; não dizer | dizer: as duas pesquisas apontam que é a primeira coisa que um engenheiro procura, e declarar o limite diferencia quem vende                                 |
| D2 — o lugar                | seção nova logo depois de "Same line. New holder."; painel dentro de "Read the file."                   | seção nova depois da planta: a planta é o sítio visto de cima, e o unifilar, o mesmo sítio em eletricidade                                                    |
| D3 — a lista de documentos  | a folha entra em "Documents on file", com outubro de 2031; não entra                                    | entra: a folha é um documento do arquivo do sítio                                                                                                              |
| D4 — a placa                | "20/25 MVA ONAN/ONAF", com 23 MW com um transformador fora; "20 MVA", com 18,4 MW                        | "20/25 MVA ONAN/ONAF": é como a placa de um transformador desse porte se escreve, e a capacidade com um fora sobe de 57,5% para 71,9% da demanda. Muda uma linha do cânone e uma da ficha |

**O texto da seção**, proposto, na voz do GUIA:

- olho: "Single-line, as delivered";
- `h2`: "Handed over at 13.8 kV.";
- parágrafo: "October 2031, after the substation review. The utility’s side
  ends at the substation entrance, where it meters. Ours ends at the 13.8 kV
  breakers. Past them, you build.";
- legenda: "Single-line diagram, simplified. Sheet 01 of the site file."

## Etapa 2 — Cânone e prancha

**O aceite**, em 03/12/2026: "Aceito", D1 a D4 na versão recomendada.

**O cânone, antes do HTML.** Em `EMPRESA.md` › Um sítio completo: Maracanaú
01: a placa da Subestação passou a 20/25 MVA ONAN/ONAF, sem mudar outro
número; o Ramal ganhou a derivação e a incorporação; e o bloco Unifilar, logo
depois da Ficha, tem os nove itens desta proposta. Em Fontes, a cópia da REN
1.000 publicada pela Cemig, para os cinco artigos; no cabeçalho, a entrada.

**A prancha.** Em `site.html`: a seção nova, "Our scope ends at 13.8 kV.",
logo depois da planta; a placa nova na ficha; e a folha em "Documents on
file", com outubro de 2031. Os estilos ficaram no `<style>` da página, com os
tokens de papel do `base.css`, que não mudou: a tabela de hashes do portal,
em `07-portal-no-site.md`, continua valendo. Só o `site.html` mudou em
`pranchas/`.

**O que a captura e a releitura pegaram:**

- "Single-line, as delivered", de outubro, contradizia "This site was
  delivered in July 2031", na mesma página. Virou "as built", a folha feita
  depois da obra, no vocabulário da engenharia.
- O "you" da proposta falava com um comprador que já existe: o sítio é da
  Carnaúba desde 2031. As frases sobre este sítio passaram a "the buyer".
- O rótulo "OUR SCOPE", mais longo que "SAMELINE", encostava na última saída.
  As saídas e os bancos de capacitores se aproximaram 10 unidades, e o texto
  ficou no tamanho, acima de 12 px no celular.

**A conferência independente.** Um subagente de leitura, que não escreveu a
seção, conferiu 43 fatos contra o cânone e refez as contas: 37 OK e seis
problemas, todos procedentes e corrigidos.

| Achado                                                                                  | Correção                                                                                           |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| "Ours ends…" e o rótulo "SAMELINE" sugeriam que a subestação era da Sameline em outubro | o rótulo virou "OUR SCOPE", e o parágrafo diz que a subestação é do comprador desde o handover      |
| "Handed over at 13.8 kV." colidia com o Handover de julho                               | o `h2` virou "Our scope ends at 13.8 kV."                                                         |
| "Sheet 01" e a nota "Not shown" não estavam no cânone                                   | entraram no bloco Unifilar                                                                         |
| A medição no cânone, sem vírgula, deixava ambíguo de quem eram os TCs e TPs             | "e o medidor, todos da distribuidora"                                                              |
| O `desc` punha a medição antes dos para-raios; o desenho, depois                        | o `desc` segue o desenho, e o cânone diz a ordem da entrada                                       |
| Os disjuntores dos transformadores e dos bancos não estavam no cânone                   | entraram no Arranjo; o `desc` diz que o ponto de entrega são os terminais de saída               |

**A captura**, sem aviso, rodada com os temporários em `tmp/` porque o disco
C: está cheio:

| Página      | Antes                      | Depois                      |
| ----------- | -------------------------- | --------------------------- |
| `site.html` | 5.393 px e 6 telas no desktop; 9.466 px e 12 no celular | 6.772 px e 8 telas no desktop; 11.233 px e 14 no celular |

Por hash, contra a captura de antes: `desktop-01`, `mobile-01` e
`mobile-02` ficaram iguais. `desktop-02` e `mobile-03` mudaram pela ficha,
com a placa nova e o documento novo; as seguintes, porque a seção nova empurra
o resto. Todas as telas foram vistas.
