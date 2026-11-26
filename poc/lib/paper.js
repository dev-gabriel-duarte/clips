/*
 * Papel envelhecido, tinta "tremida" de desenho à mão, etiquetas de época,
 * contadores e legendas. Peças reaproveitáveis entre episódios.
 * Depende de puppet.js (el, clamp, ease, seg, INK).
 */
const W = 1080, H = 1920;

function rnd(i, seed) { const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); }

/** Fundo de papel (estático) com manchas, grão e bordas escurecidas. */
function paperBackground(stage, defs) {
  const rg = el('radialGradient', { id: 'paperLight', cx: 0.5, cy: 0.45, r: 0.75 }, defs);
  el('stop', { offset: 0, 'stop-color': '#F3E8CF' }, rg);
  el('stop', { offset: 0.65, 'stop-color': '#E6D6B4' }, rg);
  el('stop', { offset: 1, 'stop-color': '#B99A6A' }, rg);
  const f1 = el('filter', { id: 'mottle', x: 0, y: 0, width: '100%', height: '100%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.004 0.006', numOctaves: 4, seed: 11, result: 'm' }, f1);
  el('feColorMatrix', { in: 'm', type: 'matrix', values: '0 0 0 0 0.45  0 0 0 0 0.30  0 0 0 0 0.14  1.1 0 0 0 -0.45' }, f1);
  const f2 = el('filter', { id: 'grain', x: 0, y: 0, width: '100%', height: '100%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.85, numOctaves: 3, seed: 3, stitchTiles: 'stitch', result: 'n' }, f2);
  el('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0.42  0 0 0 0 0.30  0 0 0 0 0.18  0 0 0 0.5 0' }, f2);
  const g = el('g', {}, stage);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#paperLight)' }, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000000', filter: 'url(#mottle)', opacity: 0.35, style: 'mix-blend-mode:multiply' }, g);
  return g;
}

function paperGrainOverlay(stage) {
  return el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000000', filter: 'url(#grain)', opacity: 0.18, style: 'mix-blend-mode:multiply', 'pointer-events': 'none' }, stage);
}

/** Filtro que faz a linha "ferver" como desenho à mão; troque a semente ~8 vezes por segundo. */
function inkBoil(defs) {
  const f = el('filter', { id: 'boil', x: '-5%', y: '-5%', width: '110%', height: '110%' }, defs);
  const turb = el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.022, numOctaves: 1, seed: 1, result: 't' }, f);
  el('feDisplacementMap', { in: 'SourceGraphic', in2: 't', scale: 3.2, xChannelSelector: 'R', yChannelSelector: 'G' }, f);
  return { set(t) { turb.setAttribute('seed', 1 + (Math.floor(t * 8) % 5)); } };
}

