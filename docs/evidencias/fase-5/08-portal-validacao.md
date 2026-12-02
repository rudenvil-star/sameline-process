# Portal — validação das interfaces e da demonstração

IA: Codex (GPT-6). Data: 2 de dezembro de 2026. Commit lido: `208a2e67f9d1cb77da75aa730fd739bd9488929c`, com alterações locais anteriores preservadas. Modo criticar; sessão nova, sem delegação. Skill: revisor.

## Leitura inicial — registrada antes do aceite, da proposta e do cânone

Li primeiro `index.html`, `portal-buyer.html` e `portal-owner.html` e abri suas 33 capturas atuais (13 desktop, 20 mobile).

| Perfil | O que o visitante consegue entender |
| --- | --- |
| Comprador | Renata Okubo, diretora de infraestrutura da Carnaúba Compute, acompanha Maracanaú 02 em 3/12/2035: 26 MW, carga aprovada por escrito em março, entrega confirmada para 4/2/2036, em 63 dias. Sua próxima tarefa é assinar a transferência e pagar R$ 39 milhões; R$ 39 milhões já foram pagos. Maracanaú 01 é histórico entregue, com hall energizado, e não uma segunda operação pendente. |
| Fábrica | O proprietário de Maracanaú 02, sem pessoa nomeada, vê a mesma referência e saída confirmada. Deve manter a fábrica e a demanda pagas e, na saída, assinar com a Carnaúba e desocupar. Vê o preço já recebido, aluguel e obrigações que ainda vigem. |

As interfaces acrescentam acompanhamento de contrato individual: responsabilidade, comprovantes resumidos, dinheiro pago versus devido e próxima ação. O material da Home sobre Map, Site File e For plant owners descreve aquisição e processo; aqui aparece execução. As datas, recibos e perspectivas distintas dão aparência de produto em uso. O conteúdo é demonstrativo: os documentos expandem resumos, e assinar/pagar são instruções, sem controles transacionais aparentes.

A Home oferece dois links nomeados e ambos os portais exibem retorno no topo e rodapé. No desktop, a captura deixa ler estado, data e a tarefa principal; o texto miúdo da barra e trilho exige abrir a interface. No celular, a imagem mostra apenas cabeçalho, estado e data: a tarefa «Next for you» fica fora do recorte. A legenda reforça a data, mas não supre essa tarefa. Essa limitação foi observada antes de ler a intenção do projeto e permanece nesta revisão.

## Inventário conferido

Escopo: fatos do portal e do novo bloco, inclusive documentos fechados, imagens, SVG, `<title>`, `alt`, `aria-label` e CSS gerado. C = comprador; V = fábrica; H = Home; M = Map; S = Site File; P = For plant owners; I = Investors; T = Story. As seções abaixo são de `EMPRESA.md`. Repetições do mesmo fato compartilham a linha.

