# Fase 6 — A banca pede a uma IA que leia o site

## 1. Âncora

Este prompt tem duas partes, para leitores diferentes:

- **A IA de fora** (ChatGPT, Gemini, Claude e outras) recebe só o texto de
  O pedido, palavra por palavra. Não recebe o repositório, o cânone nem
  qualquer dica sobre o site.
- **O agente principal**, que registra as respostas, lê `../../AGENTS.md`
  primeiro e segue-o. Depois, só `../../docs/EMPRESA.md` › Em uma frase e
  › Por que só em 2035, que são o gabarito, e as páginas do site que as
  respostas citarem.

O site está no ar em `https://sameline.pages.dev/`, aceito e conferido em
02/12/2026. As nove páginas responderam 200 em 03/12/2026. O site não tem
`robots.txt`, e uma página pedida com o identificador dos leitores do
ChatGPT, do Claude, do Google e do Perplexity também respondeu 200.

## 2. Tarefa

Simular um avaliador da Norte Venture que, com cem cases para ler, cola o
link numa IA e pede um resumo e uma nota. O teste responde a três perguntas:

1. **A IA consegue ler o site?** Ela abre as páginas, segue o menu e acha o
   texto, ou fica só na Home?
2. **O site comunica?** O resumo dela bate com o gabarito? O que ela entende
   errado é um erro dela ou algo que o site não diz.
3. **O que um leitor apressado acha fraco?** Os achados de quem não viu o
   cânone, o diário nem os pareceres anteriores.

Não é a avaliação de verdade. A IA lê o texto, não vê o desenho, o mapa nem
o celular, e não assiste ao vídeo. O terceiro critério, o uso de IA, quase
não aparece no site.

### Como rodar: o proprietário

1. Escolha duas ou três IAs com acesso à web. Abra cada uma numa conversa
   nova, temporária ou anônima, sem memória, projeto ou instrução
   personalizada que conheça o case. Se você disser à IA que o case é seu,
   ela tende a elogiar; o pedido fala como avaliador de propósito.
2. Cole O pedido sem mudar nada.
3. Se a IA disser, no item 1, que leu só a Home ou poucas páginas, cole
   Se a IA ler só a Home. Anote que foi preciso: isso também é um achado.
4. Se ela não abrir o link, anote e pare nessa IA. Não cole o texto do site
   no lugar: o teste é o link.
5. Copie a resposta inteira, sem editar, com o nome da ferramenta e do
   modelo, se a tela mostrar, e traga para o agente principal.

São cerca de 20 minutos. Rode antes do `01-roteiro.md`: o resultado pode
virar um momento do vídeo.

### O pedido

```text
Sou avaliador da Norte Venture, uma gestora de venture capital, e estou
lendo os cases da segunda fase do programa Compass. O enunciado pediu:
"Invent a company for 2035. Show us how it would work." O formato era
livre. O pedido era mostrar a empresa como se ela já existisse: para quem
ela é, como resolve o problema e o que a torna possível em 2035.

Este case é um site:
https://sameline.pages.dev/

Avaliamos três critérios:
1. The originality of the idea
2. How much thought and care went into the work
3. How you used AI to develop the case

Quem enviou o case também manda um vídeo de até 3 minutos sobre o processo
e a lista das ferramentas de IA que usou. Ainda não vi os dois; aqui,
avalie só o site.

Abra o site e navegue pelas páginas do menu e pelos links internos. Se não
conseguir abrir o site ou alguma página, diga isso e não responda sobre o
que não leu: prefiro "não li" a um palpite.

Responda em português:

1. Páginas lidas: o endereço de cada página que você de fato abriu.
2. A empresa em uma frase, como você contaria a um sócio.
3. Um resumo de até 150 palavras: o problema, para quem é, como funciona,
   quem paga e quanto, e por que só em 2035.
4. Uma nota de 1 a 5 para cada critério, com a justificativa. No terceiro,
   diga o que o site sozinho permite julgar e o que fica para o vídeo.
5. O que é original de verdade, e o que é só "X com IA" ou clichê.
6. O que convence: os detalhes que um trabalho apressado não teria.
7. O que enfraquece: números que não fecham ou se contradizem entre
   páginas, afirmações sem base, trechos que soam a pitch ou a mockup em vez
   de empresa em operação. Para cada um, a página e o trecho.
8. O que ficou confuso: o que você precisou ler duas vezes ou não entendeu.
9. Três perguntas que você faria a quem enviou o case, numa entrevista.
10. O veredito: você levaria este case para a próxima etapa? Termine com
    duas frases: o que faria você lembrar dele entre cem, e o que faria
    você descartá-lo.

Seja cético e direto. Não suavize.
```

### Se a IA ler só a Home

```text
Você leu só parte do site. Abra também estas páginas e refaça os itens 1 a
10 com elas:
https://sameline.pages.dev/map
https://sameline.pages.dev/site
https://sameline.pages.dev/sell
https://sameline.pages.dev/model
https://sameline.pages.dev/story
https://sameline.pages.dev/letter
https://sameline.pages.dev/portal-buyer
https://sameline.pages.dev/portal-owner
```

### Depois: o agente principal

1. Grave cada resposta bruta, sem edição, em
   `docs/evidencias/fase-6/00-banca-ia.md`: uma seção por IA, com a
   ferramenta, o modelo, a data e se foi preciso o segundo texto.
2. Na mesma evidência, uma comparação curta:
   - **Leitura:** quantas páginas cada IA abriu, e se alguma inventou o que
     não leu.
   - **O resumo contra o gabarito:** os itens 2 e 3 contra
     `EMPRESA.md` › Em uma frase e › Por que só em 2035.
   - **Cada achado dos itens 5 a 8, em uma de três classes:** a IA leu
     errado ou inventou, conferido no texto da página; o site não diz ou diz
     mal; ou uma crítica de fundo, que é decisão do proprietário.
   - **O que as IAs disseram em comum e onde divergiram.**
3. Apresente ao proprietário as correções possíveis e as decisões, com uma
   recomendação. Nada muda no site neste prompt: uma correção aceita vira um
   prompt próprio, a partir do `TEMPLATE-FIX.md`.
4. Registre a entrada no diário. Cada IA de fora usada entra em
   `PROCESSO.md` › Ferramentas de IA usadas, porque a lista do formulário
   sai de lá.

### Critérios de aceite

1. Cada IA recebeu o mesmo pedido, palavra por palavra, sem o repositório.
2. As respostas estão gravadas sem edição, com ferramenta, modelo e data.
3. Todo achado tem classe, e todo "a IA leu errado" foi conferido no texto
   da página.
4. As IAs usadas estão em `PROCESSO.md` › Ferramentas de IA usadas.

## 3. Restrições

- Não mude o site, o cânone nem o GUIA neste prompt.
- Não diga à IA de fora que o case é do proprietário, e não mande o cânone,
  o diário nem os pareceres anteriores.
- Até 20 minutos do proprietário e 30 minutos de IA para o registro.
- Não faça commit nem push sem autorização: push em `main` publica.

## 4. Referências

- `../../docs/CASE.md` › Enunciado: os critérios, citados no pedido como
  estão.
- `../fase-4-pranchas/06-banca.md`: a banca anterior, que leu o código e o
  cânone. Esta lê só o link, como um avaliador apressado.
