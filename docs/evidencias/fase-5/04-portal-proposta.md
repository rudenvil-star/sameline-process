# Portal do cliente — proposta

Claude Code (Claude Opus 5.5), 02/12/2026, pelo prompt
`Prompts/fase-5-publicacao/04-portal-proposta.md`, lendo o commit `208a2e6`.
Só proposta: cânone, pranchas, CSS e GUIA intocados. Datas e contas
conferidas por script.

## Tarefas e recursos

| Perfil    | Quem usa                                                             | Volta quando                                                             | Decide                                                             | Consulta                                                              | Próxima ação em 03/12/2035                                                |
| --------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Comprador | Renata Okubo, diretora de infraestrutura da Carnaúba Compute         | a cada etapa: resposta da distribuidora, aviso de saída, véspera da data | preparar a assinatura e os R$ 39,0 mi do handover; planejar a obra | estado, data, etapas, parcelas, documentos, os sítios da conta        | assinar o acordo de troca e pagar os 50% em 04/02/2036                    |
| Vendedor  | a conta da planta de Maracanaú 02, sem nome de empresa nem de pessoa | a cada aluguel e na preparação da saída                                  | quando avisar a saída; preparar a assinatura e a desocupação       | estado, data, etapas, preço recebido, aluguel, obrigações, documentos | manter a planta e a conta de demanda em dia; assinar e sair em 04/02/2036 |

Quem faz o quê, no caso recomendado:

| Momento           | Comprador                                    | Fábrica                                                              | Sameline                                    | Distribuidora                 |
| ----------------- | -------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------- | ----------------------------- |
| 10/2031 a 05/2032 | —                                            | pede o Contract Check; assina Bridge Lease, compromisso e procuração | estuda, consulta e compra                   | dá a resposta prévia          |
| 06/2032 a 02/2036 | —                                            | opera, titular; paga aluguel e a demanda                             | pode pagar a demanda no lugar da fábrica    | fatura a demanda à fábrica    |
| 12/2034 a 03/2035 | reserva; entrega o perfil de carga; paga 40% | —                                                                    | leva o perfil à distribuidora               | aprova a carga por escrito    |
| 01/08/2035        | —                                            | avisa a saída                                                        | a data passa a confirmada                   | —                             |
| 04/02/2036        | assina o acordo; paga 50%                    | assina o acordo; sai                                                 | indicou o comprador; procuração, se preciso | troca o titular               |
| até 04/05/2036    | passa a pagar a demanda; começa a obra       | —                                                                    | desmonta as naves e revisa a subestação     | fatura a demanda ao comprador |

Recursos: estado e data; a próxima ação; etapas com responsável; o dinheiro
de cada perfil; documentos como registro; os sítios da conta. Fora: pagar,
assinar, enviar arquivo, mensagens, alertas e comparar sítios, que é o
Capacity Map.

## O caso e o tempo

| Critério                    | A — Maracanaú 02, ativo em 03/12/2035                              | B — Maracanaú 01, concluído                          |
| --------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| O que a tela prova          | uma transação viva, com a data à frente e uma tarefa               | um arquivo de 2031                                   |
| Tarefa distinta das páginas | sim: o Site File mostra o sítio; o portal, o que falta a quem lê   | não: repete o Site File e o caso do For plant owners |
| Fatos novos                 | cerca de vinte: vínculo, meses, dia, preços deste sítio            | quase nenhum                                         |
| Pessoas                     | Renata, já no cânone; a fábrica sem nome                           | Renata e Sérgio, já no cânone                        |
| Coerência com o site        | é a 1ª linha do Capacity Map: "Validated for a buyer", "Confirmed" | coerente, mas sem próxima ação                       |

**Recomendo A.** Com B, nenhuma tela acrescentaria tarefa ao site, e eu
cortaria o portal. A usa o primeiro sítio do Capacity Map e põe nele a
Carnaúba, que volta para um segundo sítio: o depoimento de Renata, logo
abaixo do bloco na Home, ganha sentido.

A fábrica fica sem nome. A Fiação Jacaúna não serve: Sérgio "vendeu a planta
de Maracanaú", no singular. Na tela do comprador, ela é "the plant".

