# Fase 5 — Prancha: o portal aparece na Home

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Confira `git status`, os trechos
de Referências e o aceite de D3 da proposta do portal. As duas interfaces
devem estar entregues e capturadas sem aviso, com os fatos no cânone.

Esta tarefa complementa uma única página pública, `pranchas/index.html`,
com o bloco aceito. As imagens são capturas das interfaces construídas.

## 2. Tarefa

### O que a prancha precisa provar

Que o cliente tem um lugar concreto para acompanhar o sítio e a transição.
A captura mostra uma tarefa e um estado compreensíveis; os links permitem
abrir as duas interfaces e explorar seu conteúdo.

### Capturas que viram imagens do site

1. Recapture as duas interfaces, uma por vez, com
   `node scripts/captura.mjs pranchas/portal-buyer.html` e
   `node scripts/captura.mjs pranchas/portal-owner.html`. Olhe as imagens.
2. Selecione a vista principal do comprador nos dois tamanhos. A origem é
   `tmp/capturas/pranchas__portal-buyer/desktop-01.png` e `mobile-01.png`.
   Ela precisa mostrar sítio, data, estado e tarefa sem corte que impeça a
   compreensão. Se o enquadramento não servir, resolva antes de publicar a
   imagem; não invente uma versão da interface só para a ilustração.
3. Copie as imagens finais para
   `pranchas/assets/portal/buyer-desktop.png` e `buyer-mobile.png`, criando
   essa pasta nesta tarefa. Não use imagem gerada por IA para os dados ou
   textos da interface. A captura da prancha é a fonte da imagem.
4. Registre em `../../docs/evidencias/fase-5/07-portal-no-site.md` a IA, a
   data, os arquivos-fonte HTML/CSS, seus hashes, os arquivos de captura e de
   destino e o enquadramento. Os PNGs copiados devem ser idênticos à origem.

### Inserção

Implemente só o bloco e os textos aprovados em D3: depois de "Two sides.
One date." e antes do depoimento, salvo posição diferente no aceite.

- Use `figure` e `picture` para mostrar a captura adequada à largura; a
  versão mobile precisa continuar legível. Dê dimensões e texto alternativo
  informativo, sem repetir todo o conteúdo da tela.
- Contextualize perfil, caso e tempo, sobretudo se for um histórico. A
  legenda não apresenta estado antigo como carteira atual de 2035.
- Inclua os dois links aprovados, para `portal-buyer.html` e
  `portal-owner.html`. Eles mostram as interfaces; não dizem "Sign in" ou
  prometem abrir uma conta. Confirme o retorno de ambas para `index.html`.
  Esses são os dois acréscimos autorizados ao inventário de links do prompt
  da navegação; não retire os links que já foram aceitos.
- Preserve a abertura, a faixa de 2035, as jornadas e o depoimento. Use a
  identidade e os componentes existentes; não acrescente item ao cabeçalho
  das seis páginas nem bloco no Investors.

Preserve também alterações aceitas depois da proposta, como um eventual
bloco de valores. Se elas tornarem a posição aprovada inviável, exponha o
conflito e proponha o ajuste antes de mudar a composição.

### Critérios de aceite e validação

1. Da Home, os dois perfis encontram sua interface e conseguem voltar.
2. A captura coincide com os dados e o estado da interface de origem.
3. Imagem, legenda e links são legíveis e compreensíveis em 390×844.
4. Todo texto visível está aprovado e no cânone quando for fato da ficção.
5. `node scripts/captura.mjs pranchas/index.html` sai sem aviso nos dois
   tamanhos. Olhe todas as telas e compare a composição antes/depois.

No handoff, informe a altura da Home antes e depois, o veredito visual e os
caminhos das imagens. Se tocar CSS comum, recapture as oito páginas.
Atualize a fila deste prompt para `entregue`, o Roadmap e o diário.

## 3. Restrições

- Uma página pública; não reprojete a Home ou as interfaces. Necessidade de
  mudar composição, texto aprovado ou estado volta ao proprietário.
- Sem ferramenta de imagem para redesenhar a UI, estoque externo de imagens,
  dependência, backend, commit ou publicação.
- Caminhos relativos, texto visível em inglês, sem placeholder.
- Toda alteração posterior de uma interface exige atualizar sua captura
  publicada e a proveniência; isso será conferido na revisão do portal.

## 4. Referências

- `../../docs/evidencias/fase-5/04-portal-proposta.md` e o aceite de D3.
- `../../docs/EMPRESA.md` › Produto, incluindo Portal do cliente.
- `../../pranchas/GUIA.md` › Voz; Composição; Interfaces do portal.
- `../../pranchas/index.html`, `../../pranchas/portal-buyer.html`,
  `../../pranchas/portal-owner.html` e `../../pranchas/base.css`.
- `../../scripts/captura.mjs`; `../../docs/ROADMAP.md` › Fase 5 — Publicação.
