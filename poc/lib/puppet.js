/*
 * Utilitários de animação e o protagonista do canal "Na Pele da História".
 *
 * O personagem é um boneco vetorial (SVG) com partes separadas: pernas, corpo,
 * braços, cabeça, olhos, sobrancelhas, boca e o cachecol vermelho que aparece
 * em todas as épocas. Cada quadro do vídeo chama `poseCharacter` com a pose
 * daquele instante, então o personagem é sempre o mesmo desenho: não há
 * variação de rosto entre cenas, que é a falha típica de vídeo gerado por IA.
 *
 * Tudo é determinístico: dado o tempo t, o quadro é sempre igual.
 */
const NS = 'http://www.w3.org/2000/svg';
const INK = '#2B1E14';
const SKIN = '#EBC199';
const SCARF = '#7A2418';

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  if (attrs) for (const k of Object.keys(attrs)) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
/** Progresso 0..1 de t dentro do intervalo [a, b]. */
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

/* Expressões: sobrancelhas e boca, em coordenadas da cabeça. */
const BROWS = {
  neutral: ['M -72 -170 Q -46 -180 -22 -172', 'M 22 -172 Q 46 -180 72 -170'],
  worried: ['M -72 -158 Q -46 -164 -24 -184', 'M 24 -184 Q 46 -164 72 -158'],
};
const MOUTHS = {
  neutral: { d: 'M -24 -60 Q 0 -54 24 -60', fill: 'none' },
  worried: { d: 'M -26 -54 Q 0 -70 26 -54', fill: 'none' },
  open: { d: 'M -16 -66 Q 0 -78 16 -66 Q 0 -42 -16 -66 Z', fill: INK },
};

function makeArm(parent, sx, sy, sleeve) {
  const g = el('g', { transform: `translate(${sx},${sy})` }, parent);
  const rot = el('g', {}, g);
  el('rect', { x: -19, y: -8, width: 38, height: 152, rx: 19, fill: sleeve, stroke: INK, 'stroke-width': 7 }, rot);
  el('circle', { cx: 0, cy: 156, r: 25, fill: SKIN, stroke: INK, 'stroke-width': 7 }, rot);
  return rot;
}

/**
 * Cria o protagonista dentro de `parent`. A origem (0,0) fica entre os pés;
 * a 1x ele tem cerca de 585 px de altura.
 * outfit: cores da roupa da época (túnica, manga, calça).
 */
