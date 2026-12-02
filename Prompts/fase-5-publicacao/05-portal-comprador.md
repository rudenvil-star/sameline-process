# Fase 5 — Prancha: o comprador acompanha o sítio

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Antes de editar, confira
`git status`, os trechos de Referências, `base.css` e o aceite de D1–D3 da
proposta do portal. Sem esse aceite, apresente a pendência e não construa.
O aceite pode estar na conversa ou no diário; registre seu escopo no diário
antes de incorporar os fatos, sem pedir de novo o que já foi autorizado.

Esta tarefa incorpora os fatos aprovados ao cânone e constrói uma única
prancha: `pranchas/portal-buyer.html`. Não reescreve o Capacity Map ou o Site
File. O usuário é o comprador, acompanhando a sua transação.

## 2. Tarefa

### Primeiro o cânone

Compare a adição proposta em `04-portal-proposta.md` com o aceite real.
Incorpore somente o que foi aceito em Produto › Portal do cliente, antes de
usar qualquer fato na tela. Registre a data e este prompt no Estado do
cânone. Confira cada nome, data, valor, vínculo e estado. Se o aceite deixou
um campo material em aberto, proponha a solução em vez de preenchê-lo.

Nenhum fato antigo muda por conveniência do layout. Se houver divergência
com o caso existente, exponha-a antes de editar. A subseção nova deve
guardar também os dados aprovados para a futura tela do vendedor.

### O que a prancha precisa provar

Que o comprador identifica o estado do sítio, entende o que depende da
distribuidora e sabe a próxima ação ou por que a operação está concluída.
O trabalho de acompanhamento precisa ser visível na interface.

### Conteúdo

Siga a composição aceita, com estes elementos:

1. Identidade compacta, perfil e contexto temporal; link de volta à Home.
2. Sítio selecionado, capacidade, data e estado, com suas qualificações.
3. Etapas de reserva, validação e entrega: o que ocorreu, o que falta e de
   quem depende. Próxima ação coerente com o cenário aprovado.
4. Evidências e parcelas autorizadas para esse cliente. Não confunda
   documento recebido com carga aprovada, nem valor previsto com pago.
5. Controles locais aprovados e links úteis para Capacity Map e Site File.
   O Site File de Maracanaú 01 aparece como o sítio já entregue da própria
   conta, como aceito em D2; não como ficha do sítio selecionado.

Use a data de referência registrada no cânone; não calcule o estado da
operação a partir da data real do navegador.

A tarefa e a data principais devem aparecer no primeiro viewport desktop,
1440×900. No celular, preserve a ordem de leitura e a legibilidade; uma
barra lateral pode virar navegação compacta, com o mesmo comportamento.

### Sistema visual e controles

Registre em GUIA › Interfaces do portal apenas a variação de moldura aceita
em D2, com o âmbito das duas páginas do portal. Ela pode ter cabeçalho e
rodapé compactos; as regras das páginas públicas continuam valendo nelas.
Use a paleta, a tipografia e a regra da lima existentes. A lima continua
marcando a data, não todo estado positivo ou ação.

Componentes compartilhados pelas duas interfaces vão em `base.css`, com
classes `portal-*`; estilos exclusivos ficam na prancha. Não altere
seletores globais para acomodar o portal. Todo controle tem o resultado da
tabela aprovada: links reais, âncoras válidas ou conteúdo que abre e fecha.
Estados informativos têm aparência de texto, não de botão. JavaScript só
para uma interação aprovada que HTML/CSS não resolva, sem biblioteca.

### Critérios de aceite e validação

1. Perfil, sítio, data de referência, estado e próxima ação são claros.
2. Todo fato visível, inclusive `alt`, SVG e rótulos acessíveis, consta no
   cânone ou é conta refeita; não há dado de outro cliente ou margem interna.
3. Todas as interações funcionam com mouse, toque e teclado, com foco visível.
4. `node scripts/captura.mjs pranchas/portal-buyer.html` sai sem aviso; abra
   todas as imagens desktop/mobile e declare o veredito visual no handoff.
5. Recapture as seis páginas públicas se `base.css` mudar; não introduza
   regressão visual, quebra ou limite de captura nelas.

Entregue a prancha, os fatos aprovados no cânone, os componentes comuns e a
variação de moldura no GUIA. Marque este prompt como `entregue`, atualize a
próxima ação no Roadmap e registre o diário, inclusive as escolhas reversíveis.

## 3. Restrições

- Uma prancha; não construa a do vendedor nem insira capturas na Home ainda.
- Não crie links para `portal-owner.html` antes de o arquivo existir.
- Sem infraestrutura, formulário que envie dados ou ação financeira real.
- Caminhos relativos; texto visível em inglês; sem placeholder ou marca de
  ferramenta no fluxo do cliente. Sem dependência, commit ou publicação.

## 4. Referências

- `../../docs/evidencias/fase-5/04-portal-proposta.md` e o aceite de D1–D3.
- `../../docs/EMPRESA.md` › Público; Produto; Um sítio completo: Maracanaú 01;
  Sítios em Bridge Lease no fim de 2035; Portal do cliente, após a incorporação.
- `../../pranchas/GUIA.md` › Paleta; A regra da lima; Voz; Composição;
  Componentes; Uma prancha nova.
- `../../pranchas/base.css`; `../../docs/ROADMAP.md` › Fase 5 — Publicação.
