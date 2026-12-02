# Hospedagem — o site em `sameline.pages.dev`

## 1. Âncora

Leia `../../AGENTS.md` primeiro e siga-o; depois, só `docs/ROADMAP.md` ›
Decisões e › Fase 5 — Publicação.

A decisão de 27/11/2026 vale sem nova consulta: Cloudflare Pages ligado a um
repositório no GitHub, no endereço `sameline.pages.dev`, decidido em
01/12/2026. O proprietário autorizou em 02/12/2026 o commit e o passo
seguinte: "aceito o 08, pode commitar. Pode prosseguir".

## 2. Tarefa

Publique a pasta `pranchas/` como está, sem build, e ligue a publicação ao
`main`.

| Item                | Valor                                           |
| ------------------- | ----------------------------------------------- |
| Repositório         | GitHub, `sameline`, **privado**                 |
| Projeto no Pages    | `sameline`, ligado ao repositório               |
| Ramo de produção    | `main`                                          |
| Comando de build    | nenhum                                          |
| Pasta publicada     | `pranchas`                                      |
| Endereço            | `https://sameline.pages.dev/`                   |

O repositório nasce privado: o Pages publica só `pranchas/`, e abrir o
repositório é mudança de visibilidade, decisão do proprietário. A ligação do
GitHub ao Cloudflare passa por uma autorização no painel, que só o
proprietário dá; se a API não puder criar o projeto ligado ao repositório,
pare e entregue a ele os valores da tabela.

Não crie projeto por envio direto para adiantar: ele não vira projeto ligado
ao Git e ocupa o nome `sameline`.

### Critérios de aceite

1. As oito páginas respondem 200 em `https://sameline.pages.dev/`, e cada
   arquivo servido é idêntico, byte a byte, ao do commit publicado. Assim a
   captura local, sem aviso, vale para o site no ar.
2. Todo recurso e link interno das oito páginas responde 200 no endereço
   público, com a caixa exata do nome do arquivo.
3. O endereço abre numa aba anônima; o proprietário abre no celular.
4. Um push em `main` gera uma nova publicação, sem passo manual.

### Validação

- Um script em `tmp/`, sem dependência, que baixa as oito páginas e cada
  recurso e link interno delas, e compara os hashes com o Git.
- Entrada em `docs/PROCESSO.md`; Roadmap com a Fase 5 fechada ou com o que
  falta para fechar.

## 3. Restrições

- Push em `main` é deploy: só o do conjunto já aceito.
- Não mude a visibilidade do repositório.
- Não instale nada: nem `wrangler`, nem pacote de npm.
- Não mexa nas pranchas. Defeito achado no ar vira item no handoff.

## 4. Referências

- `docs/ROADMAP.md` › Decisões: hospedagem e endereço.
- `evidencias/fase-5/08-portal-validacao.md`: a última regressão das oito
  páginas.
