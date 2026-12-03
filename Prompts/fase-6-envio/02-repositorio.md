# Fase 6 — O repositório aberto como prova do processo

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o. Depois, só:

- `../../docs/CASE.md` › Formulário de envio e › Nossa leitura;
- `../../docs/ROADMAP.md` › Fase 6 e › Decisões;
- `../../docs/PROCESSO.md` › Ferramentas de IA usadas e › Como registrar;
- `../../docs/evidencias/fase-6/01-roteiro.md` › As decisões do proprietário
  e o B6 de › A versão final, para ler em voz alta.

O site está no ar em `https://sameline.pages.dev/`, publicado do `main` do
repositório privado `rudenvil-star/sameline`, que serve só `pranchas/`. Em
03/12/2026, com o prazo estendido para domingo, 6/12, 16h, o proprietário
decidiu abrir o repositório como prova do terceiro critério, depois desta
varredura.

## 2. Tarefa

O site é a empresa em 2035 e, por desenho, não mostra o processo. As duas
bancas da Fase 4 deram nota ao site sem poder julgar o uso de IA. O diário,
os prompts, as respostas brutas e as bancas estão no repositório, que é
privado. Este prompt o prepara para ser aberto: primeiro uma varredura do que
não pode ficar público, depois um `README.md` que guie a banca pelo processo
em cinco minutos.

O trabalho tem uma parada, para as decisões do proprietário.

### Etapa 1 — A varredura

Por script, sem dependência, em tudo que o Git publicaria: o estado atual
(`git ls-files`) e **cada commit do histórico** (`git rev-list --all`). Um
arquivo apagado do `main` continua no histórico.

Procure, sem se limitar a isto:

- e-mail, nome de usuário do sistema, caminho pessoal (`C:\Users\...`),
  subdomínio ou identificador de conta;
- segredo: chave de API, token, senha, cabeçalho de autorização, arquivo
  `.env` ou de credencial;
- dado pessoal de terceiros: telefone, documento, endereço;
- conteúdo de terceiros com direito autoral guardado inteiro: PDF, relatório,
  capítulo, imagem de banco;
- arquivo de outro projeto do proprietário;
- configuração local de ferramenta que não serve a quem lê.

Cada achado traz o arquivo, a linha ou o commit, a classe (dado pessoal,
segredo, terceiro, outro projeto, inofensivo) e a saída proposta. **Nunca
escreva o valor de um dado pessoal ou segredo**, nem nesta evidência nem no
diário: descreva-o ("o subdomínio da conta, derivado do e-mail").

Já se sabe de um: `docs/PROCESSO.md`, na entrada Hospedagem, traz o
subdomínio da conta do Cloudflare, derivado do e-mail do proprietário, e ele
está no histórico.

### Etapa 2 — A proposta

Em `docs/evidencias/fase-6/02-repositorio.md`:

- **A varredura**: o método, o que foi procurado, e os achados em tabela.
- **O histórico**, se houver achado nele, com as opções e uma recomendação:
  - (a) aceitar e abrir como está;
  - (b) reescrever o histórico só onde o achado aparece, com o próprio Git
    (`git filter-branch`), e enviar com push forçado. Os hashes mudam a
    partir do primeiro commit tocado, e o diário cita hashes: liste os que
    mudariam e onde são citados;
  - (c) abrir um repositório novo, só com o estado atual. O histórico de
    commits, que também é prova, fica de fora, e o Pages continua ligado ao
    repositório privado.
- **O `README.md`**, em rascunho, com no máximo 400 palavras, contadas por
  script. É a porta da banca, não um pitch:
  - o que é o repositório: o processo por trás de `sameline.pages.dev`, e que a
    empresa é fictícia;
  - como ler em cinco minutos, em ordem: o diário, com o que não funcionou;
    os prompts, um por tarefa; a divergência entre IAs; as bancas e suas
    sínteses; o cânone, com as contas; as respostas brutas em
    `docs/evidencias/`;
  - as ferramentas de IA, exatamente como em `PROCESSO.md` › Ferramentas de IA
    usadas;
  - que o site publica só `pranchas/`, sem build;
  - que os documentos internos estão em português.
  Todo link é relativo e aponta para um arquivo ou seção que existe; todo
  fato da ficção que aparecer está no cânone.