function tornPaper(parent, x, y, w, h, seed, fill) {
  const pts = [];
  for (let i = 0; i <= 20; i++) pts.push([x + (w * i) / 20, y + rnd(i, seed) * 12]);
  for (let i = 20; i >= 0; i--) pts.push([x + (w * i) / 20, y + h - rnd(i + 40, seed) * 12]);
  return el('polygon', { points: pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '), fill: fill || '#EFE3C8', stroke: '#B99A6A', 'stroke-width': 2, filter: 'url(#shadow)' }, parent);
}

/** Etiqueta de época ("LUGAR · DATA") em papel rasgado, no topo. */
function eraCard(parent, text) {
  const g = el('g', {}, parent);
  tornPaper(g, 150, 230, 780, 170, 5);
  const tx = el('text', { x: 540, y: 333, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 56, 'letter-spacing': 3, fill: INK }, g);
  tx.textContent = text;
  return {
    g,
    update(tl, t0) {
      const a = ease(seg(tl, t0, t0 + 0.45));
      g.setAttribute('transform', `translate(0,${((1 - a) * -60).toFixed(1)}) rotate(-1.5 540 315)`);
      g.setAttribute('opacity', a);
    },
  };
}

/** Contador em círculo (o "5" das referências): número que importa, na tela. */
function counter(parent, x, y, r, text, size) {
  const g = el('g', {}, parent);
  el('circle', { cx: 0, cy: 0, r, fill: '#EFE3C8', stroke: INK, 'stroke-width': 7 }, g);
  const tx = el('text', { x: 0, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': size || r * 0.9, fill: INK }, g);
  tx.textContent = text;
  return {
    g, tx,
    update(tl, t0) {
      const a = seg(tl, t0, t0 + 0.25);
      const s = a <= 0 ? 0 : a < 1 ? 0.4 + 0.75 * ease(a) : 1 + 0.15 * Math.max(0, 1 - (tl - t0 - 0.25) / 0.2);
      g.setAttribute('transform', `translate(${x},${y}) scale(${s.toFixed(3)})`);
    },
  };
}

function inkText(parent, x, y, text, size, opts) {
  const n = el('text', Object.assign({ x, y, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': size, fill: INK }, opts || {}), parent);
  n.textContent = text;
  return n;
}

/** Linha de chão levemente irregular. */
function groundLine(parent, y, seed) {
  let d = `M -20 ${y}`;
  for (let i = 1; i <= 12; i++) d += ` L ${-20 + i * 95} ${(y + (rnd(i, seed || 2) - 0.5) * 8).toFixed(1)}`;
  return el('path', { d, fill: 'none', stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }, parent);
}

/** Seta desenhada à mão que avança de 0 a 1. */
function inkArrow(parent, d) {
  const g = el('g', {}, parent);
  const path = el('path', { d, fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  const head = el('path', { fill: INK }, g);
  let len = null;
  return {
    g,
    update(p) {
      if (len === null) len = path.getTotalLength();
      const L = Math.max(0.001, p * len);
      path.setAttribute('stroke-dasharray', `${L.toFixed(1)} ${len + 10}`);
      const a = path.getPointAtLength(L), b = path.getPointAtLength(Math.max(0, L - 4));
      const ang = Math.atan2(a.y - b.y, a.x - b.x);
      const sz = 30;
      const p1 = [a.x + Math.cos(ang) * sz * 0.6, a.y + Math.sin(ang) * sz * 0.6];
      const p2 = [a.x + Math.cos(ang + 2.5) * sz, a.y + Math.sin(ang + 2.5) * sz];
      const p3 = [a.x + Math.cos(ang - 2.5) * sz, a.y + Math.sin(ang - 2.5) * sz];
      head.setAttribute('d', `M ${p1.join(' ')} L ${p2.join(' ')} L ${p3.join(' ')} Z`);
      g.setAttribute('opacity', p > 0.001 ? 1 : 0);
    },
  };
}

/*
 * Legendas: cada fala vira blocos de até 3 palavras; *palavra* sai em ocre.
 * O tempo de cada bloco é proporcional ao número de letras.
 */
function makeCaptions(stage, lines, duration, y) {
  const cy = y || 1250;
  const chunks = [];
  for (const [a, b, text] of lines) {
    const toks = [];
    let hl = false;
    for (const raw of text.split(' ')) {
      if (!raw) continue;
      let w = '', mark = [];
      for (const ch of raw) {
        if (ch === '*') { hl = !hl; continue; }
        w += ch; mark.push(hl);
      }
      toks.push({ w, hl: mark.some((m) => m) });
    }
    const groups = [];
    let cur = [];
    toks.forEach((tk, i) => {
      cur.push(tk);
      const end = /[.:?!…]$/.test(tk.w) || (/,$/.test(tk.w) && cur.length >= 2);
      if (cur.length === 3 || end || i === toks.length - 1) { groups.push(cur); cur = []; }
    });
    const weight = (g) => g.reduce((s, tk) => s + tk.w.length + 3, 0);
    const total = groups.reduce((s, g) => s + weight(g), 0);
    let t = a;
    for (const g of groups) {
      const dt = ((b - a) * weight(g)) / total;
      chunks.push({ a: t, b: t + dt, toks: g });
      t += dt;
    }
  }
  chunks[chunks.length - 1].b = duration + 1;
  const g = el('g', {}, stage);
  const tx = el('text', {
    x: 540, y: cy, 'text-anchor': 'middle', 'font-family': 'Alegreya Sans', 'font-weight': 800, 'font-size': 80,
    fill: '#F6EDD8', stroke: INK, 'stroke-width': 16, 'stroke-linejoin': 'round', 'paint-order': 'stroke',
    style: 'white-space:pre', 'word-spacing': 16,
  }, g);
  let shown = -1;
  return {
    chunks,
    update(t) {
      let i = -1;
      for (let k = 0; k < chunks.length; k++) if (t >= chunks[k].a && t < chunks[k].b) { i = k; break; }
      if (i !== shown) {
        shown = i;
        while (tx.firstChild) tx.removeChild(tx.firstChild);
        tx.setAttribute('font-size', 80);
        if (i >= 0) {
          chunks[i].toks.forEach((tk, k) => {
            const ts = el('tspan', tk.hl ? { fill: '#E0A93C' } : {}, tx);
            ts.textContent = (k ? ' ' : '') + tk.w.toUpperCase();
          });
          const w = tx.getComputedTextLength();
          if (w > 860) tx.setAttribute('font-size', Math.floor((80 * 860) / w));
        }
      }
      if (i >= 0) {
        const pop = ease(seg(t, chunks[i].a, chunks[i].a + 0.09));
        g.setAttribute('transform', `translate(540,${cy - 20}) scale(${(0.9 + 0.1 * pop).toFixed(3)}) translate(-540,${-(cy - 20)})`);
      }
    },
  };
}
