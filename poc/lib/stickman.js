/*
 * Stickman em tinta sépia: o elenco do canal.
 *
 * Cada personagem é desenhado só com linhas e círculos, então dá para
 * animar de verdade (andar, agachar, apontar, segurar escudo) apenas
 * mudando ângulos. Convenção de ângulos: 0° aponta para baixo e valores
 * positivos apontam para a frente (+x). Os ângulos são absolutos: o do
 * antebraço não soma o do braço.
 *
 * Regra da marca: só o protagonista usa vermelho (faixa na infância,
 * capa quando adulto).
 * Depende de puppet.js (el, clamp, lerp, ease, seg, INK).
 */
const PAPER = '#F1E6CC';
const PAPER2 = '#D8C6A0';
const RED = '#8E2A1C';
const BRONZE = '#7A6040';
const D2R = Math.PI / 180;

const fx = (n) => n.toFixed(1);
const off = (o, len, a) => [o[0] + len * Math.sin(a * D2R), o[1] + len * Math.cos(a * D2R)];

const STICK_BROWS = {
  neutral: ['M -26 -22 L -9 -23', 'M 9 -23 L 26 -22'],
  worried: ['M -27 -19 L -9 -29', 'M 9 -29 L 27 -19'],
  angry: ['M -27 -30 L -9 -19', 'M 9 -19 L 27 -30'],
  up: ['M -26 -30 Q -17 -37 -8 -30', 'M 8 -30 Q 17 -37 26 -30'],
};
const STICK_MOUTHS = {
  neutral: ['M -10 22 L 10 22', 'none'],
  smile: ['M -15 17 Q 0 31 15 17', 'none'],
  frown: ['M -14 27 Q 0 16 14 27', 'none'],
  open: ['M -9 17 Q 0 9 9 17 Q 10 32 0 32 Q -10 32 -9 17 Z', INK],
  grit: ['M -15 18 L 15 18 L 15 28 L -15 28 Z M -5 18 L -5 28 M 5 18 L 5 28', PAPER],
};

/**
 * o: { kid, red: 'band'|'cloak'|'none', helmet, crest, hat: 'persian'|'hood',
 *      hair: 'tuft'|'bun', beard, dress, robe, shield, spear, stick }
 */