- **O que muda no roteiro:** a linha do repositório no B6, já contada na
  evidência do `01`, e o link na descrição do vídeo.
- **As decisões do proprietário**, com a recomendação:

| Decisão               | Opções                                       | Recomendação da IA que escreveu este prompt                                                                 |
| --------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| D1 — o histórico      | (a), (b) ou (c) da Etapa 2                   | decida depois da varredura, pelo número e pela gravidade dos achados                                        |
| D2 — a língua do README | português; inglês; português com uma linha em inglês no topo | português com uma linha em inglês: o vídeo e tudo para onde o README aponta estão em português, e o formulário chega em inglês |
| D3 — a ficha do GitHub | descrição e site do repositório preenchidos; em branco | preenchidos, com o endereço do site: quem chega pelo GitHub acha o site em um clique                        |

**Pare aqui.** Apresente a varredura, o rascunho e as decisões ao
proprietário e espere o aceite. Nada é escrito no `README.md`, reescrito no
histórico ou enviado antes disso.

### Etapa 3 — Depois do aceite

1. As correções aceitas da varredura e, se a D1 for (b), a reescrita, com o
   push forçado autorizado pelo proprietário de forma explícita.
2. O `README.md` na raiz, na versão aceita.
3. Uma nova varredura, no estado e no histórico que serão publicados: zero
   achados de dado pessoal e segredo.
4. Commit e push autorizados. Depois do push, a conferência do site no ar:
   as nove páginas respondem 200, e os bytes de `pranchas/` são iguais aos do
   commit.
5. A visibilidade é mudada pelo proprietário. Depois, a conferência numa aba
   anônima: o README abre, os links funcionam e nenhum arquivo pede login.
6. Se a D3 for "preenchidos", a descrição e o site do repositório, com a
   autorização do proprietário.

### Critérios de aceite

1. A varredura cobre o estado atual e cada commit, por script, e nenhum dado
   pessoal ou segredo fica no que será publicado, salvo o que o proprietário
   aceitar na D1, com o risco escrito.
2. Nenhum valor de dado pessoal ou segredo aparece em evidência, diário ou
   resposta.
3. O README tem no máximo 400 palavras, contadas por script; todo link
   relativo funciona, conferido por script; nenhum fato da ficção fora do
   cânone; nenhum placeholder.
4. A lista de ferramentas do README bate com `PROCESSO.md` › Ferramentas de IA
   usadas.
5. O site no ar continua idêntico depois do push.

### Validação

- A varredura e a contagem do README, por script, na evidência.
- A conferência do site no ar depois do push e a do repositório numa aba
  anônima depois da mudança de visibilidade.
- Entrada em `docs/PROCESSO.md`; fila e Roadmap atualizados.

## 3. Restrições

- Até 2h de IA.
- Não mude o site, o cânone nem o GUIA.
- Nenhuma dependência nova: `git filter-repo` e afins não entram; o Git já
  tem o que é preciso.
- Não faça commit, push, push forçado nem mudança de visibilidade sem
  autorização explícita do proprietário. Push em `main` publica o site; o
  push forçado também.
- A visibilidade do repositório é mudada pelo proprietário.

## 4. Referências

- `../../docs/evidencias/fase-6/01-roteiro.md` › As decisões do proprietário:
  a D3 e o achado do subdomínio.
- `../../docs/PROCESSO.md`, a entrada Hospedagem: como o repositório e o
  Pages foram ligados.
- `../fase-5-publicacao/11-hospedagem.md`: a conferência do site no ar por
  bytes, que a Etapa 3 repete.