**Referência das duas vistas:** segunda, 3 de dezembro de 2035, fixa no HTML;
nada lê o relógio do navegador.

| Estado na tela             | Por que vale em 03/12/2035                                           |
| -------------------------- | -------------------------------------------------------------------- |
| Validated                  | a distribuidora aprovou em 03/2035                                   |
| Confirmed                  | o aviso de 01/08/2035 veio 187 dias antes da saída; a regra pede 180 |
| Due on handover            | os 50% vencem em 04/02/2036                                          |
| Paid through November 2035 | o aluguel de dezembro ainda não consta                               |
| Later                      | a desmontagem e a obra começam depois da troca                       |
| Delivered                  | Maracanaú 01, desde 07/2031                                          |
| in 63 days                 | conta fixa, de 03/12/2035 a 04/02/2036                               |

## Dados das duas telas

### Comprador — `portal-buyer.html`

| Campo ou registro | Na tela, em inglês                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Origem                                                  | Quem vê                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------- |
| Moldura           | "Client portal" · "Back to the site"                                                                                                                                                                                                                                                                                                                                                                                                                                                              | nova: rótulo descritivo, não nome de produto            | os dois                                         |
| Conta             | "Carnaúba Compute" · "Renata Okubo, Director of Infrastructure"                                                                                                                                                                                                                                                                                                                                                                                                                                   | cânone; o vínculo com Maracanaú 02 é novo               | comprador                                       |
| Referência        | "As of Monday, 3 December 2035"                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | nova                                                    | os dois                                         |
| Sítio             | "Maracanaú 02" · "Greater Fortaleza, CE" · "26 MW contracted demand"                                                                                                                                                                                                                                                                                                                                                                                                                              | cânone                                                  | os dois                                         |
| Perfil de carga   | "Inference, up to 26 MW"                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | nova, pela regra de Por trás                            | comprador                                       |
| Estado            | "Validated" · "The utility approved your load in writing in March 2035."                                                                                                                                                                                                                                                                                                                                                                                                                          | estado: cânone; mês: novo                               | comprador                                       |
| Data              | "Handover" · "Monday, 4 February 2036" · "Confirmed" · "in 63 days"                                                                                                                                                                                                                                                                                                                                                                                                                               | mês e "confirmada": cânone; dia: novo; 63: conta        | os dois                                         |
| Próxima ação      | "Next for you: on 4 February 2036, sign the holder-transfer agreement with the plant and pay the last 50%, R$ 39.0 million."                                                                                                                                                                                                                                                                                                                                                                      | nova, pela jornada do comprador                         | comprador                                       |
| Etapas            | "Reservation · Dec 2034 · You · Done" / "Validation · Jan 2035 · Sameline took your load profile to the utility · Done" / "Approval · Mar 2035 · The utility · Done" / "Exit notice · 1 Aug 2035 · The plant · Done" / "Handover · 4 Feb 2036 · You, the plant and the utility · Next" / "Site clearing · by 4 May 2036 · Sameline · Later" / "The build · 18 to 24 months · You · Later"                                                                                                         | meses e dias: novos; etapas, 90 dias e obra: cânone     | comprador; aprovação, aviso e handover, os dois |
| Parcelas          | "Reservation · 10% · Dec 2034 · 7.8 · Paid" / "Validation · 40% · Mar 2035 · 31.2 · Paid" / "Handover · 50% · 4 Feb 2036 · 39.0 · Due on handover" / "26,000 kW × R$ 3,000 · 100% · 78.0", em R$ milhões                                                                                                                                                                                                                                                                                          | R$ 3.000 e as parcelas: cânone; preço deste sítio: novo | comprador                                       |
| Pago              | "Paid so far: R$ 39.0 million of R$ 78.0 million"                                                                                                                                                                                                                                                                                                                                                                                                                                                 | conta                                                   | comprador                                       |
| Depois da troca   | "From 4 February 2036, the utility bills the contracted demand to you, during the build too."                                                                                                                                                                                                                                                                                                                                                                                                     | cânone `[premissa]`                                     | comprador                                       |
| No dia, detalhe   | "What happens on 4 February": "You and the plant sign the holder-transfer agreement. The utility switches the holder to you. You pay the last 50% and get the land. If the plant cannot sign, we sign for it with the power of attorney it gave us in May 2032."                                                                                                                                                                                                                                  | jornada e procuração: cânone; mês: novo                 | comprador                                       |
| Documentos        | "Pre-validation: the utility's prior answer for an inference load · Jan 2032 · On file" / "Holder-transfer commitment, signed by the plant · May 2032 · On file" / "Reservation receipt · Dec 2034 · On file" / "Your load profile · Jan 2035 · On file" / "Utility response: inference load approved · Mar 2035 · On file" / "Validation receipt · Mar 2035 · On file" / "Plant's exit notice, for 4 February 2036 · 1 Aug 2035 · On file" / "Holder-transfer agreement · To sign on 4 Feb 2036" | novos, no padrão da lista do Site File                  | comprador; sem recibos e perfil, os dois        |
| Sítios da conta   | "Maracanaú 02 · Validated · Handover 4 Feb 2036" / "Maracanaú 01 · Delivered July 2031 · Hall powered on January 2033 · Open the Site File"                                                                                                                                                                                                                                                                                                                                                       | cânone                                                  | comprador                                       |

