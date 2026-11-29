/*
 * Mockup: o roteiro de Esparta num estilo mais elaborado (2D vetorial com
 * proporções reais, rostos, sombreamento em dois tons e luz dramática).
 * Tudo desenhado em código. Três quadros parados:
 *   t=0 · a porta ao amanhecer (silhuetas)
 *   t=1 · Leônidas (rosto detalhado + rótulo com seta)
 *   t=2 · o close final (protagonista sob a chuva de flechas)
 */
const LINE = '#1A120C';
const stage = document.getElementById('stage');
const defs = el('defs', {}, stage);
function lin(id, stops, x2, y2) {
  const g = el('linearGradient', { id, x1: 0, y1: 0, x2: x2 ?? 0, y2: y2 ?? 1 }, defs);
  for (const [o, c, op] of stops) el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op ?? 1 }, g);
}
function rad(id, stops, cx, cy, r) {
  const g = el('radialGradient', { id, cx: cx ?? 0.5, cy: cy ?? 0.5, r: r ?? 0.5 }, defs);
  for (const [o, c, op] of stops) el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op ?? 1 }, g);
}
lin('dawn', [[0, '#F7E0B0'], [0.55, '#EDA764'], [1, '#C4663A']]);
lin('sunset', [[0, '#5B3A4A'], [0.45, '#C2673D'], [0.7, '#E9A25B'], [1, '#F3C98A']]);
lin('war', [[0, '#2A2030'], [0.5, '#7A3A2E'], [0.78, '#C9643A'], [1, '#E9A25B']]);
lin('bronze', [[0, '#E3B66A'], [0.5, '#B6843E'], [1, '#7A5426']], 1, 1);
lin('cloak', [[0, '#9A3424'], [1, '#5A1810']], 1, 1);
rad('spill', [[0, '#F3C98A', 0.55], [1, '#F3C98A', 0]]);
rad('vig', [[0.55, '#000000', 0], [1, '#000000', 0.55]]);
{
  const sh = el('filter', { id: 'shadow', x: '-10%', y: '-20%', width: '120%', height: '150%' }, defs);
  el('feDropShadow', { dx: 0, dy: 10, stdDeviation: 8, 'flood-color': '#000000', 'flood-opacity': 0.4 }, sh);
  const gl = el('filter', { id: 'glow', x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
  el('feGaussianBlur', { stdDeviation: 18 }, gl);
  const gr = el('filter', { id: 'grain', x: 0, y: 0, width: '100%', height: '100%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.85, numOctaves: 3, seed: 3, stitchTiles: 'stitch', result: 'n' }, gr);
  el('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.6 0' }, gr);
}

/* ---------- rosto e elmo, reaproveitáveis ---------- */
function face(parent, o) {
  const G = el('g', { transform: `translate(${o.cx},${o.cy}) scale(${o.s || 1})` }, parent);
  const sk = o.skin, sd = o.shade, side = o.lightFrom === 'right' ? -1 : 1; // sombra do lado oposto à luz
  el('path', { d: 'M -64 110 L -74 270 L 74 270 L 64 110 Z', fill: sd, stroke: LINE, 'stroke-width': 6 }, G);
  el('path', { d: `M ${-60 * side} 150 L ${-40 * side} 268 L ${70 * side} 268 L ${62 * side} 120 Z`, fill: '#000000', opacity: 0.18 }, G);
  for (const sx of [-1, 1]) el('path', { d: `M ${118 * sx} -20 C ${150 * sx} -34 ${156 * sx} 34 ${118 * sx} 48 Z`, fill: sx === side ? sd : sk, stroke: LINE, 'stroke-width': 5 }, G);
  el('path', { d: 'M -118 -96 C -126 -10 -118 50 -92 100 C -66 145 -30 168 0 168 C 30 168 66 145 92 100 C 118 50 126 -10 118 -96 C 92 -160 -92 -160 -118 -96 Z', fill: sk, stroke: LINE, 'stroke-width': 6 }, G);
  // metade na sombra
  el('path', { d: `M ${30 * side} -150 C ${92 * side} -132 ${126 * side} -60 ${118 * side} -10 C ${116 * side} 50 ${104 * side} 80 ${92 * side} 100 C ${66 * side} 145 ${34 * side} 166 ${8 * side} 168 C ${46 * side} 120 ${60 * side} 60 ${54 * side} -10 C ${50 * side} -70 ${42 * side} -112 ${30 * side} -150 Z`, fill: sd, opacity: 0.9 }, G);
  // maçã do rosto e olheira
  el('path', { d: `M ${-96 * side} 18 Q ${-70 * side} 34 ${-58 * side} 22`, fill: 'none', stroke: LINE, 'stroke-width': 3, opacity: 0.45 }, G);
  if (o.stubble) el('path', { d: 'M -112 20 C -106 90 -60 160 0 166 C 60 160 106 90 112 20 C 80 70 40 80 0 82 C -40 80 -80 70 -112 20 Z', fill: '#3A281C', opacity: 0.22 }, G);
  // olhos
  for (const sx of [-1, 1]) {
    const ex = 45 * sx;
    el('path', { d: `M ${ex - 27} -15 Q ${ex} -33 ${ex + 27} -15 Q ${ex} -3 ${ex - 27} -15 Z`, fill: '#EDE3D1', stroke: LINE, 'stroke-width': 3 }, G);
    el('circle', { cx: ex + 2 * sx * 0, cy: -16, r: 9, fill: o.iris || '#3A2A1E' }, G);
    el('circle', { cx: ex + 3, cy: -19, r: 2.6, fill: '#F6EDD8' }, G);
    el('path', { d: `M ${ex - 30} -13 Q ${ex} -37 ${ex + 30} -16`, fill: 'none', stroke: LINE, 'stroke-width': 6, 'stroke-linecap': 'round' }, G);
    el('path', { d: `M ${ex - 18} -4 Q ${ex} 2 ${ex + 18} -5`, fill: 'none', stroke: LINE, 'stroke-width': 2.5, opacity: 0.5 }, G);
    // sobrancelha
    const bd = o.brow === 'stern' ? [[-38, -40], [-4, -30]] : [[-38, -48], [-6, -32]];
    const inner = sx * 14, outer = sx * 80;
    el('path', { d: `M ${outer} ${bd[0][1]} Q ${(outer + inner) / 2} ${bd[0][1] - 8} ${inner} ${bd[1][1]}`, fill: 'none', stroke: o.browColor || '#2B1D14', 'stroke-width': 13, 'stroke-linecap': 'round' }, G);
    if (o.age) el('path', { d: `M ${ex + 34 * sx} -10 l ${10 * sx} -4 M ${ex + 34 * sx} -4 l ${11 * sx} 2`, stroke: LINE, 'stroke-width': 2.5, opacity: 0.55 }, G);
  }
  // nariz
  el('path', { d: `M ${-4 * side} -18 C ${-6 * side} 14 ${-16 * side} 30 ${-12 * side} 42 C ${-4 * side} 50 ${12 * side} 50 ${20 * side} 42`, fill: 'none', stroke: LINE, 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
  el('path', { d: `M ${8 * side} 52 Q ${20 * side} 56 ${28 * side} 50 L ${18 * side} 44 Z`, fill: '#000000', opacity: 0.2 }, G);
  if (o.age) el('path', { d: 'M -34 40 Q -46 68 -40 90 M 34 40 Q 46 68 40 90', fill: 'none', stroke: LINE, 'stroke-width': 3, opacity: 0.45 }, G);
  if (o.beard) {
    el('path', { d: 'M -118 8 C -114 70 -92 130 -52 172 C -32 204 -12 228 0 236 C 12 228 32 204 52 172 C 92 130 114 70 118 8 C 102 52 82 68 60 64 C 40 60 20 62 0 66 C -20 62 -40 60 -60 64 C -82 68 -102 52 -118 8 Z', fill: o.beard, stroke: LINE, 'stroke-width': 5 }, G);
    for (let i = 0; i < 9; i++) {
      const x = -70 + i * 17.5;
      el('path', { d: `M ${x} ${90 + Math.abs(x) * 0.2} q ${x * 0.05} 40 ${x * 0.12} ${80 - Math.abs(x) * 0.5}`, fill: 'none', stroke: i % 3 === 0 ? '#8A7A6A' : '#5A4330', 'stroke-width': 3, opacity: 0.8 }, G);
    }
    el('path', { d: 'M -46 60 C -30 46 -8 48 0 55 C 8 48 30 46 46 60 C 30 72 12 66 0 71 C -12 66 -30 72 -46 60 Z', fill: o.beard, stroke: LINE, 'stroke-width': 4 }, G);
    el('path', { d: 'M -20 80 Q 0 86 20 80', fill: 'none', stroke: LINE, 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
  } else {
    el('path', { d: o.mouth === 'set' ? 'M -32 82 Q 0 76 32 82' : 'M -30 80 Q 0 74 30 80', fill: 'none', stroke: LINE, 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
    el('path', { d: 'M -16 96 Q 0 101 16 96', fill: 'none', stroke: LINE, 'stroke-width': 3, opacity: 0.5 }, G);
    el('path', { d: 'M -14 136 Q 0 144 14 136', fill: 'none', stroke: LINE, 'stroke-width': 3, opacity: 0.35 }, G);
  }
  if (o.hair) for (const sx of [-1, 1]) el('path', { d: `M ${100 * sx} -96 C ${130 * sx} -90 ${136 * sx} -40 ${120 * sx} -26 C ${126 * sx} -60 ${112 * sx} -80 ${96 * sx} -84 Z`, fill: o.hair, stroke: LINE, 'stroke-width': 4 }, G);
  return G;
}

/** Elmo coríntio levantado na testa, com crista opcional. Coordenadas do rosto. */
function helmet(G, o) {
  if (o.crest) {
    el('path', { d: 'M -150 -232 C -150 -420 150 -420 162 -232 C 120 -282 -110 -282 -150 -232 Z', fill: '#3B2518', stroke: LINE, 'stroke-width': 6 }, G);
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * (0.08 + 0.84 * (i / 13));
      el('path', { d: `M ${-Math.cos(a) * 120} ${-260 - Math.sin(a) * 90} q ${-Math.cos(a) * 20} ${-Math.sin(a) * 30} ${-Math.cos(a) * 34} ${-Math.sin(a) * 58}`, fill: 'none', stroke: '#6B4A33', 'stroke-width': 4, 'stroke-linecap': 'round' }, G);
    }
    el('rect', { x: -14, y: -282, width: 28, height: 40, fill: '#7A5426', stroke: LINE, 'stroke-width': 5 }, G);
  }
  el('path', { d: 'M -134 -88 C -146 -200 -72 -268 0 -268 C 72 -268 146 -200 134 -88 C 62 -112 -62 -112 -134 -88 Z', fill: 'url(#bronze)', stroke: LINE, 'stroke-width': 7 }, G);
  el('path', { d: 'M -96 -150 C -90 -220 -40 -250 0 -252', fill: 'none', stroke: '#F3D592', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.7 }, G);
  // a frente do elmo, levantada: olhos vazados e protetor de nariz
  el('path', { d: 'M -116 -140 C -104 -214 104 -214 116 -140 C 118 -120 110 -104 102 -98 L -102 -98 C -110 -104 -118 -120 -116 -140 Z', fill: '#A77836', stroke: LINE, 'stroke-width': 6 }, G);
  for (const sx of [-1, 1]) el('path', { d: `M ${80 * sx} -142 Q ${48 * sx} -166 ${18 * sx} -146 Q ${40 * sx} -124 ${80 * sx} -142 Z`, fill: '#1A120C' }, G);
  el('path', { d: 'M -11 -150 L 11 -150 L 8 -98 L -8 -98 Z', fill: '#8A6230', stroke: LINE, 'stroke-width': 4 }, G);
}

function caption(parent, y, parts) {
  const t = el('text', { x: 540, y, 'text-anchor': 'middle', 'font-family': 'Alegreya Sans', 'font-weight': 800, 'font-size': 82, fill: '#F6EDD8', stroke: LINE, 'stroke-width': 16, 'stroke-linejoin': 'round', 'paint-order': 'stroke', style: 'white-space:pre', 'word-spacing': 16 }, parent);
  parts.forEach(([txt, hl], i) => { const s = el('tspan', hl ? { fill: '#E0A93C' } : {}, t); s.textContent = (i ? ' ' : '') + txt; });
  return t;
}

/* ---------- quadro A: a porta ao amanhecer ---------- */
function frameDoor() {
  const g = el('g', {}, stage);
  el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#22160E' }, g);
  for (let i = 0; i < 7; i++) el('line', { x1: 0, y1: 300 + i * 26, x2: 1080, y2: 300 + i * 26, stroke: '#2C1D13', 'stroke-width': 10 }, g);
  el('rect', { x: 300, y: 500, width: 480, height: 1000, fill: 'url(#dawn)' }, g);
  el('path', { d: 'M 300 1170 L 380 1120 L 470 1150 L 560 1090 L 650 1140 L 780 1110 L 780 1500 L 300 1500 Z', fill: '#C4663A', opacity: 0.55 }, g);
  el('path', { d: 'M 300 1260 L 430 1230 L 560 1250 L 680 1220 L 780 1240 L 780 1500 L 300 1500 Z', fill: '#8E4A2C', opacity: 0.6 }, g);
  el('path', { d: 'M 300 1500 L 780 1500 L 1080 1920 L 0 1920 Z', fill: 'url(#spill)' }, g);
  el('rect', { x: 280, y: 480, width: 520, height: 24, fill: '#3A2618', stroke: LINE, 'stroke-width': 6 }, g);
  el('rect', { x: 276, y: 480, width: 26, height: 1030, fill: '#3A2618', stroke: LINE, 'stroke-width': 6 }, g);
  el('rect', { x: 778, y: 480, width: 26, height: 1030, fill: '#3A2618', stroke: LINE, 'stroke-width': 6 }, g);
  // o soldado na porta, em silhueta com luz por trás
  const sol = el('g', {}, g);
  const SIL = '#140D08';
  const solShapes = [
    ['path', { d: 'M 400 900 C 380 1050 380 1250 410 1420 L 690 1420 C 710 1250 705 1050 680 900 Z' }],
    ['path', { d: 'M 498 1160 L 484 1490 L 528 1494 L 536 1170 Z M 548 1170 L 556 1494 L 600 1490 L 586 1160 Z' }],
    ['path', { d: 'M 456 880 C 460 860 500 850 540 852 C 580 850 620 860 626 880 L 640 1090 L 444 1090 Z' }],
    ['path', { d: 'M 452 1080 L 632 1080 L 650 1180 L 434 1180 Z' }],
    ['ellipse', { cx: 541, cy: 790, rx: 54, ry: 64 }],
    ['path', { d: 'M 482 784 C 476 700 510 670 541 670 C 572 670 606 700 600 784 C 580 772 502 772 482 784 Z' }],
    ['path', { d: 'M 528 680 C 520 590 562 590 556 680 Z M 556 640 C 610 650 640 700 646 760 C 620 712 590 680 556 668 Z' }],
    ['circle', { cx: 440, cy: 1020, r: 128 }],
    ['path', { d: 'M 628 900 L 672 1010 L 700 960 L 712 972 L 680 1040 L 616 930 Z' }],
    ['rect', { x: 696, y: 420, width: 10, height: 1090 }],
    ['path', { d: 'M 701 360 L 716 430 L 701 450 L 686 430 Z' }],
  ];
  const halo = el('g', { filter: 'url(#glow)', opacity: 0.85 }, sol);
  for (const [tag, at] of solShapes) el(tag, Object.assign({ fill: '#F3B66A' }, at), halo);
  for (const [tag, at] of solShapes) el(tag, Object.assign({ fill: SIL, stroke: '#F0A85A', 'stroke-width': 3 }, at), sol);
  // mãe e filho em primeiro plano
  const fam = el('g', {}, g);
  const famShapes = [
    ['path', { d: 'M 360 1560 C 380 1500 420 1478 462 1484 C 512 1492 540 1550 544 1640 L 548 1920 L 350 1920 C 346 1760 344 1640 360 1560 Z' }],
    ['ellipse', { cx: 446, cy: 1408, rx: 54, ry: 62 }],
    ['path', { d: 'M 30 1920 C 30 1720 70 1560 160 1478 C 220 1426 300 1424 344 1462 C 380 1494 410 1540 430 1590 C 400 1600 380 1610 372 1640 C 352 1600 320 1560 280 1556 C 300 1640 310 1780 300 1920 Z' }],
    ['ellipse', { cx: 268, cy: 1376, rx: 64, ry: 76, transform: 'rotate(18 268 1376)' }],
    ['circle', { cx: 206, cy: 1318, r: 38 }],
  ];
  for (const [tag, at] of famShapes) el(tag, Object.assign({ fill: '#0C0705', stroke: '#E9A25B', 'stroke-width': 4 }, at), fam);
  eraCard(g, 'ESPARTA · c. 500 a.C.').update(1, 0);
  caption(g, 1250, [['VEM TE', false], ['BUSCAR.', false]]);
  return g;
}

/* ---------- quadro B: Leônidas ---------- */
function frameLeonidas() {
  const g = el('g', {}, stage);
  el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#sunset)' }, g);
  el('circle', { cx: 260, cy: 900, r: 170, fill: '#F6D79A', opacity: 0.7 }, g);
  el('path', { d: 'M -20 1060 L 120 900 L 260 980 L 420 820 L 600 960 L 760 860 L 900 950 L 1100 840 L 1100 1300 L -20 1300 Z', fill: '#9C5A3A' }, g);
  el('path', { d: 'M -20 1180 L 160 1060 L 330 1130 L 520 1030 L 700 1120 L 880 1040 L 1100 1100 L 1100 1400 L -20 1400 Z', fill: '#6E3A26' }, g);
  // o exército ao longe: lanças e escudos numa crista
  for (let i = 0; i < 46; i++) {
    const x = 20 + i * 23, y = 1146 - Math.sin(i * 0.4) * 8;
    el('line', { x1: x, y1: y, x2: x + 2, y2: y - 70, stroke: '#3E2418', 'stroke-width': 3 }, g);
    el('circle', { cx: x, cy: y + 4, r: 9, fill: '#3E2418' }, g);
  }
  el('rect', { x: -20, y: 1240, width: 1120, height: 700, fill: '#3E2418' }, g);
  // lança, capa, couraça
  el('rect', { x: 846, y: 300, width: 14, height: 1640, fill: '#4A3020', stroke: LINE, 'stroke-width': 4 }, g);
  el('path', { d: 'M 853 210 L 878 300 L 853 330 L 828 300 Z', fill: '#B9B3A2', stroke: LINE, 'stroke-width': 5 }, g);
  el('path', { d: 'M 250 1300 C 270 1180 360 1140 430 1130 L 520 1150 L 360 1920 L 200 1920 Z', fill: 'url(#cloak)', stroke: LINE, 'stroke-width': 7 }, g);
  el('path', { d: 'M 290 1920 C 300 1500 360 1260 470 1170 C 500 1150 580 1150 610 1170 C 720 1260 780 1500 790 1920 Z', fill: 'url(#bronze)', stroke: LINE, 'stroke-width': 8 }, g);
  el('path', { d: 'M 545 1160 C 600 1160 640 1200 680 1300 C 730 1450 760 1680 770 1920 L 560 1920 C 570 1700 560 1400 545 1160 Z', fill: '#000000', opacity: 0.22 }, g);
  el('path', { d: 'M 430 1330 C 470 1370 520 1370 540 1350 C 560 1370 610 1370 650 1330 M 540 1350 L 540 1560 M 440 1500 C 480 1540 600 1540 640 1500', fill: 'none', stroke: '#5A3A18', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M 360 1200 C 300 1260 270 1400 280 1600', fill: 'none', stroke: '#F3D592', 'stroke-width': 8, opacity: 0.6, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M 250 1300 C 300 1220 380 1170 450 1160 L 470 1200 C 400 1210 330 1260 290 1340 Z', fill: '#7A2418', stroke: LINE, 'stroke-width': 6 }, g);
  const F = face(g, { cx: 540, cy: 900, s: 1.2, skin: '#D9A07A', shade: '#A86E4C', beard: '#3A281C', age: true, brow: 'stern', lightFrom: 'left' });
  helmet(F, { crest: true });
  // rótulo com seta
  const lab = el('g', { transform: 'rotate(-4 260 470)' }, g);
  const t1 = el('text', { x: 250, y: 470, 'text-anchor': 'middle', 'font-family': 'Alegreya Sans', 'font-weight': 800, 'font-size': 92, fill: '#F6EDD8', stroke: LINE, 'stroke-width': 14, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, lab);
  t1.textContent = 'LEÔNIDAS';
  const t2 = el('text', { x: 250, y: 530, 'text-anchor': 'middle', 'font-family': 'Alegreya Sans', 'font-weight': 800, 'font-size': 40, fill: '#F6EDD8', stroke: LINE, 'stroke-width': 10, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, lab);
  t2.textContent = 'o rei que vai te escolher';
  el('path', { d: 'M 340 560 C 380 620 400 650 430 680', fill: 'none', stroke: LINE, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M 340 560 C 380 620 400 650 430 680', fill: 'none', stroke: '#F6EDD8', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  el('path', { d: 'M 448 700 L 404 690 L 438 654 Z', fill: '#F6EDD8', stroke: LINE, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  caption(g, 1400, [['TREZENTOS', true], ['HOMENS.', false]]);
  return g;
}

/* ---------- quadro C: o close final ---------- */
function frameFinal() {
  const g = el('g', {}, stage);
  el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#war)' }, g);
  el('path', { d: 'M -20 1180 L 140 1040 L 330 1120 L 520 980 L 720 1110 L 900 1010 L 1100 1090 L 1100 1500 L -20 1500 Z', fill: '#5A2E22' }, g);
  // a chuva de flechas
  for (let i = 0; i < 60; i++) {
    const x = (i * 97) % 1180 - 40, y = 80 + ((i * 53) % 900);
    const len = 70 + (i % 4) * 16;
    const op = 0.35 + (i % 3) * 0.2;
    el('path', { d: `M ${x} ${y} l ${-len} ${len * 0.42} M ${x} ${y} l -14 -3 M ${x} ${y} l -8 9`, fill: 'none', stroke: '#1A120C', 'stroke-width': 3 + (i % 3), 'stroke-linecap': 'round', opacity: op }, g);
  }
  el('rect', { x: 180, y: 250, width: 12, height: 1700, fill: '#4A3020', stroke: LINE, 'stroke-width': 4, transform: 'rotate(-8 186 1100)' }, g);
  el('path', { d: 'M 120 1300 C 160 1150 300 1100 400 1090 L 690 1090 C 790 1100 930 1150 980 1300 L 1060 1920 L 40 1920 Z', fill: 'url(#cloak)', stroke: LINE, 'stroke-width': 8 }, g);
  el('path', { d: 'M 220 1500 C 240 1700 260 1820 250 1920 M 860 1500 C 840 1700 830 1820 840 1920', fill: 'none', stroke: '#4A120A', 'stroke-width': 8, opacity: 0.7 }, g);
  el('path', { d: 'M 330 1920 C 340 1500 400 1260 480 1170 C 510 1150 570 1150 600 1170 C 680 1260 740 1500 750 1920 Z', fill: 'url(#bronze)', stroke: LINE, 'stroke-width': 8 }, g);
  el('path', { d: 'M 545 1160 C 490 1160 450 1200 420 1300 C 380 1450 345 1680 335 1920 L 520 1920 C 515 1700 530 1400 545 1160 Z', fill: '#000000', opacity: 0.22 }, g);
  el('path', { d: 'M 450 1340 C 490 1380 530 1380 545 1360 C 560 1380 600 1380 640 1340 M 545 1360 L 545 1600', fill: 'none', stroke: '#5A3A18', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const F = face(g, { cx: 545, cy: 880, s: 1.25, skin: '#D8A27C', shade: '#A26A48', stubble: true, hair: '#2B1D14', brow: 'determined', mouth: 'set', lightFrom: 'right' });
  helmet(F, {});
  // escudo em primeiro plano (sem a letra lambda: anacrônica em 480 a.C.)
  const sh = el('g', {}, g);
  el('circle', { cx: 190, cy: 1700, r: 330, fill: 'url(#bronze)', stroke: LINE, 'stroke-width': 10 }, sh);
  el('circle', { cx: 190, cy: 1700, r: 280, fill: 'none', stroke: '#5A3A18', 'stroke-width': 8 }, sh);
  el('path', { d: 'M 30 1520 C 90 1440 190 1410 300 1430', fill: 'none', stroke: '#F3D592', 'stroke-width': 12, opacity: 0.55, 'stroke-linecap': 'round' }, sh);
  for (const [a, b, c, d] of [[120, 1600, 210, 1640], [260, 1760, 330, 1730], [90, 1820, 150, 1860]]) el('line', { x1: a, y1: b, x2: c, y2: d, stroke: '#5A3A18', 'stroke-width': 4, opacity: 0.7 }, sh);
  caption(g, 1400, [['VOCÊ', false], ['FICARIA?', false]]);
  return g;
}

const frames = [frameDoor(), frameLeonidas(), frameFinal()];
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#vig)' }, stage);
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#000000', filter: 'url(#grain)', opacity: 0.12, style: 'mix-blend-mode:multiply' }, stage);

window.SCENE = { duration: 3, width: 1080, height: 1920 };
window.renderFrame = function (t) {
  const k = Math.min(2, Math.floor(t));
  frames.forEach((f, i) => f.setAttribute('display', i === k ? 'inline' : 'none'));
};