| Fato/valor visível | Página/perfil e ocorrência | Seção do cânone | Estado |
| --- | --- | --- | --- |
| Sameline | C/V: marca SVG, texto, `aria-label`, `<title>`, rodapé; H: imagem | Nome e marca | igual |
| Client portal, rótulo descritivo | C/V: cabeçalho e `<title>`; H: bloco, imagem e `alt` | Portal do cliente — Função | igual |
| Carnaúba Compute compra Maracanaú 02 | C: conta e documentos; V: contraparte; H: imagem, legenda e `alt` | Portal do cliente — O caso mostrado | igual |
| Renata Okubo, Director of Infrastructure | C: conta; H: imagem; também depoimentos H/S | Público; Pessoas fictícias | igual |
| Plant owner / the plant, sem nome | V: conta; C: ação e documentos | Portal do cliente — O caso mostrado | igual |
| As of 3 December 2035 | C/V: referência fixa; H: imagem e legenda | Portal do cliente — O caso mostrado | igual |
| Monday, 3 December 2035 | C/V: referência; H: imagem | Portal do cliente — O caso mostrado | conta |
| Maracanaú 02, Greater Fortaleza, CE | C/V: abertura e títulos; H: imagem; M: primeira linha | Sítios em Bridge Lease no fim de 2035 | igual |
| 26 MW contracted demand | C/V: resumo; H: imagem; M: lista e SVG regional | Sítios em Bridge Lease no fim de 2035 | igual |
| Inference, up to 26 MW, carga da Carnaúba | C: resumo/perfil; H: imagem | Portal do cliente — O caso mostrado | igual |
| Validated / Validated for a buyer | C: abertura e Your sites; H: imagem, `alt`, legenda; M: primeira linha | Portal do cliente — Estados; Sítios em Bridge Lease no fim de 2035 | igual |
| Aprovação escrita da carga em March 2035 | C: abertura/documento; V: etapa de aprovação | Portal do cliente — O caso mostrado | igual |
| Carga aprovada cabe sem obra | C: resposta da distribuidora | Produto; Portal do cliente — Documentos | igual |
| Date confirmed / Exit confirmed / Confirmed | C/V: abertura e cartão; H: imagem/legenda; M: primeira linha | Portal do cliente — Estados; Sítios em Bridge Lease no fim de 2035 | igual |
| Handover / Your exit: 4 February 2036 | C/V: cartão, ação, etapas, documentos; H: imagem, legenda, `alt`; M: February 2036 | Portal do cliente — O caso mostrado | igual |
| Monday, 4 February 2036 | C/V: cartão; H: imagem | Portal do cliente — O caso mostrado | conta |
| Confirmed · in 63 days | C/V: cartão; H: imagem | Portal do cliente — Contas | conta |
| Under Bridge Lease since May 2032 | V: abertura | Portal do cliente — O caso mostrado | igual |
| Fábrica continua titular até sair | V: estado/resumo/obrigações; C: detalhe da troca | A jornada do vendedor | igual |
| Contract Check: Oct 2031, fábrica, Done | V: Steps | Portal do cliente — O caso mostrado | igual |
| Oferta em ten business days | V: Steps e documento; H/P: jornada pública | A jornada do vendedor | igual |
| Pre-validation: Jan 2032, Sameline e distribuidora, Done | V: Steps; C/V: documento | Portal do cliente — O caso mostrado | igual |
| Resposta prévia vale para inferência até 26 MW; carga individual ainda exige validação | C/V: documento de pré-validação; M: explicação da reserva | Por trás; Portal do cliente — O caso mostrado | igual |
| Bridge Lease: May 2032, fábrica e Sameline, Done | V: Steps e documento | Portal do cliente — O caso mostrado | igual |
| Reservation: Dec 2034, comprador, Done | C: Steps | Portal do cliente — O caso mostrado | igual |
| Validation: Jan 2035, Sameline levou perfil, Done | C: Steps | Portal do cliente — O caso mostrado | igual |
| Approval / Buyer approved: Mar 2035, distribuidora, Done | C/V: Steps | Portal do cliente — O caso mostrado | igual |
| Exit notice: 1 Aug 2035, fábrica, Done | C/V: Steps e documentos | Portal do cliente — O caso mostrado | igual |
| Aviso 187 days ahead | C/V: documento; V: Steps | Portal do cliente — Contas | conta |
| 180 required | C/V: documento; V: Steps; H/P: regra pública | A jornada do vendedor | igual |
| Handover / Exit and handover: Next; comprador, fábrica e distribuidora | C/V: Steps | Portal do cliente — O caso mostrado; Estados | igual |
| Próxima tarefa do comprador: assinar com a fábrica e pagar os 50% finais | C: Next for you e detalhe; H: imagem desktop e `alt` | Portal do cliente — O caso mostrado; A jornada do comprador | igual |
| Comprador recebe terreno na troca | C: detalhe | A jornada do comprador | igual |
| Distribuidora troca titular, fora do portal | C/V: detalhes/documentos | Portal do cliente — Limites; A jornada do comprador | igual |
| Sameline pode assinar pela fábrica com procuração de May 2032 | C: detalhe; V: detalhe e documento | A jornada do vendedor; Portal do cliente — O caso mostrado | igual |
| Fábrica deve seguir operando e pagar demanda até sair | V: Next for you e obrigações | A jornada do vendedor | igual |
| Sameline pode pagar demanda pela fábrica | V: obrigações | A jornada do vendedor | igual |
| Fábrica assina com Carnaúba e desocupa em 4 February 2036 | V: Next for you e detalhe | Portal do cliente — O caso mostrado | igual |
| Aluguel termina no dia da saída | V: detalhe e Bridge Lease | A jornada do vendedor | igual |
| Demanda passa a ser faturada ao comprador em 4 February 2036, inclusive durante a obra | C: nota de Payments | A jornada do comprador | igual |
| Site clearing by 4 May 2036, Sameline, Later | C: Steps | Portal do cliente — O caso mostrado | conta |
| The build: 18 to 24 months, comprador, Later | C: Steps; H: jornada | A jornada do comprador | igual |
| Contrato continua: same demand, same terms | C/V: acordo de troca | Por trás | igual |
| Carnaúba tem dois sítios: 02 atual e 01 entregue | C: Your sites; H: bloco junto ao depoimento | Portal do cliente — O caso mostrado | igual |
| Maracanaú 01: Delivered July 2031 | C: Your sites; S/P/I/T: histórico público | Um sítio completo: Maracanaú 01 | igual |
| Maracanaú 01: Hall powered on January 2033 | C: Your sites; S: histórico/legenda SVG | Um sítio completo: Maracanaú 01 | igual |
| R$ 3,000 por kW | C: total; S/I: preço público | Portal do cliente — O caso mostrado; Um sítio completo: Maracanaú 01 | igual |
| 26,000 kW | C/V: contas | Portal do cliente — O caso mostrado | conta |
| R$ 78.0 million, preço total | C: Payments | Portal do cliente — Contas | conta |
| Reservation: 10% | C: parcela/recibo; H/M/S/I: regra pública | A jornada do comprador | igual |
| Reservation: R$ 7.8 million, Paid Dec 2034 | C: parcela/recibo | Portal do cliente — O caso mostrado | conta |
| Validation: 40% | C: parcela/recibo; H/M/S/I: regra pública | A jornada do comprador | igual |
| Validation: R$ 31.2 million, Paid Mar 2035 | C: parcela/recibo | Portal do cliente — O caso mostrado | conta |
| Handover: 50% | C: ação/parcela; H/M/S/I: regra pública | A jornada do comprador | igual |
| Handover: R$ 39.0 million, Due on handover, 4 Feb 2036 | C: ação/parcela | Portal do cliente — O caso mostrado | conta |
| 100% no total | C: rodapé da tabela | Portal do cliente — Contas | conta |
| Paid so far: R$ 39.0 million | C: Payments | Portal do cliente — Contas | conta |
| Reserva volta se houver recusa; não há Returned nesta operação aprovada | C: recibo | A jornada do comprador; Portal do cliente — Estados | igual |
| R$ 1,600 por kW | V: compra; P/I: média pública | Portal do cliente — O caso mostrado | igual |
| R$ 41.6 million pagos à fábrica em May 2032 | V: Bridge Lease | Portal do cliente — Contas | conta |
| Aluguel: 9% a year on the price | V: tabela/documento; H/P/I: regra pública | A jornada do vendedor | igual |
| R$ 312,000 a month | V: Bridge Lease | Portal do cliente — Contas | conta |
| Aluguel desde Jun 2032 até saída | V: Bridge Lease | Portal do cliente — O caso mostrado | igual |
| Paid through November 2035 | V: Bridge Lease | Portal do cliente — O caso mostrado | igual |
| 42 months pagos | V: nota de Bridge Lease | Portal do cliente — Contas | conta |
| Rent paid so far: R$ 13.1 million | V: nota de Bridge Lease | Portal do cliente — Contas | conta |
| Oferta indicativa: Oct 2031, Sameline, On file; sem valor | V: Documents | Portal do cliente — Documentos; A jornada do vendedor | igual |
| Pré-validação: Jan 2032, distribuidora local, On file | C/V: Documents | Portal do cliente — Documentos; Por trás | igual |
| Bridge Lease: May 2032, fábrica e Sameline, On file | V: Documents | Portal do cliente — Documentos; A jornada do vendedor | igual |
| Compromisso de troca: May 2032, assinado pela fábrica, On file | C/V: Documents | Portal do cliente — Documentos; A jornada do vendedor | igual |
| Procuração: May 2032, assinada pela fábrica, On file | V: Documents | Portal do cliente — Documentos; A jornada do vendedor | igual |
| Recibo da reserva: Dec 2034, Sameline, On file | C: Documents | Portal do cliente — Documentos; A jornada do comprador | igual |
| Perfil da carga: Jan 2035, comprador, On file | C: Documents | Portal do cliente — Documentos; A jornada do comprador | igual |
| Resposta escrita de aprovação: Mar 2035, distribuidora, On file | C: Documents | Portal do cliente — Documentos; Produto | igual |
| Recibo de validação: Mar 2035, Sameline, On file | C: Documents | Portal do cliente — Documentos; A jornada do comprador | igual |
| Aviso para 4 Feb 2036: 1 Aug 2035, fábrica, On file | C/V: Documents | Portal do cliente — Documentos | igual |
| Acordo de troca: 4 Feb 2036, fábrica e comprador, To sign | C/V: Documents | Portal do cliente — Documentos | igual |
| Comprador não vê compra/aluguel da fábrica nem margem/custo interno | C: conteúdo integral, inclusive detalhes | Portal do cliente — Perfis | igual |
| Fábrica não vê preço/perfil formal da Carnaúba nem margem/custo interno | V: conteúdo integral; pré-validação genérica é documento permitido | Portal do cliente — Perfis; Documentos | igual |
| Fábrica vê aprovação da Carnaúba sem o perfil | V: Steps | Portal do cliente — Documentos | igual |
| Sem pagar, assinar, upload ou decisão automática | C/V: controles e ausência de formulário/script | Portal do cliente — Limites | igual |
| Documentos são registros expansíveis, sem download | C/V: Documents | Portal do cliente — Documentos | igual |
| Carteira mostra só 01 e 02; 16 sítios/390 MW são estoque da Sameline | C: Your sites; H/M/I: totais públicos | Portal do cliente — O caso mostrado; Portfólio no fim de 2035 | igual |
| © 2035 Sameline | C/V: rodapé; H: imagem | Nome e marca; Portal do cliente — O caso mostrado | igual |

