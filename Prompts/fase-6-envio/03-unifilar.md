# Fase 6 — Prancha: o diagrama unifilar de Maracanaú 01

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o.

Antes de editar, confira `git status`, as seções do cânone citadas em
Referências, `../../pranchas/GUIA.md` e `../../pranchas/base.css`. Se a
prancha precisar de um fato que o cânone não tem, pare e proponha a adição;
não invente na prancha.

O site está no ar em `https://sameline.pages.dev/`. Este é o terceiro
incremento do prazo estendido, e o primeiro a cair se o tempo apertar: o site
congela no sábado, 5/12, às 18h, antes da gravação.

## 2. Tarefa

Acrescente a `pranchas/site.html`, o Site File, o **diagrama unifilar de
Maracanaú 01 como o sítio é entregue no handover**, como a folha que o
comprador recebe junto com o contrato. Não é página nova.

A ideia é do proprietário, em 03/12/2026. Ela retoma o "SHEET 01 ·
ONE-LINE" da direção A na rodada 1 da identidade, que a IA recomendou para o
Site File em 30/11 e que nunca foi feito.

### O que a prancha precisa provar

Que a Sameline vende capacidade de rede **conferível**: um engenheiro que olhe
a folha reconhece uma subestação de consumidor em 69 kV, vê onde termina a
rede da distribuidora, o que a Sameline entrega e o que fica com o comprador,
e confere os números com a ficha da mesma página. Serve ao critério
"pensamento e cuidado", na área do proprietário, que é infraestrutura.

### O risco que a folha não pode esconder

O cânone dá 32 MW de demanda, dois transformadores de 20 MVA, 40 MVA no
total, e 15% de folga com fator de potência 0,92. **Com um transformador fora,
sobram 20 MVA, cerca de 18,4 MW, abaixo dos 32 MW: não há N-1.** Para a
fábrica têxtil bastava; para um data center, um engenheiro na banca vê na
hora. A saída aceita pelo proprietário é a opção 1: desenhar o sítio como é
entregue, com o **limite de fornecimento** marcado. A redundância (UPS,
geradores, um terceiro transformador, se ele quiser) e o data hall são do
comprador, o que fecha com o cânone: o data center da Carnaúba liga 18 meses
depois do handover. Nenhum número do cânone muda.

### Etapa 1 — A proposta

Em `docs/evidencias/fase-6/03-unifilar.md`:

1. **Os fatos novos**, de quatro a oito, cada um marcado `[ficção]` ou
   `[premissa]`, com a conta quando houver número. Ponto de partida, sem se
   limitar a ele:
   - o ponto de conexão: onde o ramal deriva da linha de 69 kV da
     distribuidora, e de quem é o ramal;
   - a medição para faturamento, em 69 kV, na entrada;
   - a entrada: para-raios, seccionadora e disjuntor geral de 69 kV;
   - o arranjo: barra de 69 kV, dois vãos de transformador, T1 e T2 de
     20 MVA, 69/13,8 kV, e a barra de 13,8 kV, com ou sem seccionamento e
     disjuntor de interligação;
   - as saídas de 13,8 kV entregues ao comprador, depois do desmonte das
     naves;
   - o limite de fornecimento: até onde vai a Sameline e onde começa o
     comprador;
   - a capacidade firme com um transformador fora: 20 MVA × 0,92 = 18,4 MW;
   - o que a revisão da subestação, de agosto a outubro de 2031, fez, sem
     mudar os R$ 9,0 mi do cânone;
   - a data da folha, se ela entrar na lista "Documents on file".
2. **O esboço**: a ordem do desenho, de cima para baixo, os símbolos, IEC
   como no Brasil, e os marcadores numerados com a chave. Pode ser um SVG de
   rascunho em `tmp/`, para o proprietário ver.
3. **As contas** refeitas por script: 32 ÷ 0,92 = 34,8 MVA; 40 ÷ 34,8 = 1,15;
   20 × 0,92 = 18,4 MW; e as que os fatos novos trouxerem.
4. **As decisões do proprietário**, com a recomendação:

| Decisão                     | Opções                                                                    | Recomendação da IA que escreveu este prompt                                                                                     |
| --------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| D1 — a capacidade firme      | dizer na folha "firm with one transformer out: 20 MVA"; não dizer          | dizer, em uma linha da chave: é o que um engenheiro procura, e a folha ganha por não esconder                                    |
| D2 — o lugar                | seção nova logo depois de "Same line. New holder."; painel dentro de "Read the file." | seção nova depois da planta: a planta é o sítio visto de cima, e o unifilar, o mesmo sítio em eletricidade                     |
| D3 — a lista de documentos  | a folha entra em "Documents on file", com data; não entra                  | entra: a folha é um documento do arquivo do sítio, e a lista já é o lugar dele                                                  |