O comprador não vê o preço pago à fábrica, o aluguel nem a reserva recusada
de Maracanaú 01, de outro cliente.

### Vendedor — `portal-owner.html`

| Campo ou registro  | Na tela, em inglês                                                                                                                                                                                                                                                                                                                                                                                                                                          | Origem                                             | Quem vê                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------- |
| Conta              | "Maracanaú 02 · Plant owner"                                                                                                                                                                                                                                                                                                                                                                                                                                | nova; sem nome                                     | vendedor                                       |
| Referência e sítio | como na tela do comprador                                                                                                                                                                                                                                                                                                                                                                                                                                   | —                                                  | os dois                                        |
| Estado             | "Under Bridge Lease since May 2032" · "You hold the contract until your exit."                                                                                                                                                                                                                                                                                                                                                                              | estado e regra: cânone; mês: novo                  | vendedor                                       |
| Data               | "Your exit" · "Monday, 4 February 2036" · "Confirmed" · "in 63 days"                                                                                                                                                                                                                                                                                                                                                                                        | como no comprador                                  | os dois                                        |
| Próxima ação       | "Next for you: keep the plant running and the utility's demand bill paid. On 4 February 2036, sign the holder-transfer agreement with Carnaúba Compute and leave the site."                                                                                                                                                                                                                                                                                 | nova                                               | vendedor                                       |
| Etapas             | "Contract Check · Oct 2031 · You · Done. Indicative offer in ten business days." / "Pre-validation · Jan 2032 · Sameline and the utility · Done" / "Bridge Lease · May 2032 · You and Sameline · Done" / "Buyer approved · Mar 2035 · The utility · Done. Carnaúba Compute, the buyer we named." / "Exit notice · 1 Aug 2035 · You · Done. 187 days ahead; 180 required." / "Exit and handover · 4 Feb 2036 · You, Carnaúba Compute and the utility · Next" | meses e dias: novos; etapas e prazos: cânone       | vendedor; aprovação, aviso e handover, os dois |
| Preço              | "Paid to you on signing: R$ 41.6 million · 26,000 kW × R$ 1,600 · May 2032"                                                                                                                                                                                                                                                                                                                                                                                 | R$ 1.600: média do cânone; usada neste sítio: novo | vendedor                                       |
| Aluguel            | "Rent: 9% a year on the price, R$ 312,000 a month, until your exit day" / "Paid through November 2035: 42 months, R$ 13.1 million"                                                                                                                                                                                                                                                                                                                          | regra: cânone; valores: conta                      | vendedor                                       |
| No dia, detalhe    | "What happens on 4 February": "You and Carnaúba Compute sign the holder-transfer agreement. The utility switches the holder, and you leave the site. Your rent ends that day. If you cannot sign, we sign with your power of attorney."                                                                                                                                                                                                                     | cânone                                             | vendedor                                       |
| Obrigações         | "Run the plant as the contract holder." / "Pay the utility's demand bill. If you don't, we can pay it for you." / "Sign the holder-transfer agreement with the buyer we name. If you cannot, we sign with your power of attorney."                                                                                                                                                                                                                          | cânone, cláusulas do Bridge Lease                  | vendedor                                       |
| Documentos         | "Indicative offer · Oct 2031" / "Pre-validation: the utility's prior answer for an inference load · Jan 2032" / "Bridge Lease agreement · May 2032" / "Holder-transfer commitment · May 2032" / "Power of attorney · May 2032" / "Your exit notice, for 4 February 2036 · 1 Aug 2035" / "Holder-transfer agreement with Carnaúba Compute · To sign on 4 Feb 2036"                                                                                           | novos; a oferta indicativa aparece sem valor       | vendedor                                       |