As repetições públicas foram relidas na versão atual, usando `02-inventario.md` como índice, sem alterá-lo. Os demais fatos antigos continuam cobertos por aquele inventário; abaixo estão as distinções necessárias para não transportar valores de Maracanaú 01 ou do estoque para Maracanaú 02.

| Fato repetido/distinção | Página/perfil | Seção do cânone | Estado |
| --- | --- | --- | --- |
| Maracanaú 02: 26 MW, Greater Fortaleza, February 2036, Validated for a buyer, Confirmed | M versus C/V/H | Sítios em Bridge Lease no fim de 2035; Portal do cliente | igual |
| Maracanaú 01 pertence à Carnaúba; Fiação Jacaúna é a antiga titular | S/P/I/T versus histórico de C | Um sítio completo: Maracanaú 01; Pessoas fictícias | igual |
| Maracanaú 01 tinha 32 MW, não 26 MW | S/P/T versus sítio atual de C/V | Um sítio completo: Maracanaú 01 | igual |
| Entrega de 01 em July 2031; energização em January 2033 | S/P/I/T versus C | Um sítio completo: Maracanaú 01 | igual |
| 18 meses do handover de 01 à energização | S e depoimento H versus histórico de C | Um sítio completo: Maracanaú 01; Pessoas fictícias | conta |
| Preço de 01: R$ 96.0 mi, parcelas 9.6 + 38.4 + 48.0; não são os R$ 78.0 mi de 02 | S versus C | Um sítio completo: Maracanaú 01 | conta |
| Compra de 01: R$ 51.2 mi; não são os R$ 41.6 mi de 02 | P versus V | Um sítio completo: Maracanaú 01 | conta |
| Aluguel de 01: R$ 384,000/mês, 32 meses, R$ 12.3 mi; não é o fluxo de 02 | P versus V | Um sítio completo: Maracanaú 01 | conta |
| Recusa e devolução de 01: cluster de treinamento, Sep 2030 / Feb 2031; Carnaúba reservou depois, Apr 2031 | S, ausente da conta atual de C | Um sítio completo: Maracanaú 01 | igual |
| Estoque: 16 sítios, 390 MW; não são sítios de um único comprador | H/M/I versus C | Portfólio no fim de 2035 | igual |
| Marca e cargo de Renata, depoimento do hall construído em dezoito meses | H/S versus C | Pessoas fictícias | igual |
| Pré-validação não substitui resposta individual da distribuidora | M/S versus C/V | Produto; Por trás | igual |
| 9%, 180 dias, 10%/40%/50% e construção de 18–24 meses mantêm o mesmo sentido | H/M/S/P/I versus C/V, conforme ocorrência | A jornada do vendedor; A jornada do comprador | igual |

