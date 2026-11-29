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
 * Rótulo com seta: um nome (e uma linha menor opcional) ligado ao alvo por uma
 * seta curva que se desenha sozinha. Serve para apresentar quem ou o que entra
 * em cena ("VOCÊ", "LEÔNIDAS", "TERMÓPILAS").
 *
 * Temas:
 *   'tinta'    sépia sobre papel (o estilo em produção);
 *   'contorno' texto claro com contorno escuro, para cenas coloridas.
 * Como nas legendas, *trecho* sai em ocre (datas e números).
 *
 * opts: { text, sub, x, y, target: [x, y], theme, size, tilt, bend, gap }
 *   x, y    centro da linha de base do nome
 *   target  ponto para onde a seta aponta (pode mudar depois com setTarget)
 *   bend    curvatura da seta; negativo curva para o outro lado
 *   gap     folga entre a ponta da seta e o alvo
 * update(t, t0, t1): entra em t0; se t1 for dado, sai em t1.
 */
function arrowLabel(parent, opts) {
  const o = Object.assign({ theme: 'tinta', size: 84, tilt: -3, bend: 0.3, gap: 24, sub: '' }, opts);
  const light = o.theme === 'contorno';
  const dark = light ? '#1A120C' : INK;
  const fg = light ? '#F6EDD8' : INK;
  const halo = light ? dark : '#F1E6CC';
  const ochre = light ? '#E0A93C' : '#A8661A';
  const font = light ? { 'font-family': 'Alegreya Sans', 'font-weight': 800 } : { 'font-family': 'Cinzel', 'font-weight': 700 };
  const w = o.size * 0.11;

  const g = el('g', { opacity: 0 }, parent);
  const under = light ? el('path', { fill: 'none', stroke: dark, 'stroke-width': w + o.size * 0.1, 'stroke-linecap': 'round' }, g) : null;
  const head = el('path', { fill: fg, stroke: light ? dark : 'none', 'stroke-width': o.size * 0.05, 'stroke-linejoin': 'round' }, g);
  const line = el('path', { fill: 'none', stroke: fg, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
  const lab = el('g', {}, g);

  const textLine = (y, str, size, upper) => {
    const tx = el('text', Object.assign({
      x: o.x, y, 'text-anchor': 'middle', 'font-size': size, fill: fg,
      stroke: halo, 'stroke-width': size * (light ? 0.17 : 0.16), 'stroke-linejoin': 'round', 'paint-order': 'stroke',
      'letter-spacing': upper ? size * 0.05 : 0, style: 'white-space:pre',
    }, font), lab);
    str.split('*').forEach((part, i) => {
      if (!part) return;
      const ts = el('tspan', i % 2 ? { fill: ochre } : {}, tx);
      ts.textContent = upper ? part.toUpperCase() : part;
    });
    return tx;
  };
  textLine(o.y, o.text, o.size, true);
  if (o.sub) textLine(o.y + o.size * 0.72, o.sub, o.size * 0.48, false);

  let geo = null;
  function build() {
    // Caixa do texto sem a rotação; a saída da seta é calculada nela e depois girada.
    const b = lab.getBBox();
    const pad = o.size * 0.22;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    const r = (o.tilt * Math.PI) / 180;
    const unrot = (px, py) => [o.x + (px - o.x) * Math.cos(-r) - (py - o.y) * Math.sin(-r), o.y + (px - o.x) * Math.sin(-r) + (py - o.y) * Math.cos(-r)];
    const rot = (px, py) => [o.x + (px - o.x) * Math.cos(r) - (py - o.y) * Math.sin(r), o.y + (px - o.x) * Math.sin(r) + (py - o.y) * Math.cos(r)];
    const [lx, ly] = unrot(o.target[0], o.target[1]);
    let dx = lx - cx, dy = ly - cy;
    const dl = Math.hypot(dx, dy) || 1;
    dx /= dl; dy /= dl;
    const k = Math.min((b.width / 2 + pad) / (Math.abs(dx) || 1e-6), (b.height / 2 + pad) / (Math.abs(dy) || 1e-6));
    const S = rot(cx + dx * k, cy + dy * k);
    const T = o.target;
    const dist = Math.hypot(T[0] - S[0], T[1] - S[1]) || 1;
    const C = [(S[0] + T[0]) / 2 - ((T[1] - S[1]) / dist) * o.bend * dist, (S[1] + T[1]) / 2 + ((T[0] - S[0]) / dist) * o.bend * dist];
    const hs = w * 3.2;
    const ex = T[0] - C[0], ey = T[1] - C[1], el2 = Math.hypot(ex, ey) || 1;
    const E = [T[0] - (ex / el2) * (o.gap + hs * 0.6), T[1] - (ey / el2) * (o.gap + hs * 0.6)];
    const d = `M ${S[0].toFixed(1)} ${S[1].toFixed(1)} Q ${C[0].toFixed(1)} ${C[1].toFixed(1)} ${E[0].toFixed(1)} ${E[1].toFixed(1)}`;
    line.setAttribute('d', d);
    if (under) under.setAttribute('d', d);
    geo = { len: line.getTotalLength(), hs };
  }

  return {
    g,
    setTarget(x, y) { o.target = [x, y]; geo = null; },
    update(t, t0, t1) {
      const a = ease(seg(t, t0, t0 + 0.25));
      const out = t1 == null ? 0 : ease(seg(t, t1, t1 + 0.25));
      const vis = a * (1 - out);
      g.setAttribute('opacity', vis.toFixed(3));
      g.setAttribute('display', vis > 0 ? 'inline' : 'none');
      if (vis <= 0) return;
      if (!geo) build();
      const s = 0.85 + 0.15 * a;
      lab.setAttribute('transform', `rotate(${o.tilt} ${o.x} ${o.y}) translate(${o.x},${o.y}) scale(${s.toFixed(3)}) translate(${-o.x},${-o.y})`);
      const p = ease(seg(t, t0 + 0.15, t0 + 0.6));
      const L = Math.max(0.001, p * geo.len);
      const dash = `${L.toFixed(1)} ${(geo.len + 20).toFixed(1)}`;
      line.setAttribute('stroke-dasharray', dash);
      if (under) under.setAttribute('stroke-dasharray', dash);
      line.setAttribute('opacity', p > 0 ? 1 : 0);
      if (under) under.setAttribute('opacity', p > 0 ? 1 : 0);
      if (L < geo.hs * 0.5) { head.setAttribute('d', ''); return; }
      const A = line.getPointAtLength(L), B = line.getPointAtLength(Math.max(0, L - 4));
      const ang = Math.atan2(A.y - B.y, A.x - B.x), hs = geo.hs;
      const pt = (dd, da) => `${(A.x + Math.cos(ang + da) * dd).toFixed(1)} ${(A.y + Math.sin(ang + da) * dd).toFixed(1)}`;
      head.setAttribute('d', `M ${pt(hs * 0.6, 0)} L ${pt(hs, 2.5)} L ${pt(hs, -2.5)} Z`);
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
