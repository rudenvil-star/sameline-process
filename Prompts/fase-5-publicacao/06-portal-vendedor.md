# Fase 5 — Prancha: a fábrica acompanha a transição

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Confira `git status`, os trechos de
Referências e o aceite de D1–D3 da proposta do portal. A tela do comprador e
a moldura compartilhada devem estar entregues, sem erro conhecido que
impeça o reuso. Os fatos desta tela já devem constar no cânone.

## 2. Tarefa

Construa somente `pranchas/portal-owner.html`: a visão do dono da fábrica,
seguindo o caso, o tempo e a composição aceitos na proposta do portal.

### O que a prancha precisa provar

Que o vendedor consegue acompanhar o que assinou, a continuidade da sua
operação e a preparação da saída. A interface deve resolver uma tarefa
diferente da página pública For plant owners e da tela do comprador.

### Conteúdo

1. Moldura compacta compartilhada, perfil, fábrica e data de referência;
   retorno à Home e link de contexto para For plant owners.
2. Contract Check e resultado da pré-validação no estado aprovado para o
   cenário. Não invente oferta ou aprovação ainda não ocorrida.
3. Bridge Lease: o que foi acordado, o estado da operação da fábrica e as
   obrigações pertinentes. Só mostre aluguel, parcelas ou pagamentos quando
   o valor e o estado estiverem definidos para esse sítio.
4. Data de saída e condição da data — planejada ou confirmada —, prazo de
   aviso quando pertinente e preparação da troca de titular.
5. Pendências e registros documentais aprovados, ou o encerramento quando
   for um histórico. O vendedor deve reconhecer o que lhe cabe fazer.

Use os componentes `portal-*` de `base.css`; declare localmente apenas o que
é exclusivo. Não duplique a moldura ou crie outro sistema de cores. A ação
principal e a data devem ficar claras no primeiro viewport desktop. A data
de referência vem do cânone, não do relógio real do navegador.

Reproduza apenas os controles previstos na proposta aceita. Use links,
âncoras e detalhes expansíveis com conteúdo real da prancha; nenhum upload,
envio de aviso, aceite de oferta ou pagamento é executado. Não desenhe como
botão algo que só informa uma condição. Se houver dados pessoais na moldura,
use apenas os personagens e vínculos aprovados.

### Critérios de aceite e validação

1. A tela mostra o trabalho do vendedor e o momento da sua transação.
2. Dados compartilhados com o comprador têm o mesmo valor e estado na mesma
   data; as duas visões mostram somente o que cabe a cada perfil.
3. Não confunde o pagamento do comprador com a receita ou o aluguel da fábrica.
4. Mouse, toque e teclado acionam todos os controles, com foco visível.
5. `node scripts/captura.mjs pranchas/portal-owner.html` sai sem aviso; abra
   todas as imagens desktop/mobile e dê o veredito visual.
6. Recapture a tela do comprador e as páginas públicas se alterar CSS comum;
   não introduza regressão. Não modifique a moldura aprovada sem propor antes.

Entregue a prancha. Marque este prompt como `entregue` na fila, atualize a
próxima ação no Roadmap e registre a entrada no diário.

## 3. Restrições

- Não edite o cânone: dado que faltar volta como proposta ao proprietário.
- Não altere páginas públicas, gere capturas para os assets ou execute a
  integração nesta tarefa. O retorno já pode usar os arquivos que existem.
- Sem autenticação, backend, dependência ou biblioteca; JavaScript só no
  limite de interação já aprovado. Texto visível em inglês.
- Sem commit ou publicação.

## 4. Referências

- `../../docs/evidencias/fase-5/04-portal-proposta.md` e o aceite de D1–D3.
- `../../docs/EMPRESA.md` › Público; Produto, incluindo Portal do cliente;
  Um sítio completo: Maracanaú 01; Sítios em Bridge Lease no fim de 2035.
- `../../pranchas/GUIA.md` › Voz; Interfaces do portal; Uma prancha nova.
- `../../pranchas/base.css`, `../../pranchas/portal-buyer.html` e
  `../../pranchas/sell.html`: moldura, componentes e contexto do vendedor.
- `../../docs/ROADMAP.md` › Fase 5 — Publicação.