5. **A revisão de engenharia do proprietário**, de 20 a 30 minutos: ele
   confere se um eletricista acharia a folha plausível. O que ele corrigir vale
   sobre a proposta da IA.

**Pare aqui.** Apresente os fatos, o esboço, as contas e as decisões, e
espere o aceite. Nada entra no cânone nem na prancha antes disso.

### Etapa 2 — Cânone e prancha

1. Os fatos aceitos entram em `docs/EMPRESA.md` › Um sítio completo:
   Maracanaú 01, na lista Ficha, **antes** de qualquer HTML, com as contas.
2. A seção no `site.html`:
   - um painel escuro, como a planta, com a etiqueta da folha e um `h2` na
     voz do GUIA;
   - o SVG vertical, de cima para baixo, da linha da distribuidora às saídas
     de 13,8 kV, que cabe em 390 px sem `.recorte`; texto do SVG com pelo
     menos 12 px no celular;
   - marcadores numerados e a chave em HTML, como na planta;
   - o limite de fornecimento desenhado e escrito dos dois lados: "Sameline
     hands over" e "Buyer builds";
   - `title` e `desc` que descrevem a folha para quem não a vê;
   - número e unidade juntos, com `&nbsp;`, como em `09-celular.md`;
   - sem movimento: o pulso fica só na planta.
3. A cor segue `GUIA.md` › A regra da lima: lima só no que muda de titular,
   como o ramal na planta; nenhuma lima de destaque. Exceção, se houver, vai
   declarada no `<style>` da página.
4. Estilos no `<style>` do `site.html`. **Não mexa no `base.css`**: mudar o
   `base.css` obriga a refazer a tabela de hashes do portal, regra de
   `../fase-5-publicacao/07-portal-no-site.md`. Se for inevitável, declare e
   refaça a tabela.
5. Se a D3 for "entra", a linha nova em "Documents on file".

### Pré-condições

- O `02-repositorio.md` não depende deste prompt, nem este dele. O push deste
  vai junto com o push forçado do `02` ou depois dele, nunca antes.
- O Site File, hoje: 5.393 px e 6 telas no desktop; 9.466 px e 12 telas no
  celular, sem aviso na captura de 03/12/2026. O limite da captura é 15 telas,
  12.660 px no celular.

### Critérios de aceite

1. A seção mostra a conexão de Maracanaú 01 de ponta a ponta, da linha da
   distribuidora às saídas de 13,8 kV, com o limite de fornecimento marcado e
   escrito.
2. Todo fato visível está no cânone, entrou antes do HTML, e as contas
   fecham, refeitas por script; nenhum número existente do cânone mudou.
3. A captura não tem aviso em 1440×900 nem em 390×844, e o celular fica em
   15 telas ou menos.
4. As telas do Site File antes da seção nova ficam idênticas às de antes, por
   hash; as outras oito páginas não mudam.
5. O proprietário revisou a engenharia, e o que ele corrigiu está na folha.
6. O SVG tem `title` e `desc`, e nenhum texto do SVG fica abaixo de 12 px no
   celular.

### Validação

- `node scripts/captura.mjs pranchas/site.html`; olhe todas as telas e
  registre o veredito no handoff.
- Um subagente de leitura confere a seção contra o cânone, sem ter escrito a
  seção.
- A lista de `AGENTS.md` › Revisão de prancha.
- Entrada em `docs/PROCESSO.md`; fila e Roadmap atualizados.

## 3. Restrições

- Até 3h de IA e 30 min do proprietário. Se não fechar até o sábado, 5/12,
  às 18h, o incremento cai, e o site fica como está.
- Fora do escopo: as outras páginas, o roteiro do vídeo e o `base.css`.
- Altere o cânone só na Etapa 2 e só na seção Um sítio completo: Maracanaú
  01, com os fatos aceitos.
- Sem dependência e sem JavaScript.
- Texto visível em inglês.
- Não faça commit nem push sem autorização: push em `main` publica.

## 4. Referências

- `../../docs/EMPRESA.md` › Um sítio completo: Maracanaú 01, e a Ficha dela;
  › Produto › Por trás, o que a validação entrega.
- `../../pranchas/GUIA.md` › Paleta, › A regra da lima, › Voz, ›
  Componentes e › A planta de situação.
- `../../pranchas/site.html`, as seções "Read the file." e "Same line. New
  holder.".
- `../../docs/evidencias/fase-3/rodada-1/a/index.html`, o SVG "SHEET 01 ·
  ONE-LINE": a semente, para a notação e a etiqueta da folha, não para as
  cores, que eram da direção A.
- `../../docs/evidencias/fase-3/rodada-1/README.md`, a recomendação do
  unifilar para o Site File.
- `../fase-5-publicacao/09-celular.md`: número junto da unidade e texto
  cortado no celular.
