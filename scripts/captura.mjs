#!/usr/bin/env node
// Captura de revisão das pranchas — sem dependência.
//
// Abre cada prancha no Edge ou no Chrome já instalados, pelo DevTools Protocol,
// em desktop 1440×900 e mobile 390×844, rola a página tela a tela e grava cada
// tela em tmp/capturas/<prancha>/. Também avisa o que a imagem sozinha esconde:
// recurso que não carregou, erro de script, rolagem horizontal e link quebrado.
// Os links são conferidos uma vez por prancha, não uma vez por tamanho de tela.
//
// Uso:       node scripts/captura.mjs pranchas/index.html [outra.html ...] [--so desktop|mobile]
// Navegador: NAVEGADOR=<caminho do executável> força outro.

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const TAMANHOS = {
  desktop: { width: 1440, height: 900, mobile: false },
  mobile: { width: 390, height: 844, mobile: true },
};
const LIMITE_DE_TELAS = 15;

const CANDIDATOS = [
  process.env.NAVEGADOR,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const raiz = resolve(import.meta.dirname, '..');
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
// Prazo máximo de uma espera em corrida: não segura o processo depois que a
// corrida já foi decidida.
const prazo = (ms) => new Promise((ok) => setTimeout(ok, ms).unref());

function lerArgumentos(argv) {
  const arquivos = [];
  let so = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--so') so = argv[++i];
    else arquivos.push(resolve(argv[i]));
  }
  if (arquivos.length === 0) {
    console.error('Uso: node scripts/captura.mjs <prancha.html> [...] [--so desktop|mobile]');
    process.exit(1);
  }
  if (so && !TAMANHOS[so]) {
    console.error(`--so aceita desktop ou mobile, não "${so}".`);
    process.exit(1);
  }
  const ausente = arquivos.find((a) => !existsSync(a));
  if (ausente) {
    console.error(`Arquivo não encontrado: ${ausente}`);
    process.exit(1);
  }
  return { arquivos, tamanhos: so ? [so] : Object.keys(TAMANHOS) };
}