A fábrica não vê o preço nem as parcelas do comprador, nem o perfil de
carga: só a aprovação e quem a sucede.

### Contas refeitas

| Conta                    | Resultado                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------- |
| preço do comprador       | 26.000 kW × R$ 3.000 = R$ 78,0 mi; 7,8 + 31,2 + 39,0 = 78,0; pago 7,8 + 31,2 = 39,0 |
| preço da fábrica         | 26.000 kW × R$ 1.600 = R$ 41,6 mi                                                   |
| aluguel                  | 9% × 41,6 = R$ 3,744 mi por ano, R$ 312 mil por mês                                 |
| aluguel pago             | 06/2032 a 11/2035 = 42 meses × R$ 312 mil = R$ 13,104 mi, exibidos R$ 13,1 mi       |
| reserva ao handover      | 12/2034 a 02/2036 = 14 meses, o prazo médio do cânone                               |
| Bridge Lease ao handover | 05/2032 a 02/2036 = 45 meses                                                        |
| aviso e desmontagem      | 01/08/2035 a 04/02/2036 = 187 dias; 04/02/2036 + 90 dias = 04/05/2036               |
| dias da semana           | 03/12/2035 e 04/02/2036 são segundas                                                |
| ordem de assinatura      | os dois sítios de 2032 já entregues antes de maio; Cabo 02 e São José 01 depois     |

## Composição e interação

**Moldura compacta**, só nas duas páginas do portal, com os tokens atuais e
classes `portal-*` em `base.css`. Lima só na data, nunca em estado ou link.

| Parte     | Proposta                                                                                                            | Exceção ao GUIA                      |
| --------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| cabeçalho | Pine, uma linha de cerca de 64 px: logotipo da Home, "Client portal" em Fern, conta, referência, "Back to the site" | sem a `.nav` principal               |
| abertura  | faixa Pine compacta: olho, `h1` em `--t-g`, `.resumo`, estado em texto, `.cartao-data` lima                         | substitui a `.abre` e o `--t-titulo` |
| corpo     | Bone; trilho de âncoras à esquerda, fixo na rolagem; painéis Fern; tabelas como as do Site File                     | nenhuma                              |
| rodapé    | Pine, uma linha: símbolo, "© 2035 Sameline", "Back to the site"                                                     | sem sede e escritórios               |
| celular   | o trilho vira uma linha de âncoras que quebra; conta e referência descem para a faixa                               | nenhuma                              |

Ordem de leitura; as linhas 1 a 3 cabem em 1440×900:

| #   | Comprador                                                                                                                                     | Vendedor                                                                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | cabeçalho                                                                                                                                     | cabeçalho                                                                                                                                                 |
| 2   | faixa: olho "Your sites", `h1` "Maracanaú 02", resumo, "Validated · Date confirmed", cartão "Handover · Monday, 4 February 2036 · in 63 days" | faixa: olho "Under Bridge Lease since May 2032", `h1` "Maracanaú 02", resumo, "Exit confirmed", cartão "Your exit · Monday, 4 February 2036 · in 63 days" |
| 3   | painel "Next for you", com o detalhe "What happens on 4 February"                                                                             | idem, do lado da fábrica                                                                                                                                  |
| 4   | Steps: sete etapas, com data, responsável e estado                                                                                            | Steps: seis etapas                                                                                                                                        |
| 5   | Payments: parcelas e a demanda depois da troca                                                                                                | Bridge Lease: preço, aluguel e obrigações                                                                                                                 |
| 6   | Documents: um detalhe por documento                                                                                                           | Documents                                                                                                                                                 |
| 7   | Your sites: os dois sítios da conta                                                                                                           | —                                                                                                                                                         |
| 8   | rodapé                                                                                                                                        | rodapé                                                                                                                                                    |