function makeStick(parent, opts) {
  const o = Object.assign({ kid: false, red: 'none', hair: 'tuft' }, opts || {});
  const d = o.kid
    ? { r: 50, torso: 92, thigh: 52, shin: 50, ua: 50, fa: 46, lw: 8 }
    : { r: 52, torso: 150, thigh: 82, shin: 80, ua: 72, fa: 66, lw: 9 };
  const root = el('g', {}, parent);
  const limb = { fill: 'none', stroke: INK, 'stroke-width': d.lw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  const n = { o, d, root };
  n.cloak = o.red === 'cloak' ? el('path', { fill: RED, stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, root) : null;
  n.band = o.red === 'band' ? el('path', { fill: RED, stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, root) : null;
  n.spear = o.spear ? el('g', {}, root) : null;
  if (n.spear) {
    n.spearShaft = el('line', { stroke: '#5A4632', 'stroke-width': 7, 'stroke-linecap': 'round' }, n.spear);
    n.spearTip = el('path', { fill: PAPER2, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, n.spear);
  }
  n.armB = el('path', limb, root);
  n.handB = el('circle', { r: o.kid ? 9 : 10, fill: PAPER, stroke: INK, 'stroke-width': 5 }, root);
  n.legB = el('path', limb, root);
  n.legF = el('path', limb, root);
  n.footB = el('ellipse', { rx: 17, ry: 7, fill: INK }, root);
  n.footF = el('ellipse', { rx: 17, ry: 7, fill: INK }, root);
  n.robe = o.dress || o.robe ? el('path', { fill: o.dress ? PAPER2 : '#E2D3B2', stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, root) : null;
  n.torso = el('path', limb, root);

  // cabeça
  n.head = el('g', {}, root);
  const r = d.r;
  if (o.hat === 'hood') el('path', { d: `M ${-r * 1.18} ${r * 0.75} Q ${-r * 1.4} ${-r * 1.2} 0 ${-r * 1.5} Q ${r * 1.4} ${-r * 1.2} ${r * 1.18} ${r * 0.75} Z`, fill: '#4A3A2A', stroke: INK, 'stroke-width': 6 }, n.head);
  if (o.hair === 'bun') el('circle', { cx: -r * 0.78, cy: -r * 0.55, r: r * 0.4, fill: INK }, n.head);
  el('circle', { cx: 0, cy: 0, r, fill: PAPER, stroke: INK, 'stroke-width': d.lw }, n.head);
  if (o.hair === 'tuft' && !o.helmet && !o.hat) el('path', { d: `M -10 ${-r + 3} L -17 ${-r - 14} M 0 ${-r} L 0 ${-r - 17} M 10 ${-r + 3} L 17 ${-r - 13}`, stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, n.head);
  if (o.hair === 'bun') el('path', { d: `M ${-r * 0.95} ${-r * 0.2} Q ${-r * 0.7} ${-r * 1.05} ${r * 0.3} ${-r * 0.98} Q ${r * 0.9} ${-r * 0.8} ${r * 0.96} ${-r * 0.15} Q ${r * 0.4} ${-r * 0.75} ${-r * 0.95} ${-r * 0.2} Z`, fill: INK }, n.head);
  if (o.beard) el('path', { d: `M ${-r * 0.72} ${r * 0.42} Q 0 ${r * 1.45} ${r * 0.72} ${r * 0.42} Q 0 ${r * 0.8} ${-r * 0.72} ${r * 0.42} Z`, fill: '#3B2A1C', stroke: INK, 'stroke-width': 4 }, n.head);
  n.eyes = [-17, 17].map(() => el('ellipse', { rx: 6, ry: 8, fill: INK }, n.head));
  n.browL = el('path', { fill: 'none', stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }, n.head);
  n.browR = el('path', { fill: 'none', stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }, n.head);
  n.mouth = el('path', { stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, n.head);
  if (o.helmet) {
    // elmo coríntio levantado na testa: deixa o rosto à vista
    if (o.crest) el('path', { d: `M ${-r * 0.95} ${-r * 1.05} Q 0 ${-r * 2.05} ${r * 0.95} ${-r * 1.05} Q 0 ${-r * 1.35} ${-r * 0.95} ${-r * 1.05} Z`, fill: '#3B2A1C', stroke: INK, 'stroke-width': 5 }, n.head);
    el('path', { d: `M ${-r * 1.04} ${-r * 0.42} Q ${-r * 1.12} ${-r * 1.32} 0 ${-r * 1.3} Q ${r * 1.12} ${-r * 1.32} ${r * 1.04} ${-r * 0.42} L ${r * 0.55} ${-r * 0.58} L ${-r * 0.55} ${-r * 0.58} Z`, fill: BRONZE, stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, n.head);
  }
  if (o.hat === 'persian') el('path', { d: `M ${-r * 0.98} ${-r * 0.3} Q ${-r * 1.05} ${-r * 1.35} ${r * 0.15} ${-r * 1.65} Q ${r * 0.55} ${-r * 1.5} ${r * 0.3} ${-r * 1.2} Q ${r * 1.05} ${-r * 1.0} ${r * 0.98} ${-r * 0.3} Q 0 ${-r * 0.6} ${-r * 0.98} ${-r * 0.3} Z`, fill: PAPER2, stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, n.head);

  if (o.stick) n.stick = el('line', { stroke: '#5A4632', 'stroke-width': 8, 'stroke-linecap': 'round' }, root);
  n.shield = o.shield ? el('g', {}, root) : null;
  if (n.shield) {
    el('circle', { r: 60, fill: PAPER2, stroke: INK, 'stroke-width': 7 }, n.shield);
    el('circle', { r: 46, fill: 'none', stroke: INK, 'stroke-width': 4 }, n.shield);
    el('circle', { r: 8, fill: INK }, n.shield);
  }
  n.armF = el('path', limb, root);
  n.handF = el('circle', { r: o.kid ? 9 : 10, fill: PAPER, stroke: INK, 'stroke-width': 5 }, root);
  return n;
}

/** Ciclo de caminhada. ph em radianos; devolve ângulos de pernas e braços. */
function walkPose(ph, amp) {
  const a = amp == null ? 26 : amp;
  const leg = (p) => { const a1 = a * Math.sin(p); return [a1, a1 - 34 * Math.max(0, Math.cos(p))]; };
  const arm = (p) => { const a1 = -0.8 * a * Math.sin(p); return [a1, a1 + 22]; };
  return { legF: leg(ph), legB: leg(ph + Math.PI), armF: arm(ph), armB: arm(ph + Math.PI) };
}

/**
 * p: { x, y, s, flip, t, lean, tilt, legF, legB, armF, armB, brows, mouth,
 *      lx, ly, blink, spearA, shieldOn, stickA, alpha }
 */
function poseStick(n, p) {
  const d = n.d, r = d.r, t = p.t || 0;
  const legF = p.legF || [6, 6], legB = p.legB || [-6, -6];
  const armF = p.armF || [12, 18], armB = p.armB || [-12, -18];
  const lean = p.lean || 0;
  // quadril na origem; depois tudo desce até o pé mais baixo tocar o chão (y = 0)
  const H = [0, 0];
  const kF = off(H, d.thigh, legF[0]), fF = off(kF, d.shin, legF[1]);
  const kB = off(H, d.thigh, legB[0]), fB = off(kB, d.shin, legB[1]);
  const dy = -Math.max(fF[1], fB[1]);
  const sh = (q) => [q[0], q[1] + dy];
  const up = [Math.sin(lean * D2R), -Math.cos(lean * D2R)];
  const hip = sh(H);
  const neck = [hip[0] + up[0] * d.torso, hip[1] + up[1] * d.torso];
  const shoulder = [hip[0] + up[0] * (d.torso - 12), hip[1] + up[1] * (d.torso - 12)];
  const headC = [neck[0] + up[0] * (r + 2), neck[1] + up[1] * (r + 2)];
  const eF = off(shoulder, d.ua, armF[0]), hF = off(eF, d.fa, armF[1]);
  const eB = off(shoulder, d.ua, armB[0]), hB = off(eB, d.fa, armB[1]);
  const KF = sh(kF), FF = sh(fF), KB = sh(kB), FB = sh(fB);

  const s = p.s || 1;
  n.root.setAttribute('transform', `translate(${fx(p.x)},${fx(p.y)}) scale(${s * (p.flip ? -1 : 1)},${s})`);
  n.root.setAttribute('opacity', p.alpha == null ? 1 : p.alpha);
  n.torso.setAttribute('d', `M ${fx(hip[0])} ${fx(hip[1])} L ${fx(neck[0])} ${fx(neck[1])}`);
  n.legF.setAttribute('d', `M ${fx(hip[0])} ${fx(hip[1])} L ${fx(KF[0])} ${fx(KF[1])} L ${fx(FF[0])} ${fx(FF[1])}`);
  n.legB.setAttribute('d', `M ${fx(hip[0])} ${fx(hip[1])} L ${fx(KB[0])} ${fx(KB[1])} L ${fx(FB[0])} ${fx(FB[1])}`);
  n.footF.setAttribute('cx', fx(FF[0] + 7)); n.footF.setAttribute('cy', fx(FF[1] - 2));
  n.footB.setAttribute('cx', fx(FB[0] + 7)); n.footB.setAttribute('cy', fx(FB[1] - 2));
  n.armF.setAttribute('d', `M ${fx(shoulder[0])} ${fx(shoulder[1])} L ${fx(eF[0])} ${fx(eF[1])} L ${fx(hF[0])} ${fx(hF[1])}`);
  n.armB.setAttribute('d', `M ${fx(shoulder[0])} ${fx(shoulder[1])} L ${fx(eB[0])} ${fx(eB[1])} L ${fx(hB[0])} ${fx(hB[1])}`);
  n.handF.setAttribute('cx', fx(hF[0])); n.handF.setAttribute('cy', fx(hF[1]));
  n.handB.setAttribute('cx', fx(hB[0])); n.handB.setAttribute('cy', fx(hB[1]));
  n.head.setAttribute('transform', `translate(${fx(headC[0])},${fx(headC[1])}) rotate(${p.tilt || 0})`);

  const lx = p.lx || 0, ly = p.ly || 0;
  const open = 1 - clamp(p.blink || 0, 0, 0.9);
  n.eyes.forEach((e, i) => {
    e.setAttribute('cx', (i ? 17 : -17) + lx);
    e.setAttribute('cy', -4 + ly);
    e.setAttribute('ry', 8 * open);
  });
  const b = STICK_BROWS[p.brows || 'neutral'];
  n.browL.setAttribute('d', b[0]); n.browR.setAttribute('d', b[1]);
  n.browL.setAttribute('transform', `translate(${lx * 0.6},${ly * 0.4})`);
  n.browR.setAttribute('transform', `translate(${lx * 0.6},${ly * 0.4})`);
  const m = STICK_MOUTHS[p.mouth || 'neutral'];
  n.mouth.setAttribute('d', m[0]); n.mouth.setAttribute('fill', m[1]);
  n.mouth.setAttribute('transform', `translate(${lx * 0.6},${ly * 0.3})`);

  const w1 = 10 * Math.sin(t * 5), w2 = 16 * Math.sin(t * 5 - 0.9);
  if (n.cloak) {
    const kneeY = Math.max(KF[1], KB[1]);
    n.cloak.setAttribute('d', `M ${fx(shoulder[0] + 6)} ${fx(shoulder[1] - 6)} Q ${fx(shoulder[0] - 60 - w1)} ${fx(shoulder[1] + 110)} ${fx(shoulder[0] - 78 - w2)} ${fx(kneeY + 26)} L ${fx(shoulder[0] - 14 - w2 * 0.4)} ${fx(kneeY + 36)} Q ${fx(shoulder[0] - 22)} ${fx(shoulder[1] + 90)} ${fx(shoulder[0] + 14)} ${fx(shoulder[1] + 6)} Z`);
  }
  if (n.band) {
    n.band.setAttribute('d', `M ${fx(shoulder[0] + 4)} ${fx(shoulder[1] - 4)} L ${fx(shoulder[0] - 36 - w1)} ${fx(shoulder[1] + 54)} L ${fx(shoulder[0] - 6)} ${fx(shoulder[1] + 40)} Z`);
  }
  if (n.robe) {
    const kneeY = Math.max(KF[1], KB[1]);
    const bot = n.o.dress ? kneeY + 50 : kneeY;
    n.robe.setAttribute('d', `M ${fx(shoulder[0] - 20)} ${fx(shoulder[1] + 4)} L ${fx(shoulder[0] + 20)} ${fx(shoulder[1] + 4)} L ${fx(hip[0] + 58)} ${fx(bot)} L ${fx(hip[0] - 58)} ${fx(bot)} Z`);
  }
  if (n.shield) {
    const on = p.shieldOn == null ? 1 : p.shieldOn;
    n.shield.setAttribute('transform', `translate(${fx(hF[0] + 10)},${fx(hF[1] - 30)})`);
    n.shield.setAttribute('opacity', on);
  }
  if (n.spear) {
    const a = (p.spearA == null ? 180 : p.spearA) * D2R;
    const dir = [Math.sin(a), Math.cos(a)];
    const back = [hB[0] - dir[0] * 110, hB[1] - dir[1] * 110];
    const tip = [hB[0] + dir[0] * 250, hB[1] + dir[1] * 250];
    n.spearShaft.setAttribute('x1', fx(back[0])); n.spearShaft.setAttribute('y1', fx(back[1]));
    n.spearShaft.setAttribute('x2', fx(tip[0])); n.spearShaft.setAttribute('y2', fx(tip[1]));
    const nx = -dir[1], ny = dir[0];
    const tip2 = [tip[0] + dir[0] * 40, tip[1] + dir[1] * 40];
    n.spearTip.setAttribute('d', `M ${fx(tip[0] + nx * 10)} ${fx(tip[1] + ny * 10)} L ${fx(tip2[0])} ${fx(tip2[1])} L ${fx(tip[0] - nx * 10)} ${fx(tip[1] - ny * 10)} Z`);
  }
  if (n.stick) {
    const a = (p.stickA == null ? 160 : p.stickA) * D2R;
    n.stick.setAttribute('x1', fx(hF[0])); n.stick.setAttribute('y1', fx(hF[1]));
    n.stick.setAttribute('x2', fx(hF[0] + Math.sin(a) * 130)); n.stick.setAttribute('y2', fx(hF[1] + Math.cos(a) * 130));
  }
}
