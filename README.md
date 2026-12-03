# Sameline — the process

This repository is the working process behind [sameline.pages.dev](https://sameline.pages.dev/), the website of a fictional company set in 2035, built in one week for the case in Norte Venture's Compass program. The company, its founders, its customers and its 2035 figures are fiction; the 2026 facts carry sources. The working documents are in Portuguese.

## How to read it in five minutes

1. **[The diary](docs/PROCESSO.md#diário).** One entry per task: what was done, with which AI, what worked, what didn't, and who decided. Start with the "Não funcionou" (didn't work) lines.
2. **[The prompts](Prompts/README.md#fila).** Every task started as a written prompt, from one of three templates; the queue shows the order.
3. **[Where the AIs diverged](docs/IDEIAS.md#divergência-entre-ias).** Claude and Codex got the same request without seeing each other's answer: what converged, what diverged, and what neither saw.
4. **The critiques.** Each AI critiqued the work without seeing the other's critique; the findings were checked against the sources and synthesized: [the idea](docs/IDEIAS.md#finalistas-e-crítica), [the canon](docs/evidencias/fase-2/03-sintese.md) and [the site](docs/evidencias/fase-4/06-sintese.md).
5. **[The canon](docs/EMPRESA.md).** The single source of every fact in the fiction, with the math behind each big number. The rule: no page uses a fact that isn't in it.
6. **[The raw answers](docs/evidencias/).** What each AI returned, unedited, by phase.

## How it was made

- **The rules came before the idea.** [`AGENTS.md`](AGENTS.md) holds the instructions both AIs follow. The canon keeps the fiction from contradicting itself. [`scripts/captura.mjs`](scripts/captura.mjs) screenshots every page on desktop and phone and flags what broke.
- **The site** is static HTML and CSS, with no build step, in [`pranchas/`](pranchas/). Only that folder is published.
- **The big calls** — the idea, the name, the price, the visual identity — are the author's. The AI proposes, and the diary records who decided each one.

## AI tools

- Claude Code (Claude Opus 5.5)
- Codex
- ChatGPT