| Tela      | Controle                                                                           | Tipo      | Resultado                                                          |
| --------- | ---------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------ |
| as duas   | "Back to the site", no topo e no rodapé                                            | link      | abre `index.html`                                                  |
| as duas   | trilho: Steps · Payments ou Bridge Lease · Documents · Your sites, só no comprador | âncoras   | rola até a seção, com foco visível                                 |
| as duas   | "What happens on 4 February"                                                       | `details` | abre quem assina, quem paga, o que a distribuidora faz e o plano B |
| as duas   | cada documento                                                                     | `details` | abre data, emissor e uma frase do conteúdo; nada baixa             |
| comprador | "See Maracanaú 02 on the Capacity Map"                                             | link      | `map.html#h-sitios`                                                |
| comprador | "Open the Site File", em Maracanaú 01                                              | link      | `site.html`                                                        |
| vendedor  | "How the Bridge Lease works"                                                       | link      | `sell.html#h-oferta`                                               |

Estados, "Due on handover" e "To sign" são texto, nunca botão. Sem
JavaScript.

## Demonstração no site

| Elemento | Proposta                                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| posição  | `section.secao.sem-topo` depois de "Two sides. One date." e antes do depoimento                                                             |
| layout   | desktop: texto num terço, imagem em dois; celular: texto, imagem, links                                                                     |
| olho     | "Client portal"                                                                                                                             |
| título   | "Follow your date."                                                                                                                         |
| texto    | "Buyers and plant owners follow the same date, each from their side. See what is done, what the utility decided, and what is left for you." |
| imagem   | `picture` com `desktop-01` e `mobile-01` da tela do comprador                                                                               |
| legenda  | "Carnaúba Compute's view of Maracanaú 02 on 3 December 2035: validated, with handover confirmed for 4 February 2036."                       |
| alt      | "The buyer's view in the client portal: Maracanaú 02, validated, handover on 4 February 2036, and the next step for Carnaúba Compute."      |
| links    | `.cta-2`: "See the buyer's view" e "See the plant owner's view"; nada de "Sign in"                                                          |

**O que a imagem prova:** a empresa opera em dezembro de 2035, com um cliente
e uma data à frente; a distribuidora decide, o portal registra; e o primeiro
comprador voltou, como confirma o depoimento logo abaixo.

**Custo estimado:** a Home tem 4.064 px no desktop e 6.258 px no celular. O
bloco soma cerca de 700 px no desktop, de 5 para 6 telas, e 1.100 px no
celular, de 8 para 9.

**Tensão:** o Capacity Map omite, de propósito, o comprador dos validados; a
Home mostraria o de Maracanaú 02. A Carnaúba já é pública pelo depoimento, e
a lista do Map segue sem compradores.

## Adição proposta ao cânone

Para `docs/EMPRESA.md` › Produto, depois de Por trás:

> ### Portal do cliente
>
> `[ficção]` Proposta do prompt `fase-5-publicacao/04-portal-proposta.md`.
>
> **Função.** Um portal web em que cada cliente acompanha a própria
> transação até a data: o que está feito, o que a distribuidora decidiu, o
> que falta e de quem depende. No site, "Client portal", rótulo descritivo,
> não nome de produto.
>
> **Perfis.** O comprador, que reservou um sítio, e a fábrica em Bridge
> Lease. Cada um vê só o que é seu: o comprador não vê o preço pago à fábrica
> nem o aluguel; a fábrica não vê o preço do comprador nem o perfil da carga.
> Custo interno e margem não aparecem.
>
> **Limites.** O portal não paga, não assina, não recebe arquivo e não
> decide. A distribuidora valida a carga e troca o titular fora dele; o
> portal mostra a resposta escrita como documento e só muda o estado depois
> dela. Cada vista tem uma data de referência fixa.
>
> **O caso mostrado: Maracanaú 02, em 3 de dezembro de 2035.** RM de
> Fortaleza (CE), 26 MW, validado, entrega confirmada em 02/2036 (Sítios em
> Bridge Lease no fim de 2035). Comprador: a Carnaúba Compute, no seu segundo
> sítio, com Renata Okubo como usuária. A fábrica não tem nome; na tela, é
> "the plant" e "Plant owner". Preço por kW: as médias do portfólio.
>
> | Data              | Fato                                                                                                            |
> | ----------------- | --------------------------------------------------------------------------------------------------------------- |
> | 10/2031           | Contract Check; oferta indicativa em dez dias úteis                                                             |
> | 01/2032           | Pré-validação: resposta prévia para carga de inferência até 26 MW                                               |
> | 05/2032           | Bridge Lease, compromisso de troca e procuração; R$ 41,6 mi pagos à fábrica, 26.000 kW × R$ 1.600               |
> | 06/2032 em diante | aluguel de R$ 312 mil por mês, 9% ao ano sobre R$ 41,6 mi; pago até 11/2035: 42 meses, R$ 13,1 mi               |
> | 12/2034           | A Carnaúba reserva para inferência e paga 10%, R$ 7,8 mi                                                        |
> | 01/2035           | Validação formal: a Sameline leva o perfil da carga à distribuidora                                             |
> | 03/2035           | A distribuidora aprova a carga; a Carnaúba paga 40%, R$ 31,2 mi                                                 |
> | 01/08/2035        | A fábrica avisa a saída para 04/02/2036, 187 dias antes; a data fica confirmada                                 |
> | 03/12/2035        | Data de referência das duas vistas                                                                              |
> | 04/02/2036        | Handover: fábrica e Carnaúba assinam o acordo; a distribuidora troca o titular; a Carnaúba paga 50%, R$ 39,0 mi |
> | até 04/05/2036    | A Sameline desmonta as naves e revisa a subestação                                                              |
>
> Contas: 26.000 × R$ 3.000 = R$ 78,0 mi = 7,8 + 31,2 + 39,0. Da reserva à
> troca, 14 meses, o prazo médio. Da referência à troca, 63 dias.
>
> **Estados**, em inglês na tela:
>
> | Estado                            | Quando vale                                                    |
> | --------------------------------- | -------------------------------------------------------------- |
> | Open for reservation              | sem comprador, como no Capacity Map                            |
> | Reserved                          | 10% pagos; a carga ainda não foi levada à distribuidora        |
> | In validation                     | o perfil está com a distribuidora, sem resposta                |
> | Validated                         | resposta escrita de aprovação; no Map, "Validated for a buyer" |
> | Refused                           | resposta escrita de recusa; os 10% voltam e o sítio reabre     |
> | Delivered                         | titular trocado                                                |
> | Planned · Confirmed               | a data, antes e depois do aviso de 180 dias                    |
> | Under Bridge Lease                | a fábrica opera, titular, e paga o aluguel                     |
> | Done · Next · Later               | a etapa feita, a próxima, as seguintes                         |
> | Paid · Due on handover · Returned | a parcela                                                      |
> | On file · To sign                 | o documento recebido; o documento a assinar                    |

## Decisões

**D1 — Recursos e cenário.** A) Maracanaú 02 ativo em 03/12/2035, Carnaúba
compradora, fábrica sem nome, com os fatos da adição. B) O mesmo, com nome
para a fábrica: exige nome novo, sua autorização e busca na web. C) Maracanaú
01 concluído: quase sem fato novo, mas sem tarefa distinta do site.
**Recomendo A**, aceitando que a Home mostre o comprador de um validado.

**D2 — Interfaces.** A) Duas telas na moldura compacta, como acima. B) Moldura
institucional: sem exceção ao GUIA, mas a tarefa cai abaixo da primeira tela.
C) Só o comprador: um prompt a menos, sem o "Two sides". **Recomendo A**; se o
prazo apertar, corte o vendedor primeiro. Divergência: o prompt 05 manda
identificar o Site File de Maracanaú 01 "como exemplo"; aqui ele é o sítio
entregue da própria conta, e assim apareceria.

**D3 — Inserção.** A) O bloco acima, imagem em dois terços. B) Só texto e
links: cerca de 250 px, sem prova. C) Imagem na largura toda: mais legível,
cerca de 1.100 px no desktop. **Recomendo A.**
