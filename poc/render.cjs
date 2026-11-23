#!/usr/bin/env node
/*
 * Renderiza uma cena (HTML + SVG animado por código) em MP4 vertical.
 *
 * Uso: node poc/render.cjs <scene.html> <saida.mp4> [--fps 30]
 *
 * Como funciona: abre a cena no Chromium sem janela, chama
 * window.renderFrame(t) para cada quadro, tira uma captura PNG e envia
 * pelo pipe para o ffmpeg, que codifica em H.264.
 * O ffmpeg é chamado com lista de argumentos (sem shell), então nenhum
 * nome de arquivo vira comando.
 */
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('uso: node poc/render.cjs <scene.html> <saida.mp4> [--fps 30]');
  process.exit(2);
}
const scenePath = path.resolve(args[0]);
const outPath = path.resolve(args[1]);
const fpsIdx = args.indexOf('--fps');
const fps = fpsIdx >= 0 ? Number(args[fpsIdx + 1]) : 30;

const FONT_DIR = path.resolve(__dirname, '..', 'assets', 'fonts');
const FONTS = [
  { family: 'Cinzel', file: 'Cinzel.ttf', weight: '400 900' },
  { family: 'Alegreya Sans', file: 'AlegreyaSans-ExtraBold.ttf', weight: '800' },
];

function fontCss() {
  // Fontes embutidas em base64: o Chromium bloqueia @font-face vindo de file://.
  return FONTS.map((f) => {
    const b64 = fs.readFileSync(path.join(FONT_DIR, f.file)).toString('base64');
    return `@font-face{font-family:'${f.family}';src:url(data:font/ttf;base64,${b64}) format('truetype');font-weight:${f.weight};}`;
  }).join('\n');
}

async function main() {
  const started = Date.now();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(pathToFileURL(scenePath).href);
  await page.addStyleTag({ content: fontCss() });
  await page.evaluate(async (families) => {
    await Promise.all(families.map((f) => document.fonts.load(`800 80px "${f}"`)));
    await document.fonts.ready;
  }, FONTS.map((f) => f.family));
  const missing = await page.evaluate((families) => families.filter((f) => !document.fonts.check(`800 80px "${f}"`)), FONTS.map((f) => f.family));
  if (missing.length) throw new Error(`fontes não carregaram: ${missing.join(', ')}`);
  if (errors.length) throw new Error(`erro na cena: ${errors.join(' | ')}`);

  const { duration, width, height } = await page.evaluate(() => window.SCENE);

  // Modo de revisão: --stills 1.5,6,10 grava só esses instantes como PNG na pasta de saída.
  const stillsIdx = args.indexOf('--stills');
  if (stillsIdx >= 0) {
    const times = args[stillsIdx + 1].split(',').map(Number);
    fs.mkdirSync(outPath, { recursive: true });
    for (const t of times) {
      await page.evaluate((tt) => window.renderFrame(tt), t);
      await page.screenshot({ path: path.join(outPath, `t${String(t).replace('.', '_')}.png`), clip: { x: 0, y: 0, width, height } });
    }
    await browser.close();
    if (errors.length) throw new Error(`erro na cena: ${errors.join(' | ')}`);
    console.log(`ok: ${times.length} quadros em ${outPath}`);
    return;
  }

  const frames = Math.round(duration * fps);

  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', outPath,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((resolve, reject) => {
    ff.on('error', reject);
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg saiu com código ${code}`))));
  });

  for (let i = 0; i < frames; i++) {
    const t = i / fps;
    await page.evaluate((tt) => window.renderFrame(tt), t);
    const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height } });
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % (fps * 2) === 0) process.stdout.write(`\rquadro ${i}/${frames}`);
  }
  ff.stdin.end();
  await ffDone;
  await browser.close();
  if (errors.length) throw new Error(`erro na cena: ${errors.join(' | ')}`);
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`\nok: ${frames} quadros, ${duration}s de vídeo em ${secs}s → ${outPath}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
