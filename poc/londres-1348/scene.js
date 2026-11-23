/*
 * Teste de estilo (pendência A5): "Londres, novembro de 1348", cerca de 22 s.
 *
 * Cinco cenas em 2D plano, o protagonista com cachecol vermelho e legendas
 * de 2 a 3 palavras sincronizadas com a narração prevista (~2,8 palavras/s).
 * `window.renderFrame(t)` desenha o quadro do instante t (segundos).
 */
const W = 1080, H = 1920;
const DURATION = 22.0;
const stage = document.getElementById('stage');
const defs = el('defs', {}, stage);

function linGrad(id, stops) {
  const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  for (const [o, c, op] of stops) el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op ?? 1 }, g);
}
function radGrad(id, stops) {
  const g = el('radialGradient', { id, cx: 0.5, cy: 0.5, r: 0.5 }, defs);
  for (const [o, c, op] of stops) el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op ?? 1 }, g);
}
linGrad('skyGrey', [[0, '#8F9AA3'], [1, '#CFCABD']]);
linGrad('skyNight', [[0, '#12172A'], [1, '#2A334C']]);
linGrad('skyOvercast', [[0, '#7F858C'], [1, '#BDB8AB']]);
radGrad('candle', [[0, '#FFE6A8', 1], [0.45, '#E3B864', 0.75], [1, '#E3B864', 0]]);
radGrad('vignette', [[0.6, '#000000', 0], [1, '#000000', 0.5]]);
{
  const f = el('filter', { id: 'night' }, defs);
  el('feColorMatrix', { type: 'matrix', values: '0.42 0 0 0 0  0 0.45 0 0 0.01  0 0 0.62 0 0.04  0 0 0 1 0' }, f);
  const sh = el('filter', { id: 'shadow', x: '-10%', y: '-10%', width: '120%', height: '140%' }, defs);
  el('feDropShadow', { dx: 0, dy: 12, stdDeviation: 10, 'flood-color': '#000000', 'flood-opacity': 0.45 }, sh);
  const gr = el('filter', { id: 'grain', x: 0, y: 0, width: '100%', height: '100%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.9, numOctaves: 2, seed: 4, stitchTiles: 'stitch', result: 'n' }, gr);
  el('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.9 0' }, gr);
}

/* ---------- utilidades de cenário ---------- */
function rnd(i, seed) { const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return x - Math.floor(x); }

function tornPaper(parent, x, y, w, h, seed) {
  const pts = [];
  for (let i = 0; i <= 20; i++) pts.push([x + (w * i) / 20, y + rnd(i, seed) * 12]);
  for (let i = 20; i >= 0; i--) pts.push([x + (w * i) / 20, y + h - rnd(i + 40, seed) * 12]);
  return el('polygon', { points: pts.map((p) => p.join(',')).join(' '), fill: '#E9DCC0', filter: 'url(#shadow)' }, parent);
}

function windowBox(g, x, y, w, h, lit) {
  el('rect', { x, y, width: w, height: h, fill: lit ? '#E3B864' : '#3B3328', stroke: INK, 'stroke-width': 6 }, g);
  el('line', { x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + h, stroke: INK, 'stroke-width': 5 }, g);
  el('line', { x1: x, y1: y + h / 2, x2: x + w, y2: y + h / 2, stroke: INK, 'stroke-width': 5 }, g);
}

function house(parent, x, top, w, wall, low, opts) {
  const g = el('g', {}, parent);
  const jetty = top + 130, floor = 1080, ground = 1390;
  if (opts.chimney) el('rect', { x: x + w * 0.7, y: top + 10, width: 36, height: 100, fill: '#6B5442', stroke: INK, 'stroke-width': 5 }, g);
  el('path', { d: `M ${x - 26} ${jetty} L ${x + w / 2} ${top} L ${x + w + 26} ${jetty} Z`, fill: '#5A4636', stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  el('rect', { x: x - 12, y: jetty, width: w + 24, height: floor - jetty, fill: wall, stroke: INK, 'stroke-width': 6 }, g);
  for (let i = 0; i <= 4; i++) {
    const bx = x + (w * i) / 4;
    el('line', { x1: bx, y1: jetty, x2: bx, y2: floor, stroke: '#3E2E20', 'stroke-width': 12 }, g);
  }
  el('line', { x1: x, y1: floor, x2: x + w / 4, y2: jetty, stroke: '#3E2E20', 'stroke-width': 10 }, g);
  el('line', { x1: x + w, y1: floor, x2: x + (3 * w) / 4, y2: jetty, stroke: '#3E2E20', 'stroke-width': 10 }, g);
  windowBox(g, x + w / 4 + 16, jetty + 80, w / 4 - 32, 110, opts.lit);
  windowBox(g, x + w / 2 + 16, jetty + 80, w / 4 - 32, 110, false);
  el('rect', { x: x - 14, y: floor - 8, width: w + 28, height: 22, fill: '#3E2E20', stroke: INK, 'stroke-width': 5 }, g);
  el('rect', { x: x + 6, y: floor + 14, width: w - 12, height: ground - floor - 14, fill: low, stroke: INK, 'stroke-width': 6 }, g);
  if (opts.door) {
    const dx = x + w / 2 - 64;
    el('path', { d: `M ${dx} ${ground} L ${dx} ${floor + 110} Q ${dx + 64} ${floor + 50} ${dx + 128} ${floor + 110} L ${dx + 128} ${ground} Z`, fill: '#4A3424', stroke: INK, 'stroke-width': 6 }, g);
  } else {
    windowBox(g, x + w / 2 - 60, floor + 90, 120, 110, false);
  }
  return g;
}

/* ---------- cena 1: rua de Londres ---------- */
function buildStreet() {
  const g = el('g', {});
  const cam = el('g', {}, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#skyGrey)' }, cam);
  // telhados distantes: Londres é plana, então só empenas e uma torre de igreja
  el('path', { d: 'M0 1100 L0 790 L40 760 L80 790 L80 770 L130 735 L180 770 L180 790 L230 790 L230 760 L280 728 L330 760 L330 785 L400 785 L400 600 L420 540 L440 600 L440 785 L520 785 L520 755 L570 720 L620 755 L620 790 L700 790 L700 765 L750 730 L800 765 L800 790 L870 790 L870 760 L920 725 L970 760 L970 785 L1040 785 L1040 760 L1080 740 L1080 1100 Z', fill: '#8C8A86' }, cam);
  const chimneys = [];
  house(cam, -20, 760, 380, '#D9CBA8', '#C6B48E', { chimney: true, lit: true });
  house(cam, 350, 720, 380, '#D3C29A', '#C2AE88', { door: true });
  house(cam, 720, 790, 380, '#DCCDAA', '#C9B791', { chimney: true });
  chimneys.push([-20 + 380 * 0.7 + 18, 760], [720 + 380 * 0.7 + 18, 790]);
  el('rect', { x: 0, y: 1390, width: W, height: 530, fill: '#7D7466' }, cam);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) {
    el('ellipse', { cx: c * 120 + (r % 2) * 60, cy: 1430 + r * 66, rx: 50, ry: 21, fill: '#8A8173', stroke: '#6A6255', 'stroke-width': 4 }, cam);
  }
  const smoke = [];
  for (const [cx, cy] of chimneys) for (let i = 0; i < 4; i++) smoke.push({ cx, cy, i, n: el('circle', { fill: '#ECE8DE' }, cam) });

  const hero = makeCharacter(cam);

  // ficha de época
  const card = el('g', {}, g);
  tornPaper(card, 150, 230, 780, 180, 3);
  const cardText = el('text', { x: 540, y: 338, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 58, 'letter-spacing': 4, fill: INK }, card);
  cardText.textContent = 'LONDRES · NOV 1348';

  return {
    g,
    update(tl) {
      const z = 1 + 0.05 * ease(seg(tl, 0, 3.6));
      cam.setAttribute('transform', `translate(540,1150) scale(${z}) translate(-540,-1150)`);
      for (const p of smoke) {
        const ph = (tl * 0.35 + p.i / 4) % 1;
        p.n.setAttribute('cx', p.cx + Math.sin(ph * 6 + p.i) * 22);
        p.n.setAttribute('cy', p.cy - ph * 280);
        p.n.setAttribute('r', 16 + ph * 42);
        p.n.setAttribute('opacity', 0.55 * (1 - ph));
      }
      poseCharacter(hero, { x: 540, y: 1800, s: 0.85, t: tl, blink: blinkAt(tl, [1.9]), lookY: -3 });
      const a = ease(seg(tl, 0.15, 0.6));
      card.setAttribute('transform', `translate(0,${(1 - a) * -60}) rotate(-1.5 540 320)`);
      card.setAttribute('opacity', a);
    },
  };
}

/* ---------- cena 2: mapa esquemático em sépia ---------- */
function buildMap() {
  const g = el('g', {});
  const cam = el('g', {}, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#CBB993' }, cam);
  for (let i = 0; i < 9; i++) el('line', { x1: 0, y1: 300 + i * 110, x2: W, y2: 300 + i * 110, stroke: '#B9A47C', 'stroke-width': 2, 'stroke-dasharray': '6 10' }, cam);
  for (let i = 0; i < 9; i++) el('line', { x1: 60 + i * 120, y1: 300, x2: 60 + i * 120, y2: 1180, stroke: '#B9A47C', 'stroke-width': 2, 'stroke-dasharray': '6 10' }, cam);
  el('path', {
    d: 'M 330 330 L 300 420 L 250 470 L 300 520 L 380 560 L 460 600 L 540 640 L 470 680 L 380 700 L 300 730 L 220 780 L 150 840 L 100 900 L 70 950 L 110 990 L 180 980 L 250 1000 L 320 965 L 400 950 L 480 930 L 555 935 L 575 960 L 600 932 L 700 915 L 790 905 L 880 900 L 950 905 L 1010 880 L 1050 840 L 1060 800 L 1020 770 L 1065 740 L 1090 700 L 1090 330 Z',
    fill: '#E6D6B2', stroke: '#5A4632', 'stroke-width': 5, 'stroke-linejoin': 'round',
  }, cam);
  el('ellipse', { cx: 760, cy: 948, rx: 40, ry: 17, fill: '#E6D6B2', stroke: '#5A4632', 'stroke-width': 5 }, cam);
  const title = el('text', { x: 540, y: 250, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 48, 'letter-spacing': 6, fill: INK }, cam);
  title.textContent = 'INGLATERRA · 1348';
  const route = el('path', { d: 'M 555 930 Q 690 830 880 805', fill: 'none', stroke: '#7A2418', 'stroke-width': 9, 'stroke-linecap': 'round' }, cam);
  el('circle', { cx: 555, cy: 932, r: 15, fill: '#7A2418', stroke: INK, 'stroke-width': 5 }, cam);
  const lab = (x, y, s, size, anchor) => { const n = el('text', { x, y, 'text-anchor': anchor || 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': size, fill: INK }, cam); n.textContent = s; return n; };
  lab(535, 1010, 'WEYMOUTH', 32, 'end');
  lab(535, 1048, 'JUN 1348', 28, 'end');
  const ship = el('g', {}, cam);
  el('path', { d: 'M -46 0 L 46 0 L 30 24 L -30 24 Z', fill: '#5A4636', stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, ship);
  el('line', { x1: 0, y1: 0, x2: 0, y2: -64, stroke: INK, 'stroke-width': 5 }, ship);
  el('path', { d: 'M 4 -60 L 40 -14 L 4 -14 Z', fill: '#E9DCC0', stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, ship);
  const london = el('g', {}, cam);
  const pulse = el('circle', { cx: 880, cy: 805, fill: 'none', stroke: '#7A2418', 'stroke-width': 5 }, london);
  el('circle', { cx: 880, cy: 805, r: 16, fill: '#7A2418', stroke: INK, 'stroke-width': 5 }, london);
  const ll = el('g', {}, london);
  const t1 = el('text', { x: 880, y: 728, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 34, fill: INK }, ll); t1.textContent = 'LONDRES';
  const t2 = el('text', { x: 880, y: 766, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 28, fill: INK }, ll); t2.textContent = 'NOV 1348';
  const note = el('text', { x: 540, y: 1150, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 22, 'letter-spacing': 4, fill: '#5A4632' }, cam);
  note.textContent = 'MAPA ESQUEMÁTICO';
  let len = null;

  return {
    g,
    update(tl) {
      if (len === null) len = route.getTotalLength();
      const z = 1 + 0.08 * ease(seg(tl, 0, 4.8));
      cam.setAttribute('transform', `translate(720,860) scale(${z}) translate(-720,-860)`);
      ship.setAttribute('transform', `translate(${612},${990 + Math.sin(tl * 3) * 4}) rotate(${Math.sin(tl * 2.4) * 4})`);
      const p = ease(seg(tl, 0.9, 3.5));
      // traço tracejado que avança: padrão 18/14 até o ponto p, depois vazio
      const shown = p * len;
      const parts = [];
      let acc = 0;
      while (acc + 32 <= shown) { parts.push(18, 14); acc += 32; }
      const rem = shown - acc;
      parts.push(Math.min(rem, 18), len + 50);
      route.setAttribute('stroke-dasharray', parts.join(' '));
      const a = ease(seg(tl, 3.4, 3.75));
      london.setAttribute('opacity', a);
      london.setAttribute('transform', `translate(880,805) scale(${0.6 + 0.4 * a}) translate(-880,-805)`);
      const ph = (tl * 0.9) % 1;
      pulse.setAttribute('r', 18 + ph * 40);
      pulse.setAttribute('opacity', a * (1 - ph));
    },
  };
}

/* ---------- cena 3: a janela do vizinho, à noite ---------- */
function buildNight() {
  const g = el('g', {});
  const cam = el('g', {}, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#skyNight)' }, cam);
  for (let i = 0; i < 26; i++) el('circle', { cx: rnd(i, 7) * W, cy: rnd(i, 9) * 330, r: 1.5 + rnd(i, 2) * 2.5, fill: '#E9E4D4', opacity: 0.7 }, cam);
  el('path', { d: 'M -40 400 L 540 300 L 1120 400 Z', fill: '#1F2536', stroke: INK, 'stroke-width': 6 }, cam);
  el('rect', { x: -20, y: 398, width: W + 40, height: 1110, fill: '#2C3446' }, cam);
  for (let i = 0; i <= 6; i++) el('line', { x1: i * 180, y1: 400, x2: i * 180, y2: 1500, stroke: '#20263A', 'stroke-width': 14 }, cam);
  // janela com venezianas abertas
  el('path', { d: 'M 280 560 L 190 590 L 190 1030 L 280 1000 Z', fill: '#3E2E20', stroke: INK, 'stroke-width': 6 }, cam);
  el('path', { d: 'M 800 560 L 890 590 L 890 1030 L 800 1000 Z', fill: '#3E2E20', stroke: INK, 'stroke-width': 6 }, cam);
  el('rect', { x: 280, y: 560, width: 520, height: 440, fill: '#2A1E16' }, cam);
  const glow = el('rect', { x: 280, y: 560, width: 520, height: 440, fill: 'url(#candle)' }, cam);
  // cama e a silhueta do vizinho (sem detalhes: a cena sugere, não mostra)
  el('rect', { x: 330, y: 840, width: 420, height: 110, rx: 10, fill: '#4A3424', stroke: INK, 'stroke-width': 6 }, cam);
  el('path', { d: 'M 350 850 Q 420 770 560 800 Q 680 790 735 850 Z', fill: '#1C130D' }, cam);
  el('circle', { cx: 372, cy: 812, r: 36, fill: '#1C130D' }, cam);
  el('rect', { x: 280, y: 560, width: 520, height: 440, fill: 'none', stroke: '#171B28', 'stroke-width': 18 }, cam);
  el('rect', { x: 262, y: 996, width: 556, height: 26, fill: '#3E2E20', stroke: INK, 'stroke-width': 5 }, cam);
  el('rect', { x: 742, y: 952, width: 16, height: 44, fill: '#E9DCC0', stroke: INK, 'stroke-width': 3 }, cam);
  const flame = el('ellipse', { cx: 750, cy: 940, rx: 7, ry: 13, fill: '#FFD27A' }, cam);
  el('rect', { x: 0, y: 1500, width: W, height: 420, fill: '#1E2230' }, cam);
  const hero = makeCharacter(cam);
  hero.root.setAttribute('filter', 'url(#night)');

  return {
    g,
    update(tl) {
      const z = 1 + 0.04 * ease(seg(tl, 0, 4.2));
      cam.setAttribute('transform', `translate(540,780) scale(${z}) translate(-540,-780)`);
      const out = ease(seg(tl, 3.45, 4.0));
      const flick = 0.9 + 0.1 * Math.sin(tl * 23) * Math.sin(tl * 7.3);
      glow.setAttribute('opacity', (1 - 0.88 * out) * flick);
      flame.setAttribute('opacity', 1 - out);
      flame.setAttribute('ry', 13 + 2 * Math.sin(tl * 19));
      poseCharacter(hero, {
        x: 800, y: 1870, s: 0.92, t: tl, lookX: -8, lookY: -6,
        brows: 'worried', mouth: tl > 3.5 ? 'worried' : 'neutral', blink: blinkAt(tl, [1.1, 3.9]),
      });
    },
  };
}

/* ---------- cena 4: o cemitério novo ---------- */
function digger(parent, x, y, s, i) {
  const g = el('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  el('path', { d: 'M -40 0 L -34 -150 Q 0 -175 34 -150 L 40 0 Z', fill: INK }, g);
  el('circle', { cx: 0, cy: -200, r: 38, fill: INK }, g);
  const arm = el('g', { transform: 'translate(10,-140)' }, g);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 120, stroke: INK, 'stroke-width': 20, 'stroke-linecap': 'round' }, arm);
  el('line', { x1: 0, y1: 110, x2: 0, y2: 230, stroke: '#5A4636', 'stroke-width': 10 }, arm);
  el('path', { d: 'M -22 226 L 22 226 L 16 270 L -16 270 Z', fill: '#6E6A64', stroke: INK, 'stroke-width': 5 }, arm);
  return { arm, i };
}
function buildCemetery() {
  const g = el('g', {});
  const cam = el('g', {}, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#skyOvercast)' }, cam);
  el('path', { d: 'M -20 900 L -20 790 L 120 790 L 120 760 L 200 760 L 200 790 L 420 790 L 430 680 L 450 600 L 470 680 L 480 790 L 700 790 L 700 750 L 780 750 L 780 790 L 1100 790 L 1100 900 Z', fill: '#6E6A64' }, cam);
  el('rect', { x: -20, y: 880, width: W + 40, height: 1060, fill: '#6F5B43' }, cam);
  el('rect', { x: -20, y: 872, width: W + 40, height: 30, fill: '#857A6A', stroke: INK, 'stroke-width': 4 }, cam);
  for (const [cx, cy, rx] of [[220, 1010, 150], [620, 1000, 190], [930, 1015, 130], [180, 1205, 170], [760, 1200, 220]]) {
    el('ellipse', { cx, cy, rx, ry: 34, fill: '#7E6548', stroke: INK, 'stroke-width': 4 }, cam);
  }
  el('path', { d: 'M 120 1040 L 960 1040 L 1010 1120 L 70 1120 Z', fill: '#33261A', stroke: INK, 'stroke-width': 5 }, cam);
  el('path', { d: 'M 30 1240 L 1050 1240 L 1090 1360 L -10 1360 Z', fill: '#2E2217', stroke: INK, 'stroke-width': 5 }, cam);
  const diggers = [digger(cam, 380, 1045, 0.55, 0), digger(cam, 720, 1045, 0.5, 1.7)];
  const crows = [0, 1, 2].map((i) => el('path', { d: 'M -18 0 Q -9 -10 0 0 Q 9 -10 18 0', fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, cam));
  const hero = makeCharacter(cam);

  return {
    g,
    update(tl) {
      const z = 1 + 0.04 * ease(seg(tl, 0, 4.2));
      cam.setAttribute('transform', `translate(540,1100) scale(${z}) translate(${-540 - 20 * ease(seg(tl, 0, 4.2))},-1100)`);
      for (const d of diggers) d.arm.setAttribute('transform', `translate(10,-140) rotate(${28 + 26 * Math.sin(tl * 3.2 + d.i)})`);
      crows.forEach((c, i) => {
        const x = -60 + ((tl * 150 + i * 260) % 1260);
        c.setAttribute('transform', `translate(${x},${470 + i * 70 + Math.sin(tl * 2 + i) * 12}) scale(${1 + 0.15 * Math.sin(tl * 9 + i)},1)`);
      });
      poseCharacter(hero, { x: 230, y: 1780, s: 0.85, t: tl, lookX: 7, lookY: -4, brows: 'worried', mouth: 'worried', blink: blinkAt(tl, [2.2]) });
    },
  };
}

/* ---------- cena 5: em casa, de manhã (close) ---------- */
function buildHome() {
  const g = el('g', {});
  const cam = el('g', {}, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#CDB78C' }, cam);
  for (const bx of [0, 360, 720, 1080]) el('rect', { x: bx - 14, y: 0, width: 28, height: 1500, fill: '#5A4636' }, cam);
  el('rect', { x: 0, y: 380, width: W, height: 26, fill: '#5A4636' }, cam);
  el('rect', { x: 820, y: 460, width: 220, height: 340, fill: '#F4E8C8', stroke: INK, 'stroke-width': 8 }, cam);
  el('path', { d: 'M 820 460 L 1040 460 L 760 1500 L 380 1500 Z', fill: '#FFF3D0', opacity: 0.2 }, cam);
  el('rect', { x: 0, y: 1500, width: W, height: 420, fill: '#8A6E4C' }, cam);
  for (let i = 0; i < 6; i++) el('line', { x1: 0, y1: 1530 + i * 70, x2: W, y2: 1530 + i * 70, stroke: '#6F5639', 'stroke-width': 5 }, cam);
  // porta com a família ao fundo
  el('path', { d: 'M 60 1500 L 60 760 Q 195 640 330 760 L 330 1500 Z', fill: '#3B2C1E', stroke: INK, 'stroke-width': 8 }, cam);
  el('circle', { cx: 160, cy: 900, r: 40, fill: '#1E140C' }, cam);
  el('path', { d: 'M 105 1500 L 112 980 Q 160 940 208 980 L 215 1500 Z', fill: '#1E140C' }, cam);
  el('circle', { cx: 262, cy: 1130, r: 30, fill: '#1E140C' }, cam);
  el('path', { d: 'M 225 1500 L 230 1180 Q 262 1155 294 1180 L 299 1500 Z', fill: '#1E140C' }, cam);
  const hero = makeCharacter(cam);

  return {
    g,
    update(tl) {
      const z = 1 + 0.06 * ease(seg(tl, 0, 5.2));
      cam.setAttribute('transform', `translate(600,900) scale(${z}) translate(-600,-900)`);
      const raise = ease(seg(tl, 0.9, 1.5));
      const worried = tl > 0.85;
      const squint = tl > 1.2 && tl < 1.7 ? 0.5 : 0;
      const side = ease(seg(tl, 2.6, 3.0)) * (1 - ease(seg(tl, 3.9, 4.2)));
      poseCharacter(hero, {
        x: 600, y: 1960, s: 2.4, t: tl,
        armBack: lerp(4, 35, raise), armFront: lerp(-4, 80, raise),
        brows: worried ? 'worried' : 'neutral', mouth: tl > 1.1 ? 'worried' : 'neutral',
        blink: Math.max(squint, blinkAt(tl, [0.5, 2.3])),
        lookX: -10 * side, tilt: -4 * side,
      });
    },
  };
}

/* ---------- linha do tempo ---------- */
const layer = el('g', {}, stage);
const scenes = [
  { start: 0.0, end: 3.6, ...buildStreet() },
  { start: 3.6, end: 8.4, ...buildMap() },
  { start: 8.4, end: 12.6, ...buildNight() },
  { start: 12.6, end: 16.8, ...buildCemetery() },
  { start: 16.8, end: DURATION, ...buildHome() },
];
for (const s of scenes) layer.appendChild(s.g);

// Legendas: 2 a 3 palavras, maiúsculas, datas e números em ocre.
const CAPTIONS = [
  [0.3, 1.4, 'LONDRES,'], [1.4, 3.4, 'NOVEMBRO DE *1348.*'],
  [3.7, 4.5, 'A DOENÇA'], [4.5, 5.5, 'QUE DESEMBARCOU'], [5.5, 6.5, 'NUM PORTO DO SUL'], [6.5, 7.2, 'EM *JUNHO*'], [7.2, 8.3, 'CHEGOU À SUA RUA.'],
  [8.5, 9.3, 'SEU VIZINHO'], [9.3, 9.9, 'ACORDOU COM'], [9.9, 10.5, 'UM CAROÇO'], [10.5, 11.0, 'NA AXILA.'], [11.1, 11.9, 'EM POUCOS DIAS,'], [11.9, 12.5, 'MORREU.'],
  [12.7, 13.6, 'A CIDADE ABRIU'], [13.6, 14.7, 'UM CEMITÉRIO NOVO,'], [14.7, 15.7, 'SÓ PARA OS MORTOS'], [15.7, 16.7, 'DA PESTE.'],
  [16.9, 17.8, 'HOJE DE MANHÃ,'], [17.8, 18.4, 'VOCÊ SENTIU'], [18.4, 19.2, 'A AXILA DOER.'],
  [19.4, 19.9, 'VOCÊ CONTA'], [19.9, 20.7, 'PRA SUA FAMÍLIA…'], [20.8, DURATION, '…OU ESCONDE?'],
];
const capG = el('g', {}, stage);
const capText = el('text', {
  x: 540, y: 1260, 'text-anchor': 'middle', 'font-family': 'Alegreya Sans', 'font-weight': 800, 'font-size': 80,
  fill: '#EFE3C8', stroke: INK, 'stroke-width': 16, 'stroke-linejoin': 'round', 'paint-order': 'stroke',
  style: 'white-space:pre', 'word-spacing': 16,
}, capG);
let capIndex = -1;
function setCaption(i) {
  while (capText.firstChild) capText.removeChild(capText.firstChild);
  capText.setAttribute('font-size', 80);
  if (i < 0) return;
  const parts = CAPTIONS[i][2].split('*');
  parts.forEach((txt, k) => {
    if (!txt) return;
    const ts = el('tspan', k % 2 ? { fill: '#D9A441' } : {}, capText);
    ts.textContent = txt;
  });
  const w = capText.getComputedTextLength();
  if (w > 860) capText.setAttribute('font-size', Math.floor(80 * 860 / w));
}

el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#vignette)' }, stage);
el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000000', filter: 'url(#grain)', opacity: 0.07, style: 'mix-blend-mode:multiply' }, stage);
const fade = el('rect', { x: 0, y: 0, width: W, height: H, fill: '#000000', opacity: 0 }, stage);

window.SCENE = { duration: DURATION, width: W, height: H };
window.renderFrame = function (t) {
  for (const s of scenes) {
    const on = t >= s.start && (t < s.end || (s === scenes[scenes.length - 1] && t <= s.end));
    s.g.setAttribute('display', on ? 'inline' : 'none');
    if (on) s.update(t - s.start);
  }
  const i = CAPTIONS.findIndex(([a, b]) => t >= a && t < b);
  const ci = i >= 0 ? i : (t >= DURATION - 0.001 ? CAPTIONS.length - 1 : -1);
  if (ci !== capIndex) { capIndex = ci; setCaption(ci); }
  if (ci >= 0) {
    const pop = ease(seg(t, CAPTIONS[ci][0], CAPTIONS[ci][0] + 0.09));
    capG.setAttribute('transform', `translate(540,1240) scale(${0.9 + 0.1 * pop}) translate(-540,-1240)`);
  }
  let f = 0;
  for (const b of [3.6, 8.4, 12.6, 16.8]) f = Math.max(f, 1 - Math.abs(t - b) / 0.16);
  fade.setAttribute('opacity', 0.85 * clamp(f, 0, 1));
};
