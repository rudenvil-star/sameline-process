# Crítica da banca ao site — Codex

**Resposta bruta, sem edição, ao prompt `fase-4-pranchas/06-banca.md`, parte A,
01/12/2026.** Uma instância isolada no papel `banca` no Codex (`gpt-6.1-sol`,
modelo conferido nos metadados da execução), sem herdar a conversa do agente
principal, com o pedido do prompt palavra por palavra. A parte B já havia
rodado; o agente principal leu somente seu cabeçalho para conferir a versão,
sem passar à banca o parecer ou qualquer opinião sobre o site.

Pasta preparada para a banca: `tmp/banca-04/`, com apenas `CASE.md`,
`EMPRESA.md`, `pranchas/` inteira, com `assets/`, e as 94 capturas
das seis páginas em `capturas/`, feitas uma página por vez antes da rodada,
todas sem aviso. Os 106 arquivos foram conferidos byte a byte contra
as fontes no repositório. A lista do que a banca efetivamente abriu está no
item 1 do parecer.

SHA-256 do material, idêntico ao registrado na parte B:

- `EMPRESA.md`: `258500414DDCDCDE4584323CAAEF8900821FE084E28D5740B41E47FCF0F7370D`
- `CASE.md`: `B71FD075306A2642E94A7E83F6AC508313C7E0F8707D095F43FF2250E57BF1AD`
- `pranchas/`, manifesto: `52DCB500DABB5F4A70B8EEFDD459538E67D0BCEDFC56067F26AB77BD2E6BBA14`.
  É o SHA-256 da lista de todos os arquivos da pasta, uma linha por arquivo,
  com o caminho relativo a `pranchas/` em barras `/`, um espaço e o SHA-256
  dele em maiúsculas; linhas em ordem lexicográfica do caminho, unidas por `\n`,
  sem `\n` no fim.

---

**1. Li**

Na ordem da primeira abertura, todos os caminhos locais abaixo de `tmp/banca-04/`, salvo `AGENTS.md`:

- `AGENTS.md`;
- `pranchas/index.html`, `map.html`, `site.html`, `sell.html`, `model.html`, `story.html`;
- todas as 94 capturas, nesta ordem: `pranchas__index` desktop 01–04/mobile 01–07; `pranchas__map` 01–05/01–09; `pranchas__site` 01–06/01–12; `pranchas__sell` 01–06/01–09; `pranchas__model` 01–09/01–15; `pranchas__story` 01–05/01–07;
- `CASE.md`, `EMPRESA.md`, `pranchas/base.css`.

Os itens 2–4 foram respondidos antes de abrir `CASE.md` e `EMPRESA.md`. Depois, reli trechos das páginas e duas capturas ampliadas.