async function abrirNavegador() {
  const executavel = CANDIDATOS.find((c) => existsSync(c));
  if (!executavel) throw new Error('Nenhum Edge ou Chrome encontrado; defina NAVEGADOR=<caminho>.');

  const perfil = mkdtempSync(join(tmpdir(), 'captura-'));
  const processo = spawn(
    executavel,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-port=0',
      `--user-data-dir=${perfil}`,
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  // O navegador demora a sair depois de fechado; o Node não precisa esperá-lo.
  processo.unref();
  const saiu = new Promise((ok) => processo.once('exit', ok));
  const navegador = { processo, perfil, saiu };

  // O navegador escreve a porta e o caminho do endpoint neste arquivo.
  const arquivoDaPorta = join(perfil, 'DevToolsActivePort');
  let linhas = [];
  for (let i = 0; i < 150 && linhas.length < 2; i++) {
    await espera(100);
    try {
      linhas = readFileSync(arquivoDaPorta, 'utf8').split('\n').filter(Boolean);
    } catch {
      // Ainda não existe, ou o navegador ainda o está escrevendo.
    }
  }
  if (linhas.length < 2) {
    await encerrar(navegador);
    throw new Error('O navegador não abriu a porta de depuração.');
  }

  let cdp;
  try {
    cdp = await conectar(`ws://127.0.0.1:${linhas[0]}${linhas[1]}`);
  } catch (erro) {
    await encerrar(navegador);
    throw erro;
  }
  return { cdp, navegador };
}

// Fecha o navegador e apaga o perfil temporário, também quando a captura
// falha. No Windows, um Edge que não sai sozinho deixa processos órfãos que
// prendem o perfil por dias: na Fase 6, 45 processos de 27/11 e 01/12 ainda
// rodavam. Por isso o script espera a saída, encerra a árvore se preciso e
// insiste na remoção; se ainda assim o perfil ficar, diz onde.
async function encerrar({ processo, perfil, saiu }) {
  const saiuSozinho = await Promise.race([saiu.then(() => true), espera(5000).then(() => false)]);
  if (!saiuSozinho && processo.exitCode === null) {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(processo.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      processo.kill('SIGKILL');
    }
    await espera(500);
  }
  // As novas tentativas não podem bloquear o Node: com o laço de eventos parado,
  // a conexão com o navegador não termina de fechar, e ele segura o perfil.
  for (let i = 0; i < 30; i++) {
    try {
      rmSync(perfil, { recursive: true, force: true });
      return;
    } catch {
      await espera(500);
    }
  }
  console.error(`  nota: o perfil temporário não saiu do disco: ${perfil}`);
}

function conectar(url) {
  return new Promise((ok, falha) => {
    const ws = new WebSocket(url);
    const pendentes = new Map();
    const ouvintes = new Map();
    let proximo = 0;

    ws.onmessage = (evento) => {
      const msg = JSON.parse(evento.data);
      if (msg.id !== undefined) {
        const pedido = pendentes.get(msg.id);
        pendentes.delete(msg.id);
        if (msg.error) pedido.falha(new Error(`${pedido.metodo}: ${msg.error.message}`));
        else pedido.ok(msg.result);
        return;
      }
      for (const f of ouvintes.get(msg.method) ?? []) f(msg.params);
    };
    ws.onerror = () => falha(new Error('Falha na conexão com o navegador.'));
    ws.onopen = () =>
      ok({
        enviar(metodo, params = {}, sessionId) {
          return new Promise((ok2, falha2) => {
            const id = ++proximo;
            pendentes.set(id, { ok: ok2, falha: falha2, metodo });
            ws.send(JSON.stringify({ id, method: metodo, params, ...(sessionId && { sessionId }) }));
          });
        },
        ao(evento, f) {
          ouvintes.set(evento, [...(ouvintes.get(evento) ?? []), f]);
        },
        uma(evento) {
          return new Promise((ok2) => {
            let feito = false;
            this.ao(evento, (p) => {
              if (!feito) {
                feito = true;
                ok2(p);
              }
            });
          });
        },
        fechar() {
          ws.close();
        },
      });
  });
}

async function prepararPagina(cdp) {
  const { targetId } = await cdp.enviar('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.enviar('Target.attachToTarget', { targetId, flatten: true });
  const pagina = (metodo, params) => cdp.enviar(metodo, params, sessionId);

  // Os avisos da captura em curso; os ouvintes são registrados uma vez só.
  const estado = { avisos: [], pedidos: new Map() };
  cdp.ao('Network.requestWillBeSent', (p) => estado.pedidos.set(p.requestId, p.request.url));
  cdp.ao('Network.loadingFailed', (p) => {
    if (!p.canceled) estado.avisos.push(`recurso não carregou: ${estado.pedidos.get(p.requestId)} (${p.errorText})`);
  });
  cdp.ao('Network.responseReceived', (p) => {
    if (p.response.status >= 400) estado.avisos.push(`recurso respondeu ${p.response.status}: ${p.response.url}`);
  });
  cdp.ao('Runtime.exceptionThrown', (p) => {
    const d = p.exceptionDetails;
    estado.avisos.push(`erro de script: ${d.exception?.description ?? d.text}`);
  });
  cdp.ao('Runtime.consoleAPICalled', (p) => {
    if (p.type === 'error') estado.avisos.push(`console.error: ${p.args.map((a) => a.value ?? a.description).join(' ')}`);
  });

  await pagina('Page.enable');
  await pagina('Network.enable');
  await pagina('Runtime.enable');
  // A prancha deve respeitar movimento reduzido; a captura pede isso e evita
  // fotografar animação pela metade.
  await pagina('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  return { pagina, estado, cdp };
}

async function avaliar(pagina, expressao) {
  const { result } = await pagina('Runtime.evaluate', { expression: expressao, awaitPromise: true, returnByValue: true });
  return result.value;
}

const DOIS_QUADROS = 'new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok(true))))';

async function capturar({ pagina, estado, cdp }, arquivo, nomeDoTamanho) {
  const t = TAMANHOS[nomeDoTamanho];
  estado.avisos = [];
  estado.pedidos = new Map();

  await pagina('Emulation.setDeviceMetricsOverride', {
    width: t.width,
    height: t.height,
    deviceScaleFactor: 1,
    mobile: t.mobile,
  });
  // Navegar de novo para a mesma URL não dispara a carga de forma confiável;
  // passar por about:blank garante um documento novo a cada tamanho.
  for (const url of ['about:blank', pathToFileURL(arquivo).href]) {
    const carregou = cdp.uma('Page.loadEventFired');
    await pagina('Page.navigate', { url });
    await Promise.race([carregou, prazo(15000)]);
  }
  await avaliar(pagina, `document.fonts.ready.then(() => ${DOIS_QUADROS})`);
  await espera(300);

  const altura = await avaliar(pagina, 'document.documentElement.scrollHeight');
  const largura = await avaliar(pagina, 'document.documentElement.scrollWidth');
  if (largura > t.width + 1) {
    estado.avisos.push(`rolagem horizontal: o conteúdo tem ${largura}px numa janela de ${t.width}px`);
  }

  const dentro = relative(raiz, arquivo);
  const relativo = dentro.startsWith('..') ? basename(arquivo) : dentro;
  const pasta = join(raiz, 'tmp', 'capturas', relativo.slice(0, -extname(relativo).length).replace(/[\\/]/g, '__'));
  mkdirSync(pasta, { recursive: true });
  // Telas de uma captura anterior mais longa não podem sobrar e enganar a revisão.
  for (let n = 1; n <= LIMITE_DE_TELAS; n++) {
    rmSync(join(pasta, `${nomeDoTamanho}-${String(n).padStart(2, '0')}.png`), { force: true });
  }

  const telasNecessarias = Math.ceil(altura / t.height);
  const telas = Math.min(telasNecessarias, LIMITE_DE_TELAS);
  if (telasNecessarias > LIMITE_DE_TELAS) {
    estado.avisos.push(`a página tem ${telasNecessarias} telas; só as ${LIMITE_DE_TELAS} primeiras foram gravadas`);
  }
  for (let n = 0; n < telas; n++) {
    const y = Math.min(n * t.height, Math.max(0, altura - t.height));
    await avaliar(pagina, `window.scrollTo(0, ${y}); ${DOIS_QUADROS}`);
    await espera(150);
    const { data } = await pagina('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(pasta, `${nomeDoTamanho}-${String(n + 1).padStart(2, '0')}.png`), Buffer.from(data, 'base64'));
  }

  return { pasta: relative(raiz, pasta), altura, telas, avisos: [...new Set(estado.avisos)] };
}

// Link quebrado. O href vazio ou só "#" não leva a lugar nenhum. O que começa
// com "/" quebra no duplo clique, e o que começa com "file:" ou com a letra de
// um disco, como "D:/", só abre nesta máquina. O relativo precisa de um
// arquivo que existe, com a caixa exata — no Windows, "Map.html" abre
// "map.html"; na hospedagem, não —, e o "#id", de um id na página de destino.
// Endereço com esquema, como https:, fica de fora.

const decodificar = (texto) => {
  try {
    return decodeURIComponent(texto);
  } catch {
    return texto;
  }
};

// Anda o caminho trecho a trecho, a partir da pasta da prancha.
function procurarArquivo(pasta, caminho) {
  let atual = pasta;
  for (const trecho of caminho.split(/[\\/]/)) {
    if (trecho === '' || trecho === '.') continue;
    if (trecho === '..') {
      atual = dirname(atual);
      continue;
    }
    let nomes;
    try {
      nomes = readdirSync(atual);
    } catch {
      return 'aponta para um arquivo que não existe';
    }
    if (!nomes.includes(trecho)) {
      const outraCaixa = nomes.find((n) => n.toLowerCase() === trecho.toLowerCase());
      return outraCaixa
        ? `aponta para "${trecho}", mas o arquivo se chama "${outraCaixa}"`
        : 'aponta para um arquivo que não existe';
    }
    atual = join(atual, trecho);
  }
  return statSync(atual).isFile() ? null : 'aponta para uma pasta, não para um arquivo';
}

// Os ids de uma página, lidos pelo próprio navegador, uma vez por arquivo.
const idsPorArquivo = new Map();
async function idsDe(pagina, arquivo) {
  if (!idsPorArquivo.has(arquivo)) {
    const html = JSON.stringify(readFileSync(arquivo, 'utf8'));
    const ids = await avaliar(
      pagina,
      `[...new DOMParser().parseFromString(${html}, 'text/html').querySelectorAll('[id]')].map((e) => e.id)`,
    );
    idsPorArquivo.set(arquivo, new Set(ids));
  }
  return idsPorArquivo.get(arquivo);
}

async function problemaDoLink(pagina, arquivo, href) {
  if (href === '' || href === '#') return 'não leva a lugar nenhum';
  if (href.startsWith('/')) return 'começa com "/" e quebra no duplo clique';
  if (/^file:/i.test(href)) return 'começa com "file:" e só abre nesta máquina';
  if (/^[a-z]:[\\/]/i.test(href)) return 'é caminho do Windows e só abre nesta máquina';
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return null;

  const cerquilha = href.indexOf('#');
  const id = cerquilha === -1 ? '' : href.slice(cerquilha + 1);
  const caminho = decodificar((cerquilha === -1 ? href : href.slice(0, cerquilha)).split('?')[0]);
  let alvo = arquivo;
  if (caminho) {
    const problema = procurarArquivo(dirname(arquivo), caminho);
    if (problema) return problema;
    alvo = resolve(dirname(arquivo), caminho);
  }
  if (id && /\.html?$/i.test(alvo)) {
    const ids = await idsDe(pagina, alvo);
    if (!ids.has(id) && !ids.has(decodificar(id))) return `aponta para o id "${id}", que não existe em ${basename(alvo)}`;
  }
  return null;
}

async function conferirLinks(pagina, arquivo) {
  const hrefs = await avaliar(pagina, `[...document.querySelectorAll('[href]')].map((e) => e.getAttribute('href').trim())`);
  const avisos = [];
  for (const href of new Set(hrefs)) {
    const problema = await problemaDoLink(pagina, arquivo, href);
    if (problema) avisos.push(`link quebrado: "${href}" ${problema}`);
  }
  return { total: hrefs.length, avisos };
}

async function principal() {
  const { arquivos, tamanhos } = lerArgumentos(process.argv.slice(2));
  const { cdp, navegador } = await abrirNavegador();
  let totalDeAvisos = 0;
  try {
    const sessao = await prepararPagina(cdp);
    for (const arquivo of arquivos) {
      console.log(relative(raiz, arquivo));
      for (const nome of tamanhos) {
        const t = TAMANHOS[nome];
        const r = await capturar(sessao, arquivo, nome);
        const ultima = String(r.telas).padStart(2, '0');
        console.log(
          `  ${nome.padEnd(8)}${t.width}×${t.height}  altura ${r.altura}px  ${r.telas} tela(s)  ${r.pasta}/${nome}-01..${ultima}.png`,
        );
        for (const aviso of r.avisos) console.log(`    AVISO ${aviso}`);
        totalDeAvisos += r.avisos.length;
      }
      // Os links não mudam com o tamanho da tela: uma conferência por prancha,
      // sobre o documento que a última captura deixou aberto.
      const links = await conferirLinks(sessao.pagina, arquivo);
      console.log(`  links   ${links.total} href conferido(s)`);
      for (const aviso of links.avisos) console.log(`    AVISO ${aviso}`);
      totalDeAvisos += links.avisos.length;
    }
  } finally {
    await cdp.enviar('Browser.close').catch(() => {});
    cdp.fechar();
    await encerrar(navegador);
  }
  console.log(totalDeAvisos === 0 ? 'Sem avisos.' : `${totalDeAvisos} aviso(s).`);
}

principal().catch((erro) => {
  console.error(erro.message);
  process.exit(1);
});