function makeCharacter(parent, outfit) {
  const o = Object.assign({ tunic: '#6E5A3A', sleeve: '#5E4C30', hose: '#4B3B2B' }, outfit || {});
  const root = el('g', {}, parent);
  const sw = 7;
  const body = el('g', {}, root);

  // pernas e sapatos
  el('rect', { x: -48, y: -118, width: 34, height: 118, rx: 14, fill: o.hose, stroke: INK, 'stroke-width': sw }, body);
  el('rect', { x: 14, y: -118, width: 34, height: 118, rx: 14, fill: o.hose, stroke: INK, 'stroke-width': sw }, body);
  el('ellipse', { cx: -38, cy: -4, rx: 36, ry: 15, fill: INK }, body);
  el('ellipse', { cx: 38, cy: -4, rx: 36, ry: 15, fill: INK }, body);

  const upper = el('g', {}, body); // tudo acima da cintura "respira"
  const armBack = makeArm(upper, -92, -296, o.sleeve); // braço atrás do corpo

  // túnica, cinto e fivela
  el('path', {
    d: 'M -95 -300 Q -112 -200 -102 -112 Q -98 -88 -62 -86 L 62 -86 Q 98 -88 102 -112 Q 112 -200 95 -300 Q 60 -342 0 -342 Q -60 -342 -95 -300 Z',
    fill: o.tunic, stroke: INK, 'stroke-width': sw, 'stroke-linejoin': 'round',
  }, upper);
  el('rect', { x: -104, y: -178, width: 208, height: 20, fill: '#3A2A1A' }, upper);
  el('rect', { x: -15, y: -183, width: 30, height: 30, rx: 5, fill: '#B8862F', stroke: INK, 'stroke-width': 4 }, upper);

  // cachecol: a assinatura do personagem, igual em todas as épocas
  el('path', { d: 'M -102 -332 Q 0 -300 102 -332 L 106 -296 Q 0 -262 -106 -296 Z', fill: SCARF, stroke: INK, 'stroke-width': sw, 'stroke-linejoin': 'round' }, upper);
  const tailA = el('path', { fill: SCARF, stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, upper);
  const tailB = el('path', { fill: '#5E1A10', stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, upper);
  el('circle', { cx: 58, cy: -298, r: 22, fill: SCARF, stroke: INK, 'stroke-width': sw }, upper);

  // cabeça
  const head = el('g', {}, upper);
  const headInner = el('g', { transform: 'translate(0,-336)' }, head);
  el('ellipse', { cx: -118, cy: -112, rx: 18, ry: 26, fill: SKIN, stroke: INK, 'stroke-width': sw }, headInner);
  el('ellipse', { cx: 118, cy: -112, rx: 18, ry: 26, fill: SKIN, stroke: INK, 'stroke-width': sw }, headInner);
  el('ellipse', { cx: 0, cy: -118, rx: 120, ry: 124, fill: SKIN, stroke: INK, 'stroke-width': sw }, headInner);
  el('path', {
    d: 'M -120 -140 Q -126 -252 0 -250 Q 126 -252 120 -140 Q 98 -186 62 -184 Q 72 -206 40 -200 Q 12 -216 -8 -196 Q -40 -216 -56 -190 Q -98 -196 -120 -140 Z',
    fill: '#3B2517', stroke: INK, 'stroke-width': sw, 'stroke-linejoin': 'round',
  }, headInner);
  el('circle', { cx: -70, cy: -86, r: 18, fill: '#D98C6B', opacity: 0.35 }, headInner);
  el('circle', { cx: 70, cy: -86, r: 18, fill: '#D98C6B', opacity: 0.35 }, headInner);
  const eyes = [];
  for (const ex of [-44, 44]) {
    const eg = el('g', { transform: `translate(${ex},-124)` }, headInner);
    const inner = el('g', {}, eg);
    el('ellipse', { cx: 0, cy: 0, rx: 13, ry: 18, fill: INK }, inner);
    el('circle', { cx: 4, cy: -6, r: 4.5, fill: '#FFFFFF' }, inner);
    eyes.push(inner);
  }
  const browL = el('path', { fill: 'none', stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round' }, headInner);
  const browR = el('path', { fill: 'none', stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round' }, headInner);
  el('path', { d: 'M -6 -102 Q 6 -90 -4 -80', fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, headInner);
  const mouth = el('path', { stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, headInner);

  const armFront = makeArm(upper, 92, -296, o.sleeve); // braço na frente do corpo

  return { root, upper, head, eyes, browL, browR, mouth, tailA, tailB, armBack, armFront };
}

/**
 * Aplica a pose de um instante.
 * p: { x, y, s, flip, t, armBack, armFront (graus), brows, mouth,
 *      blink (0 aberto .. 1 fechado), lookX, lookY, tilt (graus) }
 */
function poseCharacter(c, p) {
  const t = p.t || 0;
  const s = p.s || 1;
  const fx = p.flip ? -1 : 1;
  c.root.setAttribute('transform', `translate(${p.x},${p.y}) scale(${s * fx},${s})`);
  const breathe = 2.2 * Math.sin(t * 2 * Math.PI * 0.35);
  c.upper.setAttribute('transform', `translate(0,${breathe})`);
  c.head.setAttribute('transform', `rotate(${p.tilt || 0} 0 -330)`);
  c.armBack.setAttribute('transform', `rotate(${p.armBack || 4})`);
  c.armFront.setAttribute('transform', `rotate(${p.armFront || -4})`);

  const b = BROWS[p.brows || 'neutral'];
  c.browL.setAttribute('d', b[0]);
  c.browR.setAttribute('d', b[1]);
  const m = MOUTHS[p.mouth || 'neutral'];
  c.mouth.setAttribute('d', m.d);
  c.mouth.setAttribute('fill', m.fill);

  const open = 1 - clamp(p.blink || 0, 0, 0.92);
  for (const e of c.eyes) e.setAttribute('transform', `translate(${p.lookX || 0},${p.lookY || 0}) scale(1,${open})`);

  // pontas do cachecol balançando
  const w1 = 9 * Math.sin(t * 2 * Math.PI * 0.8);
  const w2 = 15 * Math.sin(t * 2 * Math.PI * 0.8 - 0.9);
  c.tailA.setAttribute('d', `M 46 -294 Q ${74 + w1} -232 ${64 + w2} -156 L ${92 + w2} -162 Q ${96 + w1} -236 70 -300 Z`);
  c.tailB.setAttribute('d', `M 60 -290 Q ${96 + w1 * 0.7} -244 ${100 + w2 * 0.8} -186 L ${124 + w2 * 0.8} -194 Q ${116 + w1 * 0.7} -250 78 -296 Z`);
}

/** Piscada natural: fecha e abre em ~0,16 s em torno de cada instante da lista. */
function blinkAt(t, times) {
  let v = 0;
  for (const bt of times) {
    const d = Math.abs(t - bt);
    if (d < 0.08) v = Math.max(v, 1 - d / 0.08);
  }
  return v;
}