Web: buscas pelos nomes fictícios; tentativa no [Annuaire des Entreprises](https://annuaire-entreprises.data.gouv.fr/entreprise/sameline-899936306), bloqueada por 403; [Companies House](https://find-and-update.company-information.service.gov.uk/company/08685843); [Pappers](https://www.pappers.fr/entreprise/sameline-899936306); [BODACC](https://www.bodacc.fr/annonce/detail-annonce/A/20210113/3893), sem conteúdo da ficha; [extrato oficial INPI/RNE](https://data.inpi.fr/export/companies?format=pdf&ids=%5B899936306%5D).

**2. Em um minuto, só pelo site**

**Para quem:** operadores de data centers de inferência que precisam de dezenas de MW nas metrópoles; do outro lado, proprietários de fábricas que vão sair ou consolidar produção. Achei em `index` e `sell`.

**Como resolve:** compra imóvel e posição contratual antes da saída, mantém a fábrica como locatária e entrega o sítio com transferência validada pela distribuidora. Achei em `index` e demonstrado em `site`.

**Por que 2035:** encerramento dos incentivos de localização, fila elétrica e inferência regional tornam valioso preservar conexões existentes. Achei em `story` e, mais detalhadamente, em `model`; não na home.

**3. Notas**

**Originalidade: 4/5.** Transformar uma conexão industrial que iria caducar numa data comercializável é específico e memorável.

**Pensamento e cuidado: 4/5.** Contrato, recusa, devolução, cronologia, dois pagadores e contas mostram elaboração; navegação inoperante prejudica a entrega.

Parece empresa real no serviço e no dossiê, mas os fundadores paródicos quebram a imersão.

Não cai em “X com IA”: IA gera demanda; o mecanismo comercial é imobiliário, contratual e elétrico.

**4. Página mais forte e mais fraca**

**Mais forte: Site File.** Demonstra o negócio num endereço, incluindo uma venda recusada e o depósito devolvido.

**Mais fraca: Story.** “Melon Dusk” e “Peter The’ill” desviam a atenção do achado operacional e diminuem a seriedade.

**5. Contas refeitas**

Valores financeiros em R$ milhões, salvo indicação.

| Número | Página | Conta refeita | Fecha? |
|---|---|---|---|
| Fortaleza: 44 MW, 2 sítios | Map | 26 + 18 = 44; 1 aberto | Sim |
| Recife: 52 MW, 2 sítios | Map | 24 + 28 = 52; 1 aberto | Sim |
| Salvador: 75 MW, 3 sítios | Map | 30 + 21 + 24 = 75; 2 abertos | Sim |
| Goiânia–Anápolis: 70 MW, 3 sítios | Map | 24 + 21 + 25 = 70; 3 abertos | Sim |
| Vitória: 46 MW, 2 sítios | Map | 16 + 30 = 46; 2 abertos | Sim |
| Interior paulista: 55 MW, 2 sítios | Map | 34 + 21 = 55; 2 abertos | Sim |
| Curitiba: 48 MW, 2 sítios | Map | 18 + 30 = 48; 1 aberto | Sim |
| Total do mapa | Map | 44 + 52 + 75 + 70 + 46 + 55 + 48 = 390 MW; 16 sítios; 12 abertos | Sim |
| Estados e entregas | Map | 4 validados + 12 abertos = 16; 2 confirmados + 14 planejados = 16; 98 + 171 + 121 = 390 MW em 2036/37/38 | Sim |
| Primeiras datas abertas | Map | SP fev/37; GO mar/37; CE mai/37; ES jun/37; PE ago/37; PR out/37; BA nov/37: coincidem com a lista | Sim |
| Preço e parcelas | Site; percentuais também Index, Map, Investors | 32.000 × 3.000 = 96; 10% = 9,6; 40% = 38,4; 50% = 48; soma = 96 | Sim |
| Subestação e terreno | Site | 2 × 20 = 40 MVA; 32 ÷ 0,92 = 34,783; 40 ÷ 34,783 − 1 = 15%; 5,6 ÷ 14 = 40% | Sim |
| Compra e aluguel | Sell, Investors | 32.000 × 1.600 = 51,2; 51,2 × 9% ÷ 12 = 0,384/mês; × 32 = 12,288 ≈ 12,3; 1.600 × 9% = 144/kW/ano | Sim |
| Margem por kW | Investors | Custos: 1.600 + 300 + 24 + 120 = 2.044; aluguel: 144 × 3 = 432; margem: 3.000 + 432 − 2.044 = 1.388; ÷ 3.000 = 46,27% | Sim |
| Estudos recusados | Investors, Sell | 57 × 0,4 milhão ÷ 950.000 kW = 24/kW; 57 + 38 = 95; 57 ÷ 95 = 60%; 33 + 5 = 38 | Sim |
| Portfólio anual, MW | Investors | 78; 78+121=199; +152=351; +149−54=446; +128−71=503; +122−128=497; +100−147=450; +100−160=390 | Sim |
| Totais acumulados | Investors; entregues também Index e Story | Assinados: 38/950 MW; entregues: 22/560 MW; diferença: 16/390 MW, igual ao Map | Sim |
| Receita 2035 | Investors | 160.000 × 3.000 + 390.000 × 144 = 536,160 ≈ 536 | Sim, base de fim de ano declarada |
| Margem bruta 2035 | Investors | 160.000 × (3.000 − 2.044) = 152,960 ≈ 153; ÷ 480 = 31,87% | Sim |
| EBITDA e resultado | Investors | 152,960 + 56,160 − 80 × 0,6 = 161,120; ÷ 536,160 = 30,05%; juros: 624 × 60% × 7% = 26,208; resultado: 134,912 ≈ 135 | Sim |
| Capital | Investors | 390.000 × 1.600 = 624; dívida = 374,4 ≈ 374; pico: 503.000 × 1.600 = 804,8; dívida 482,88 ≈ 483; equity 321,92 ≈ 322 | Sim |
| TAM | Investors | 6 ÷ 0,85 − 0,40 = 6,6588 GW; × 3 bilhões/GW = 19,976 ≈ 20 bilhões | Sim |
| SAM, SOM e participação | Investors | 6,6588 × 35% = 2,3306 GW, R$ 6,992 bilhões; SOM 0,56 × 3 = R$ 1,68 bilhão; 0,56 ÷ 2,3306 = 24,03% | Sim |
| Cenário baixo e custo da obra | Investors | (3,42 ÷ 0,85 − 0,40) × 35% = 1,2682 GW; 0,56 ÷ 1,2682 = 44,16%; comparação da obra: 4,65%–9,30% | Sim |
| Maracanaú completo | Investors, Site, Sell | Entradas: 96 + 12,288 = 108,288; saídas: 0,4 + 51,2 + 0,8 + 32×0,107 + 0,6 + 9 = 65,424; lucro 42,864 ≈ 42,9 | Sim |
| TIR e dívida do sítio | Investors | Fluxos mensais: TIR 27,62% ≈ 28%; dívida 30,72; juros mensais equivalentes a 7% a.a.: total 5,558; lucro 37,306; TIR equity 50,28% | Sim |
| Story, em ordem | Story; datas repetidas em outras páginas | 2026 origem → 15/03/2027 fundação → nov/2028 Bridge Lease/escritório Fortaleza → 2029 corte → jul/2031 entrega → 2032 Curitiba → 2033 fim do ICMS → 2035 balanço | Sim |
| Cronologia do primeiro sítio | Site, Sell, Investors, Story | mar/2028 check; jun pré-validação; nov assinatura; dez/2028–jul/2031 = 32 meses inclusivos; jul/2031–jan/2033 = 18 meses | Sim |
| Outros números repetidos | Index, Map, Site, Sell, Investors, Story | 7 regiões; 8 distribuidoras; 14 compradores; 80 pessoas; 1.300 checks; 10 dias úteis; 180 dias; 32 MW/69 kV; preços 1.600/3.000; datas legais 2021/2023/2029/2033 e escritórios 2028/2032 | Mesmos valores |

**6. Fatos fora do cânone**

Não encontrei número, data, nome ou citação visível sem sustentação em `EMPRESA.md`, nem valores divergentes entre páginas. O apóstrofo tipográfico em “Peter The’ill” não muda o personagem. As paródias estão explicitamente autorizadas no cânone.

**7. Achados, por gravidade**

- **Bloqueia — todas as páginas, menu; `index.html`, CTAs.** Evidência: zero elementos `<a>`, `<button>` e scripts nas seis páginas; menu em `<li>` e botões em `<span>`. Quem recebe apenas a home não alcança as outras páginas. **Sugestão:** ligar menu, marca e CTAs aos HTML correspondentes.
- **Enfraquece — nome Sameline.** Existe uma sociedade imobiliária francesa com esse nome, confirmada pelo [INPI/RNE](https://data.inpi.fr/export/companies?format=pdf&ids=%5B899936306%5D). Contradiz a conferência interna de ausência no setor imobiliário; não demonstra impedimento jurídico nem endosso. **Sugestão:** corrigir o registro e devolver a manutenção do nome à decisão do proprietário.
- **Enfraquece — `story.html`, fundadores.** A paródia é deliberada, mas introduz humor de celebridade numa empresa apresentada com sobriedade técnica. **Sugestão:** reconsiderar os nomes; não tratar como erro de cânone.
- **Enfraquece — `index.html`, abertura.** Explica público e mecanismo, mas não a mudança que torna 2035 necessário. **Sugestão:** trazer uma frase sobre reforma, saídas industriais e inferência regional.
- **Enfraquece — `model.html`, resultados anuais.** Aluguel e juros usam saldos finais para representar o ano inteiro. A conta está declarada e fecha, mas é uma simplificação financeira. **Sugestão:** identificar o demonstrativo como estimativa simplificada.

Não vi placeholder, sobreposição ou corte intrínseco nas capturas. As interrupções nas bordas continuam na captura seguinte. Não há indício visual de rolagem horizontal; não a medi num navegador. Não identifiquei entidade real apresentada como cliente, parceira, investidora ou autora de depoimento.

**8. Veredito**

**Pronto depois das correções marcadas “bloqueia”.** O conteúdo sustenta o case; a navegação impede que a banca o veja.

**9. Duas frases finais**

Eu lembraria da empresa que transforma uma conexão prestes a caducar numa data de entrega, demonstrada por uma carga recusada e um depósito devolvido.

Eu a descartaria se o link me prendesse numa home com botões decorativos e escondesse justamente as páginas que provam o negócio.