Rótulos de navegação, títulos de tabela e sinais `+`/`−` não afirmam fatos novos. CSS gerado conferido nos dois tamanhos: `When:`, `Who:`, `Share:`, `R$ million:`, `Amount:`, `Status:`; valores vêm das células inventariadas. Os únicos SVG dos portais são as marcas. O SVG informativo preexistente da Home permanece o do inventário anterior.

## Contas e datas refeitas

| Entradas canônicas | Resultado recalculado | Conferência |
| --- | --- | --- |
| 26 MW × 1.000 | 26.000 kW | unidade correta |
| 26.000 × R$ 3.000 | R$ 78.000.000 | preço de 02 |
| 78 mi × 10% / 40% / 50% | 7,8 / 31,2 / 39,0 mi | soma 78,0 mi e 100% |
| 7,8 + 31,2 | R$ 39,0 mi | pago; outros 39,0 mi ainda devidos |
| 26.000 × R$ 1.600 | R$ 41.600.000 | compra paga à fábrica |
| 41,6 mi × 9% ÷ 12 | R$ 312.000/mês | R$ 3.744.000/ano |
| Jun/2032 a Nov/2035, inclusivos | 42 meses | dezembro não declarado pago |
| 42 × R$ 312.000 | R$ 13.104.000 → R$ 13,1 mi | arredondamento correto |
| 3/12/2035 → 4/2/2036 | 63 dias | ambas segundas-feiras |
| 1/8/2035 → 4/2/2036 | 187 dias | 7 acima dos 180 mínimos |
| 4/2/2036 → 4/5/2036 | 90 dias | desmontagem/revisão dentro do prazo |
| Dec/2034 → Feb/2036; May/2032 → Feb/2036 | 14; 45 meses | reserva e Bridge Lease, respectivamente |
| Jul/2031 → Jan/2033 | 18 meses | histórico de 01 |
| 32.000 × 3.000; parcelas 10%/40%/50% | 96,0; 9,6 + 38,4 + 48,0 mi | comparação com 01 |
| 32.000 × 1.600; × 9% ÷ 12; × 32 | 51,2 mi; 384 mil/mês; 12,288 → 12,3 mi | comparação com 01 |

