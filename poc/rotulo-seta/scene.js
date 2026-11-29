/*
 * Demonstração do rótulo com seta (arrowLabel, em lib/paper.js), 7,2 s:
 *   0–3,6 s  tema 'tinta' no estilo em produção (stickman sépia sobre papel);
 *   3,6–7,2 s tema 'contorno' sobre uma cena colorida (estilo detalhado em avaliação).
 */
const DURATION = 7.2;
const CUT = 3.6;
const stage = document.getElementById('stage');
const defs = el('defs', {}, stage);

/* ---------- plano A: papel ---------- */
const shotA = el('g', {}, stage);
paperBackground(shotA, defs);
const boil = inkBoil(defs);
const inkA = el('g', { filter: 'url(#boil)' }, shotA);
groundLine(inkA, 1500, 4);
const hero = makeStick(inkA, { helmet: true, spear: true, red: 'cloak' });
const king = makeStick(inkA, { helmet: true, crest: true, spear: true, beard: true });
const labYou = arrowLabel(shotA, { text: 'você', sub: 'hoplita, *480 a.C.*', x: 300, y: 640, size: 104, target: [360, 960], bend: 0.25 });
const labKing = arrowLabel(shotA, { text: 'Leônidas', sub: 'seu rei', x: 720, y: 480, size: 76, tilt: 3, target: [770, 880], bend: -0.25 });
paperGrainOverlay(shotA);

/* ---------- plano B: cena colorida ---------- */
const shotB = el('g', {}, stage);
{
  const sky = el('linearGradient', { id: 'dusk', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  for (const [o, c] of [[0, '#3A2A3E'], [0.45, '#B4603C'], [0.75, '#E9A25B'], [1, '#F3C98A']]) el('stop', { offset: o, 'stop-color': c }, sky);
  const vig = el('radialGradient', { id: 'vigB', cx: 0.5, cy: 0.5, r: 0.75 }, defs);
  el('stop', { offset: 0.6, 'stop-color': '#000000', 'stop-opacity': 0 }, vig);
  el('stop', { offset: 1, 'stop-color': '#000000', 'stop-opacity': 0.5 }, vig);
}
const L = '#1A120C';
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#dusk)' }, shotB);
// mar à direita, montanha à esquerda, a passagem estreita no meio
el('path', { d: 'M 420 1180 L 1080 1120 L 1080 1920 L 700 1920 Z', fill: '#2E4A5A' }, shotB);
el('path', { d: 'M 560 1240 L 1080 1200 M 640 1330 L 1080 1300 M 720 1450 L 1080 1420', stroke: '#6F8E98', 'stroke-width': 5, opacity: 0.5, 'stroke-linecap': 'round' }, shotB);
el('path', { d: 'M 0 1920 L 0 560 L 170 470 L 300 610 L 430 760 L 470 1000 L 520 1250 L 600 1920 Z', fill: '#3A2420', stroke: L, 'stroke-width': 8, 'stroke-linejoin': 'round' }, shotB);
el('path', { d: 'M 170 470 L 230 700 L 330 820 L 380 1050', fill: 'none', stroke: '#5C3A2C', 'stroke-width': 10, 'stroke-linecap': 'round' }, shotB);
el('path', { d: 'M 520 1250 L 420 1180 L 640 1160 L 700 1920 L 600 1920 Z', fill: '#8A6A4A', stroke: L, 'stroke-width': 6, 'stroke-linejoin': 'round' }, shotB);
// fileira de silhuetas na passagem; uma delas (você) de capa vermelha
const figs = el('g', {}, shotB);
const fig = (x, y, s, red) => {
  const f = el('g', { transform: `translate(${x},${y}) scale(${s})` }, figs);
  if (red) el('path', { d: 'M -12 -72 L 12 -72 L 34 -4 L -34 -4 Z', fill: '#B0341F', stroke: L, 'stroke-width': 4, 'stroke-linejoin': 'round' }, f);
  el('rect', { x: -10, y: -72, width: 20, height: 56, rx: 8, fill: L }, f);
  el('circle', { cx: 0, cy: -86, r: 12, fill: L }, f);
  el('line', { x1: 14, y1: -120, x2: 14, y2: 0, stroke: L, 'stroke-width': 4 }, f);
  el('rect', { x: -5, y: -18, width: 4, height: 18, fill: L }, f);
  el('rect', { x: 2, y: -18, width: 4, height: 18, fill: L }, f);
};
for (let i = 6; i >= 0; i--) fig(445 + i * 44, 1235 - i * 9, 1.5 - i * 0.12, i === 2);
el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#vigB)' }, shotB);
const labPass = arrowLabel(shotB, { theme: 'contorno', text: 'Termópilas', sub: 'o desfiladeiro, *480 a.C.*', x: 700, y: 640, size: 96, tilt: -2, target: [600, 1090], bend: 0.3 });
const labYouB = arrowLabel(shotB, { theme: 'contorno', text: 'você', x: 860, y: 1560, size: 92, tilt: 4, target: [540, 1180], bend: 0.35 });

const standing = { legF: [5, 5], legB: [-5, -5], armF: [12, 18], armB: [-12, -18] };

window.SCENE = { duration: DURATION, width: 1080, height: 1920 };
window.renderFrame = function (t) {
  const a = t < CUT;
  shotA.setAttribute('display', a ? 'inline' : 'none');
  shotB.setAttribute('display', a ? 'none' : 'inline');
  if (a) {
    boil.set(t);
    poseStick(hero, Object.assign({}, standing, { x: 360, y: 1500, s: 1.2, t, spearA: 180, armF: [40, 70], lx: t > 1.9 ? 6 : 0 }));
    poseStick(king, Object.assign({}, standing, { x: 770, y: 1500, s: 1.25, t, flip: true, spearA: 180, armF: [40, 70], brows: 'angry' }));
    labYou.update(t, 0.4, 3.2);
    labKing.update(t, 1.6, 3.2);
  } else {
    const tl = t - CUT;
    labPass.update(tl, 0.3);
    labYouB.update(tl, 1.7);
  }
};
