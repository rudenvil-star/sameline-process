# Fase 5 — Revisão: as interfaces e a demonstração no site

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Confira `git status` e os trechos
de Referências. O escopo aceito em D1–D3 deve estar incorporado ao cânone,
com as duas interfaces e o bloco da Home entregues.

Rode em sessão nova, de preferência na IA que não construiu as pranchas.
Uma IA faz a revisão e confere os achados antes de corrigir erros objetivos;
não delegue. Esta rodada valida a extensão de produto, sem reabrir a tese
normativa ou as decisões já aceitas na revisão cruzada.

## 2. Tarefa

No modo **criticar**, valide se o portal acrescenta uma tarefa real para cada
cliente e se a banca consegue percebê-la começando apenas pela Home.

### Leitura pelo site

Primeiro leia a Home e as duas interfaces e abra suas capturas, sem ler a
proposta ou o diário. Registre antes de conferir o cânone:

- Para cada perfil: quem está usando, qual sítio acompanha, em que data,
  qual estado vê e o que faria em seguida.
- O que essas telas demonstram além de Capacity Map, Site File e For plant
  owners; se parecem produto em uso e o que ficou só decorativo.
- Se a captura na Home explica a tarefa, se seus textos são legíveis e se
  os dois caminhos de entrada e retorno são claros.

Depois leia o aceite, a proposta e o cânone. Não ajuste silenciosamente essa
primeira impressão com informação que o visitante não tem.

### Dados e coerência

Monte o inventário de todos os fatos novos ou alterados no portal e no
bloco da Home, incluindo SVG, `alt`, `aria-label`, `<title>` e texto gerado
por CSS. Uma linha por fato: valor visível; página/perfil; seção do cânone;
estado `igual`, `conta`, `diverge` ou `fora`. Inclua:

- vínculo cliente–sítio, capacidade, data de referência e data de entrega;
- condição planejada/confirmada, carga pré-validada/validada e prova de quem
  aprovou; histórico concluído versus operação em curso;
- parcelas e totais, previsto/pago/devolvido, aluguel e aviso de saída;
- documentos, pendências, responsáveis e permissões visíveis por perfil;
- cada dado repetido no Map, Site File, For plant owners e demais páginas
  públicas. Estoque da Sameline não vira carteira de um cliente.

Refaça contas e diferenças de datas; derivação deve vir de entradas do
cânone. Confira a proveniência das imagens publicadas contra o HTML/CSS e
as capturas atuais: imagem antiga também é fato divergente.

### Interação, acabamento e regressão

- Parta de `index.html`, percorra os dois caminhos e volte. Acione todos os
  controles das interfaces com mouse/toque e teclado; confira âncoras,
  detalhes, foco e leitura em ordem. Registre o resultado de cada controle.
- Controle que parece botão precisa produzir o efeito aprovado. Não pode
  haver `href="#"`, documento inexistente, envio real de dados ou aprovação
  automática de carga. Estado informativo pode ser texto normal.
- Capture as oito páginas com `node scripts/captura.mjs`, passando os seis
  HTML públicos e `pranchas/portal-buyer.html` e `portal-owner.html`.
  Confirme recurso carregado, script, links, largura e limite de 15 telas.
- Abra todas as imagens desktop/mobile da Home e das duas interfaces; nas
  demais, revise a moldura e qualquer área atingida por CSS comum. Procure
  corte, sobreposição, imagem ilegível, placeholder e quebra de navegação.
- Confira as classes compartilhadas e a exceção da moldura em GUIA ›
  Interfaces do portal. Não aceite identidade paralela ou mudança global
  sem justificativa.

### Achados e destino

Cada achado traz `bloqueia`, `enfraquece` ou `detalhe`, arquivo/trecho ou
captura, evidência e sugestão. Confira cada um na fonte antes de agir:

- **Erro confirmado:** valor divergente, conta errada, link sem destino,
  controle que não executa o efeito aprovado, corte ou quebra. Corrija só
  dentro do escopo aceito, seguindo o cânone, e recapture o que mudou.
- **Decisão:** fato fora do cânone, mudança de estado, recurso, voz ou
  composição. Leve alternativas e recomendação ao proprietário; não adicione.
- **Rejeitado:** falso positivo ou fora do escopo, com a razão.

Se uma correção atingir a interface capturada, regenere os assets da Home e
atualize a proveniência no relatório desta rodada; recapture também a Home.
Uma imagem desatualizada não pode sobreviver ao ajuste da sua origem.

### Entrega e critérios de aceite

Salve `../../docs/evidencias/fase-5/08-portal-validacao.md`, com a IA, a data,
o commit lido, a leitura inicial, o inventário, as contas, os controles, os
achados e seus destinos. Até 800 palavras fora das tabelas. Termine com um
veredito: pronto para aceite, pronto após bloqueios, ou insuficiente, e por quê.

A rodada só está pronta para aceite quando nenhum fato está `diverge` ou
`fora`, não há bloqueio pendente, as oito páginas saem sem aviso e cada perfil
tem uma tarefa compreensível. Se algo depender do proprietário, declare a
pendência em vez de dar o conjunto por aprovado.

Marque este prompt como `entregue`, registre o diário e atualize o Roadmap
para o aceite do conjunto. O aceite não autoriza commit, push ou deploy.

## 3. Restrições

- Não amplie as interfaces, reescreva páginas públicas ou reavalie os
  fundadores. Não altere cânone ou identidade para fazer uma tela passar.
- Sem pesquisa externa, dependência, subagentes, backend, commit ou publicação.
- Não edite parecer bruto ou evidência de rodada anterior. Correção e nova
  proveniência ficam no relatório desta rodada e no diário.

## 4. Referências

- `../../docs/evidencias/fase-5/04-portal-proposta.md` e o aceite de D1–D3.
- `../../docs/EMPRESA.md` › Público; Produto, incluindo Portal do cliente;
  Um sítio completo: Maracanaú 01; Sítios em Bridge Lease no fim de 2035.
- `../../docs/evidencias/fase-5/07-portal-no-site.md`: proveniência.
- `../../docs/evidencias/fase-5/02-inventario.md`: fatos já conferidos.
- `../../pranchas/GUIA.md` › Interfaces do portal; as oito pranchas,
  `../../pranchas/base.css` e `../../scripts/captura.mjs`.
- `../../docs/ROADMAP.md` › Fase 5 — Publicação.