## Controles — resultado individual

Teste local em Edge/CDP, sem dependência: `tmp/portal-validacao-codex.mjs`. Cada linha abaixo passou por clique desktop, toque mobile e Tab/Enter nos dois tamanhos. Nos `details`, abrir/fechar e Espaço também passaram; o sinal muda para `−`. Foco com contorno mínimo de 2 px, ordem de Tab igual à ordem do HTML. Total: 140 casos, zero falhas; resultados em `tmp/portal-validacao/resultados.json`.

| Perfil/local | Controle | Efeito observado | Mouse | Toque | Teclado 1440/390 |
| --- | --- | --- | --- | --- | --- |
| H | See the buyer’s view | abre C partindo da Home | ok | ok | ok / ok |
| H | See the plant owner’s view | abre V partindo da Home | ok | ok | ok / ok |
| C, topo | marca Sameline | volta a `index.html` | ok | ok | ok / ok |
| C, topo | Back to the site | volta a `index.html` | ok | ok | ok / ok |
| C, trilho | Steps | hash `#h-etapas`, título visível | ok | ok | ok / ok |
| C, trilho | Payments | hash `#h-pagamentos`, título visível | ok | ok | ok / ok |
| C, trilho | Documents | hash `#h-documentos`, título visível | ok | ok | ok / ok |
| C, trilho | Your sites | hash `#h-sitios`, título visível | ok | ok | ok / ok |
| C, ação | What happens on 4 February | abre/fecha responsabilidades e procuração | ok | ok | ok / ok |
| C, documento | Pre-validation | abre/fecha resposta prévia da distribuidora | ok | ok | ok / ok |
| C, documento | Holder-transfer commitment | abre/fecha compromisso da fábrica | ok | ok | ok / ok |
| C, documento | Reservation receipt | abre/fecha recibo e regra de devolução | ok | ok | ok / ok |
| C, documento | Your load profile | abre/fecha perfil enviado pelo comprador | ok | ok | ok / ok |
| C, documento | Utility response | abre/fecha aprovação escrita da distribuidora | ok | ok | ok / ok |
| C, documento | Validation receipt | abre/fecha recibo após aprovação | ok | ok | ok / ok |
| C, documento | Plant’s exit notice | abre/fecha aviso e antecedência | ok | ok | ok / ok |
| C, documento | Holder-transfer agreement | abre/fecha descrição do acordo a assinar | ok | ok | ok / ok |
| C, Your sites | See Maracanaú 02 on the Capacity Map | abre `map.html#h-sitios` | ok | ok | ok / ok |
| C, Your sites | Open the Site File | abre `site.html`, Maracanaú 01 | ok | ok | ok / ok |
| C, rodapé | Back to the site | volta a `index.html` | ok | ok | ok / ok |
| V, topo | marca Sameline | volta a `index.html` | ok | ok | ok / ok |
| V, topo | Back to the site | volta a `index.html` | ok | ok | ok / ok |
| V, trilho | Steps | hash `#h-etapas`, título visível | ok | ok | ok / ok |
| V, trilho | Bridge Lease | hash `#h-bridge`, título visível | ok | ok | ok / ok |
| V, trilho | Documents | hash `#h-documentos`, título visível | ok | ok | ok / ok |
| V, ação | What happens on 4 February | abre/fecha transferência, saída e fim do aluguel | ok | ok | ok / ok |
| V, obrigações | How the Bridge Lease works | abre `sell.html#h-oferta` | ok | ok | ok / ok |
| V, documento | Indicative offer | abre/fecha emissor e prazo da oferta | ok | ok | ok / ok |
| V, documento | Pre-validation | abre/fecha resposta prévia da distribuidora | ok | ok | ok / ok |
| V, documento | Bridge Lease agreement | abre/fecha compra/arrendamento e aluguel | ok | ok | ok / ok |
| V, documento | Holder-transfer commitment | abre/fecha compromisso de assinatura | ok | ok | ok / ok |
| V, documento | Power of attorney | abre/fecha procuração da fábrica | ok | ok | ok / ok |
| V, documento | Your exit notice | abre/fecha aviso e confirmação | ok | ok | ok / ok |
| V, documento | Holder-transfer agreement with Carnaúba Compute | abre/fecha descrição do acordo a assinar | ok | ok | ok / ok |
| V, rodapé | Back to the site | volta a `index.html` | ok | ok | ok / ok |

