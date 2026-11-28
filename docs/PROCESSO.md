# Processo

O diário do case. Alimenta duas coisas do envio: o vídeo de até 3 minutos — o
que tentamos, o que não funcionou, como usamos IA — e o campo "AI tools you
used" do formulário.

## Ferramentas de IA usadas

Só o que foi de fato usado. Uma linha por ferramenta, atualizada a cada entrada
nova do diário.

| Ferramenta                    | Para quê                                                                              | Fases |
| ----------------------------- | ------------------------------------------------------------------------------------- | ----- |
| Claude Code (Claude Opus 5.5) | análise do modelo de operação, roadmap, documentos-guia, templates, script de captura | 0     |

## Como registrar

Uma entrada por tarefa, de três a oito linhas, no fim do arquivo:

```markdown
### AAAA-MM-DD — Fase N — título curto

- **Fiz:** o que foi feito.
- **IA:** ferramenta — para quê.
- **Funcionou:** o que deu certo.
- **Não funcionou:** o que falhou ou foi descartado, e por quê.
- **Decidiu:** o proprietário, ou uma proposta da IA que ele aceitou.
```

Falha honesta vale mais que sucesso arrumado: é o que o vídeo pede.

## Diário

### 2026-11-27 — Fase 0 — Ordem do trabalho e base do workspace

- **Fiz:** li o enunciado; analisei o repositório do Plotopus, outro projeto do
  proprietário, como modelo de operação — `AGENTS.md` mestre, templates de
  prompt, pranchas HTML/CSS; decidi a ordem e montei a base do workspace.
- **IA:** Claude Code (Claude Opus 5.5) — análise do modelo do Plotopus,
  proposta de ordem e roadmap, redação dos documentos-guia e templates, script
  de captura.
- **Funcionou:** herdar do Plotopus o `AGENTS.md` mestre, a estrutura de prompt
  Âncora · Tarefa · Restrições · Referências, o template de correção que
  reproduz antes de corrigir, e as pranchas estáticas sem build.
- **Não funcionou:** a maquinaria de qualidade do Plotopus — matriz
  critério → prova, gates de teste, ADRs, executores paralelos. Ela existe para
  proteger código de produção e dados de autor; aqui seria custo sem retorno.
  O risco deste case é outro — a ficção se contradizer e o prazo — e as regras
  foram reescritas para ele: o cânone único em `EMPRESA.md` e a revisão por
  captura.
- **Não funcionou:** a captura simples do Edge em modo headless fotografa só a
  primeira tela e não avisa imagem quebrada. Foi trocada por
  `scripts/captura.mjs`, sem dependência, que fotografa a página inteira em
  desktop e mobile e avisa recurso ausente, erro de script e rolagem
  horizontal. No primeiro teste, já pegou um título transbordando em 390px.
  O script levava 18s porque um timer de segurança prendia o processo; agora
  leva cerca de 5s.
- **Travas:** a regra que proíbe `rm -rf`, recém-escrita em
  `.claude/settings.json`, barrou o próprio agente ao limpar os arquivos de
  teste; o classificador do modo automático barrou também a tentativa
  equivalente no PowerShell. As travas funcionam. A limpeza de `tmp/`, que
  está fora do Git, ficou com o proprietário.
- **Decidiu:** o proprietário — ordem "base antes da ideia", limitada à Fase 0,
  porque o processo é um terço da avaliação e a ideação precisa ser registrada
  desde o início; site em inglês; Claude Code e Codex com `AGENTS.md` mestre.
  Hospedagem: Cloudflare Pages publicando a partir do GitHub — proposta da IA,
  aceita pelo proprietário. O motivo decisivo foi o endereço:
  `<empresa>.pages.dev` sustenta a empresa "como se existisse", e
  `<usuario>.github.io` a desmente; de quebra, o repositório pode ficar
  privado.