## Captura, acabamento e proveniência

Comando executado: `node scripts/captura.mjs pranchas/index.html pranchas/map.html pranchas/site.html pranchas/sell.html pranchas/model.html pranchas/story.html pranchas/portal-buyer.html pranchas/portal-owner.html`. Saída: **Sem avisos.** 72 `href` conferidos; nenhum recurso ausente, erro de script, link quebrado, excesso de largura ou truncamento pelo limite.

| Página | Altura desktop / mobile | Telas desktop / mobile | Avisos |
| --- | --- | --- | --- |
| Home | 4.689 / 7.529 px | 6 / 9 | 0 |
| Capacity Map | 4.103 / 7.055 px | 5 / 9 | 0 |
| Site File | 5.393 / 9.466 px | 6 / 12 | 0 |
| For plant owners | 4.630 / 7.518 px | 6 / 9 | 0 |
| Investors | 8.099 / 12.638 px | 9 / 15 | 0 |
| Story | 4.289 / 6.025 px | 5 / 8 | 0 |
| Portal comprador | 2.854 / 4.699 px | 4 / 6 | 0 |
| Portal fábrica | 2.607 / 3.985 px | 3 / 5 | 0 |

Abri todas as 33 imagens da Home e dos portais, além de aberturas/rodapés das cinco outras páginas. Conferi também detalhes expandidos: sem corte, sobreposição ou overflow. Classes `portal-*` e as três exceções correspondem a GUIA › Interfaces do portal; tokens, fonte com família genérica, headings e movimento reduzido preservados. Nenhuma alteração de CSS nesta rodada. As marcas reais presentes nas páginas públicas seguem sendo contexto; nenhuma nova aparece como endosso no portal.

| Fonte/destino atual | SHA-256 conferido nesta rodada | Resultado |
| --- | --- | --- |
| `pranchas/portal-buyer.html` | `2a53b3b09f73ad7f4b47669c3a043fe2aaf92ea79c0b625f0c327c690db9b92b` | igual à proveniência anterior |
| `pranchas/base.css` | `47a81701d36076e61bb7b03385613924c7d4b4b2e494edcab265c4c5b24b01b4` | igual à proveniência anterior |
| `assets/portal/buyer-desktop.png` e captura atual `desktop-01.png` | `7c8709efffee7dff80d5da6f541cb198aab4ff7d2245a68d1a7b42a5461e1ed8` | idênticas byte a byte, 1440×900 |
| `assets/portal/buyer-mobile.png` e captura atual `mobile-01.png` | `9dafe0f7a459062ce90e115516fa0943e1b6be01af066d270592816c5b1c51d9` | idênticas byte a byte, 390×844 |

## Achados e destinos

| Severidade | Onde/evidência | Conferência na fonte | Destino/sugestão |
| --- | --- | --- | --- |
| enfraquece / P2 | H `mobile-07/08.png`: imagem sem Next for you | `07-portal-no-site.md` › Decisão para o proprietário registra aceite da opção A em 02/12 | Rejeitado como correção: escolha deliberada já aceita. Manter imagem e acesso à tarefa pelo link; sem reabrir composição. |
| detalhe / P3 | H `desktop-04/05.png`: barra/trilho da imagem em escala pequena | `index.html` usa dois terços e a captura integral, como D3 aceita; tarefa central legível | Rejeitado como bloqueio: detalhe miúdo não é o conteúdo de prova. Manter abertura da interface pelos dois links. |
| detalhe / P3 | Documentos abrem resumo, não arquivo completo | C/V usam `details`, conforme proposta e Portal do cliente › Documentos | Rejeitado: efeito aprovado executado; criar download seria ampliar escopo. |
| detalhe / P3 | Site File público diz Delivered, portal diz Validated | C liga ao arquivo de 01; o estado atual é de 02 | Rejeitado: sítios distintos, corretamente identificados. |

Nenhum erro confirmado exigiu correção. Zero fatos `diverge` ou `fora`; nenhuma nova decisão pendente. Evidências anteriores intactas.

**Veredito: pronto para aceite.** Cada perfil tem tarefa compreensível, os controles cumprem o escopo aceito e a regressão das oito páginas passa sem aviso. Falta o aceite do proprietário sobre o conjunto; hospedagem segue depois, sem autorização de commit, push ou deploy nesta rodada.
