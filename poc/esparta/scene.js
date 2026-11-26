/*
 * Episódio 001 · "Esparta: com o escudo, ou sobre ele" (62 s).
 * Roteiro: roteiros/001-esparta-termopilas.md
 *
 * Stickman em tinta sépia sobre papel envelhecido; só o protagonista
 * usa vermelho. Batalha sem ferimentos: linha de escudos, setas e contadores.
 */
const DURATION = 62.0;
const stage = document.getElementById('stage');
const defs = el('defs', {}, stage);
{
  const sh = el('filter', { id: 'shadow', x: '-10%', y: '-20%', width: '120%', height: '150%' }, defs);
  el('feDropShadow', { dx: 0, dy: 10, stdDeviation: 8, 'flood-color': '#3B2A1C', 'flood-opacity': 0.35 }, sh);
}
paperBackground(stage, defs);
const boil = inkBoil(defs);
const ink = el('g', { filter: 'url(#boil)' }, stage);

const sticks = (parent, n, opts) => Array.from({ length: n }, (_, i) => makeStick(parent, typeof opts === 'function' ? opts(i) : opts));
// Cenário e personagens sobem 260 px para o rosto não ficar atrás da legenda (y = 1400).
const DY = -260;
const camZoom = (cam, tl, dur, z, cx, cy, dy) => {
  const k = 1 + z * ease(seg(tl, 0, dur));
  cam.setAttribute('transform', `translate(0,${dy == null ? DY : dy}) translate(${cx},${cy}) scale(${k.toFixed(4)}) translate(${-cx},${-cy})`);
};
const hatch = (parent, x1, y1, x2, y2, n, len) => {
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
    el('line', { x1: x, y1: y + 14, x2: x - len * 0.5, y2: y + 14 + len, stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.6 }, parent);
  }
};
const standing = { legF: [5, 5], legB: [-5, -5], armF: [12, 18], armB: [-12, -18] };
const soldier = { helmet: true, shield: true, spear: true };
const hero = { helmet: true, spear: true, red: 'cloak' };

/* 1 · Casa: hoje o Estado vem te buscar (0–6,7 s) */
function sHome() {
  const g = el('g'), cam = el('g', {}, g);
  el('path', { d: 'M 90 1500 L 90 930 L 740 930 L 740 1500', fill: '#E6D6B2', stroke: INK, 'stroke-width': 8, 'stroke-linejoin': 'round' }, cam);
  el('path', { d: 'M 55 945 L 415 815 L 775 945 Z', fill: '#C9AE84', stroke: INK, 'stroke-width': 8, 'stroke-linejoin': 'round' }, cam);
  hatch(cam, 120, 920, 400, 830, 8, 30);
  el('path', { d: 'M 300 1500 L 300 1230 L 440 1230 L 440 1500', fill: '#5A4632', stroke: INK, 'stroke-width': 8, 'stroke-linejoin': 'round' }, cam);
  el('rect', { x: 540, y: 1060, width: 110, height: 90, fill: '#5A4632', stroke: INK, 'stroke-width': 7 }, cam);
  groundLine(cam, 1500, 3);
  const mom = makeStick(cam, { hair: 'bun', dress: true });
  const kid = makeStick(cam, { kid: true, red: 'band' });
  const sol = makeStick(cam, soldier);
  const card = eraCard(g, 'ESPARTA · c. 500 a.C.');
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 6.7, 0.04, 420, 1250);
      const alarm = tl > 4.9;
      poseStick(mom, { x: 250, y: 1500, s: 1.15, t: tl, armF: [42, 62], armB: [-10, -16], brows: alarm ? 'worried' : 'neutral', mouth: alarm ? 'frown' : 'neutral', lx: tl > 4.5 ? 7 : 0, blink: blinkAt(tl, [1.6, 5.6]) });
      poseStick(kid, { x: 400, y: 1500, s: 1.25, t: tl, armB: [-25, -15], brows: alarm ? 'worried' : 'neutral', mouth: alarm ? 'frown' : 'smile', lx: tl > 4.5 ? 8 : 0, ly: tl > 4.5 ? -3 : 0, blink: blinkAt(tl, [2.4]) });
      const p = ease(seg(tl, 4.3, 5.9));
      const w = p > 0 && p < 1 ? walkPose(tl * 9, 22) : standing;
      poseStick(sol, Object.assign({}, w, { x: lerp(1380, 790, p), y: 1500, s: 1.2, t: tl, flip: true, spearA: 180, brows: 'angry', armF: [40, 70] }));
      card.update(tl, 0.2);
    },
  };
}

/* 2 · Agogê aos sete (6,7–11,4 s) */
function sAgoge() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1500, 7);
  const kids = sticks(cam, 4, (i) => ({ kid: true, red: i === 2 ? 'band' : 'none' }));
  const boss = makeStick(cam, { stick: true });
  const c7 = counter(g, 220, 600, 80, '7', 90);
  const label = inkText(g, 600, 640, 'AGOGÊ', 76, { 'letter-spacing': 8 });
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 4.7, 0.03, 540, 1300);
      kids.forEach((k, i) => {
        const w = walkPose(tl * 8 + i * 0.9, 24);
        poseStick(k, Object.assign({}, w, { x: 110 + i * 165 + tl * 26, y: 1500, s: 1.1, t: tl, brows: i === 2 ? 'worried' : 'neutral', mouth: 'neutral', lx: 6, blink: blinkAt(tl, [1 + i * 0.7]) }));
      });
      poseStick(boss, { x: 880, y: 1500, s: 1.1, t: tl, flip: true, armF: [60, 110], stickA: 200, brows: 'angry', mouth: 'neutral' });
      c7.update(tl, 2.55);
      const a = ease(seg(tl, 3.2, 3.6));
      label.setAttribute('opacity', a);
    },
  };
}

/* 3 · Descalço, uma capa por ano, comida de menos (11,4–16,1 s) */
function sCold() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1560, 9);
  el('path', { d: 'M 735 1560 Q 790 1615 845 1560 Z', fill: '#C9AE84', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, cam);
  el('circle', { cx: 790, cy: 1556, r: 9, fill: '#7A6040' }, cam);
  const kid = makeStick(cam, { kid: true, red: 'band', robe: true });
  const winds = [0, 1, 2, 3].map(() => el('path', { fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.55 }, cam));
  const growl = [0, 1, 2].map(() => el('path', { fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, cam));
  const label = inkText(g, 540, 630, '1 CAPA POR ANO', 58, { 'letter-spacing': 4 });
  const arrow = inkArrow(g, 'M 330 680 Q 230 900 365 1085');
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 4.7, 0.05, 480, 1300);
      winds.forEach((w, i) => {
        const x = 1000 - ((tl * 520 + i * 290) % 1250);
        const y = 760 + i * 170;
        w.setAttribute('d', `M ${x} ${y} q 45 -22 90 0 t 90 0`);
      });
      const hungry = tl > 2.9 && tl < 4.0;
      growl.forEach((gr, i) => {
        const r = 18 + i * 14;
        gr.setAttribute('d', `M ${600 + r} ${1300 - r * 0.6} q ${r * 0.5} ${r * 0.6} 0 ${r * 1.2}`);
        gr.setAttribute('opacity', hungry ? 0.5 + 0.5 * Math.sin(tl * 18 + i) : 0);
      });
      const look = tl > 3.0 && tl < 3.9;
      poseStick(kid, {
        x: 470 + 3 * Math.sin(tl * 55), y: 1560, s: 1.9, t: tl,
        armF: [25, -95], armB: [-25, 95], brows: tl > 3.9 ? 'angry' : 'worried', mouth: tl > 3.9 ? 'neutral' : 'grit',
        lx: look ? 9 : 0, ly: look ? 4 : 0, blink: blinkAt(tl, [1.2, 3.95]),
      });
      const a = ease(seg(tl, 1.55, 1.9));
      label.setAttribute('opacity', a);
      arrow.update(ease(seg(tl, 1.75, 2.3)));
    },
  };
}

/* 4 · Roubar, ser pego, apanhar (16,1–22,7 s) */
function sSteal() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1500, 4);
  el('path', { d: 'M 650 1290 L 960 1290 M 680 1290 L 680 1500 M 930 1290 L 930 1500', fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round' }, cam);
  const bread = el('g', {}, cam);
  el('ellipse', { cx: 0, cy: 0, rx: 46, ry: 24, fill: '#C9A66B', stroke: INK, 'stroke-width': 6 }, bread);
  el('path', { d: 'M -20 -12 L -10 8 M 0 -14 L 10 8 M 20 -12 L 28 4', stroke: INK, 'stroke-width': 4, fill: 'none' }, bread);
  const kid = makeStick(cam, { kid: true, red: 'band' });
  const teen = makeStick(cam, { stick: true });
  const bang = inkText(g, 250, 640, '!', 140);
  const swish = [0, 1, 2].map(() => el('path', { fill: 'none', stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }, cam));
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 6.6, 0.05, 560, 1300);
      const walk = ease(seg(tl, 0.2, 2.1));
      const kx = lerp(150, 600, walk);
      const sneaking = tl > 0.2 && tl < 2.1;
      const caught = tl > 3.15;
      const hit = tl > 4.0 && tl < 5.4;
      let pose;
      if (sneaking) pose = Object.assign(walkPose(tl * 10, 30), { lean: 14, armF: [80, 160], armB: [60, 150] });
      else if (tl < 2.6) pose = Object.assign({}, standing, { armF: [lerp(80, 100, seg(tl, 2.1, 2.4)), 105] });
      else if (hit) pose = { legF: [40, -12], legB: [-40, 12], lean: 14, armF: [60, 120], armB: [-150, -160] };
      else pose = Object.assign({}, standing, { armF: [60, 120] });
      poseStick(kid, Object.assign(pose, {
        x: kx, y: 1500, s: 1.35, t: tl,
        brows: caught ? (hit ? 'worried' : 'up') : tl > 2.6 ? 'neutral' : 'angry',
        mouth: hit ? 'grit' : caught ? 'open' : tl > 2.6 ? 'smile' : 'neutral',
        lx: caught ? -9 : sneaking ? 8 : 0, blink: hit ? 1 : blinkAt(tl, [1.0]),
      }));
      // pão: na mesa, depois no peito do menino
      const grab = ease(seg(tl, 2.3, 2.6));
      bread.setAttribute('transform', `translate(${lerp(805, kx + 62, grab)},${lerp(1264, 1385, grab)})`);
      const tIn = ease(seg(tl, 3.1, 3.4));
      const raise = ease(seg(tl, 3.9, 4.2)) * (1 - ease(seg(tl, 5.2, 5.5)));
      const wag = tl > 5.5 ? 12 * Math.sin(tl * 14) : 0;
      poseStick(teen, {
        x: 250, y: 1500, s: 1.0, t: tl, alpha: tIn,
        armF: [lerp(30, 170, raise), lerp(40, 190, raise)], stickA: lerp(150, 185, raise),
        armB: tl > 5.5 ? [100 + wag * 0.3, 160 + wag] : [-12, -18],
        brows: 'angry', mouth: tl > 5.5 ? 'frown' : 'neutral', lx: 8,
      });
      bang.setAttribute('opacity', tl > 3.15 && tl < 4.2 ? 1 : 0);
      swish.forEach((s, i) => {
        const r = 70 + i * 26;
        s.setAttribute('d', `M ${330 + r * 0.2} ${1180 - r} q ${r * 0.9} ${r * 0.1} ${r * 1.1} ${r * 0.9}`);
        s.setAttribute('opacity', hit && tl < 4.8 ? 0.8 : 0);
      });
    },
  };
}

/* 5 · Vinte anos depois (22,7–24,1 s) */
function sGrow() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1520, 6);
  const kid = makeStick(cam, { kid: true, red: 'band' });
  const man = makeStick(cam, hero);
  const title = inkText(g, 540, 660, '20 ANOS DEPOIS', 80, { 'letter-spacing': 6 });
  return {
    g,
    update(tl) {
      const a = ease(seg(tl, 0.25, 0.9));
      poseStick(kid, { x: 540, y: 1520, s: lerp(1.4, 2.0, a), t: tl, alpha: 1 - a, brows: 'neutral', mouth: 'neutral' });
      poseStick(man, { x: 540, y: 1520, s: 1.3, t: tl, alpha: a, spearA: 180, brows: 'angry', mouth: 'neutral', blink: blinkAt(tl, [1.2]) });
      title.setAttribute('opacity', ease(seg(tl, 0.05, 0.35)));
      title.setAttribute('transform', `translate(540,660) scale(${(0.85 + 0.15 * ease(seg(tl, 0.05, 0.35))).toFixed(3)}) translate(-540,-660)`);
    },
  };
}

/* 6 · Xerxes invade a Grécia (24,1–26,4 s) */
function sMap() {
  const g = el('g'), cam = el('g', {}, g);
  el('rect', { x: 90, y: 440, width: 900, height: 720, fill: '#CFBD93', stroke: INK, 'stroke-width': 7, filter: 'url(#shadow)' }, cam);
  el('path', { d: 'M 93 443 L 520 443 L 560 560 L 500 640 L 470 700 L 420 760 L 380 830 L 330 900 L 300 1000 L 260 1080 L 210 1157 L 93 1157 Z', fill: '#E6D6B2', stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, cam);
  el('path', { d: 'M 987 443 L 700 443 L 680 560 L 720 640 L 690 740 L 740 820 L 700 900 L 760 980 L 720 1050 L 760 1157 L 987 1157 Z', fill: '#E6D6B2', stroke: INK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, cam);
  for (const [x, y, r] of [[600, 900, 14], [560, 1000, 10], [640, 1060, 12], [600, 780, 9]]) el('circle', { cx: x, cy: y, r, fill: '#E6D6B2', stroke: INK, 'stroke-width': 5 }, cam);
  inkText(cam, 230, 1090, 'GRÉCIA', 40);
  inkText(cam, 860, 1090, 'PÉRSIA', 40);
  inkText(g, 540, 385, 'XERXES · 480 a.C.', 58, { 'letter-spacing': 4 });
  inkText(cam, 540, 1205, 'MAPA ESQUEMÁTICO', 22, { 'letter-spacing': 4, fill: '#5A4632' });
  const route = inkArrow(cam, 'M 880 1000 Q 860 700 720 560 Q 600 470 480 600 Q 420 690 405 790');
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 2.3, 0.05, 540, 800, 0);
      route.update(ease(seg(tl, 0.2, 1.9)));
    },
  };
}

/* 7 · Leônidas escolhe trezentos (26,4–30,7 s) */
function sChoose() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1500, 8);
  const row = sticks(cam, 9, (i) => (i === 6 ? hero : soldier));
  const kids = sticks(cam, 4, { kid: true });
  const leo = makeStick(cam, { helmet: true, crest: true, beard: true, shield: true, spear: true });
  const c300 = counter(g, 300, 650, 95, '300', 70);
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 4.3, 0.04, 540, 1300);
      row.forEach((s, i) => poseStick(s, { x: 80 + i * 56, y: 1500, s: 0.62, t: tl + i, spearA: 180, brows: 'angry', mouth: 'neutral', lx: 6 }));
      const kAlpha = ease(seg(tl, 2.7, 3.2));
      kids.forEach((k, i) => poseStick(k, { x: 110 + i * 120, y: 1500, s: 0.42, t: tl, alpha: kAlpha, mouth: 'smile', lx: -4 }));
      poseStick(leo, { x: 780, y: 1500, s: 1.35, t: tl, flip: true, armF: [90, 90], spearA: 180, brows: 'angry', mouth: 'neutral', blink: blinkAt(tl, [2.0]) });
      c300.update(tl, 1.9);
    },
  };
}

/* 8 · Você tem um filho. Você vai. (30,7–32,5 s) */
function sSon() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1500, 12);
  const dad = makeStick(cam, hero);
  const son = makeStick(cam, { kid: true });
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 1.8, 0.06, 520, 1250);
      poseStick(dad, { x: 400, y: 1500, s: 1.3, t: tl, legF: [85, 0], legB: [-15, -100], lean: 12, armF: [75, 120], spearA: 175, brows: 'worried', mouth: tl > 1.0 ? 'neutral' : 'smile', lx: 7, ly: 3, blink: blinkAt(tl, [0.8]) });
      poseStick(son, { x: 650, y: 1500, s: 1.15, t: tl, flip: true, armF: [20, 30], brows: 'neutral', mouth: 'smile', lx: 6, ly: -6 });
    },
  };
}

/* 9 · "Com ele, ou sobre ele" (32,5–38,1 s) */
function sShield() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1500, 14);
  const mom = makeStick(cam, { hair: 'bun', dress: true, shield: true });
  const son = makeStick(cam, Object.assign({ shield: true }, hero));
  const l1 = inkText(g, 540, 470, 'COM ELE,', 78, { 'letter-spacing': 4 });
  const l2 = inkText(g, 540, 570, 'OU SOBRE ELE.', 78, { 'letter-spacing': 4 });
  const under = el('path', { d: 'M 200 605 Q 540 630 880 598', fill: 'none', stroke: INK, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 5.6, 0.05, 520, 1300);
      const give = tl > 2.0;
      const reach = ease(seg(tl, 1.3, 2.0)) * (1 - ease(seg(tl, 2.3, 2.8)));
      poseStick(mom, { x: 290, y: 1500, s: 1.2, t: tl, armF: give ? [30, 40] : [78, 82], shieldOn: give ? 0 : 1, brows: 'angry', mouth: 'neutral', lx: 8, blink: blinkAt(tl, [1.1, 4.4]) });
      poseStick(son, {
        x: 720, y: 1500, s: 1.3, t: tl, flip: true, spearA: 180,
        armF: give ? [lerp(35, 78, reach), lerp(60, 82, reach)] : [lerp(12, 78, reach), lerp(18, 82, reach)],
        shieldOn: give ? 1 : 0, brows: tl > 2.8 ? 'worried' : 'neutral', mouth: 'neutral', lx: 8, blink: blinkAt(tl, [3.6]),
      });
      const q = ease(seg(tl, 2.8, 3.2));
      l1.setAttribute('opacity', q); l2.setAttribute('opacity', ease(seg(tl, 3.3, 3.7)));
      const u = ease(seg(tl, 4.5, 5.0));
      under.setAttribute('stroke-dasharray', `${(u * 700).toFixed(0)} 800`);
      under.setAttribute('opacity', u > 0 ? 1 : 0);
    },
  };
}

/* 10 · Termópilas: dois dias segurando (38,1–44,0 s) */
function sPass() {
  const g = el('g'), cam = el('g', {}, g);
  el('path', { d: 'M -20 1300 L -20 1150 L 120 780 L 260 930 L 420 660 L 600 900 L 760 720 L 900 920 L 1100 780 L 1100 1300 Z', fill: '#D9C7A0', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, cam);
  hatch(cam, 130, 800, 250, 920, 6, 40); hatch(cam, 430, 690, 590, 890, 7, 44); hatch(cam, 770, 740, 890, 910, 6, 40);
  el('rect', { x: -20, y: 1298, width: 1120, height: 170, fill: '#E6D6B2' }, cam);
  groundLine(cam, 1470, 15);
  const waves = [0, 1, 2, 3].map(() => el('path', { fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.6 }, cam));
  const greeks = sticks(cam, 4, (i) => (i === 3 ? Object.assign({ shield: true }, hero) : soldier));
  const persians = sticks(cam, 4, { hat: 'persian', spear: true });
  const card = eraCard(g, 'TERMÓPILAS · 480 a.C.');
  const day = el('g', { transform: 'translate(820,560)' }, g);
  el('rect', { x: -95, y: -80, width: 190, height: 170, fill: '#EFE3C8', stroke: INK, 'stroke-width': 7, filter: 'url(#shadow)' }, day);
  el('rect', { x: -95, y: -80, width: 190, height: 46, fill: '#5A4632', stroke: INK, 'stroke-width': 7 }, day);
  const dayTx = el('text', { x: 0, y: 40, 'text-anchor': 'middle', 'font-family': 'Cinzel', 'font-weight': 700, 'font-size': 56, fill: INK }, day);
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 5.9, 0.04, 540, 1350);
      waves.forEach((w, i) => {
        const y = 1640 + i * 70, ph = (tl * 40 + i * 37) % 120;
        let d = `M ${-120 + ph} ${y}`;
        for (let k = 0; k < 11; k++) d += ' q 30 -16 60 0 t 60 0';
        w.setAttribute('d', d);
      });
      greeks.forEach((s, i) => poseStick(s, { x: 150 + i * 115, y: 1470 + 3 * Math.sin(tl * 6 + i), s: 1.0, t: tl, armF: [70, 95], spearA: 100, brows: 'angry', mouth: i === 3 ? 'grit' : 'neutral', lx: 7 }));
      persians.forEach((s, i) => {
        const push = 34 * Math.sin(tl * 3.2 + i * 1.3);
        const w = walkPose(tl * 6 + i, 14);
        poseStick(s, Object.assign({}, w, { x: 700 + i * 95 + push, y: 1470, s: 0.95, t: tl, flip: true, spearA: 260, brows: 'angry', mouth: 'open', lx: 7 }));
      });
      card.update(tl, 0.1);
      dayTx.textContent = tl < 4.5 ? 'DIA 1' : 'DIA 2';
      const d1 = seg(tl, 2.9, 3.15), d2 = seg(tl, 4.5, 4.75);
      const pop = tl < 4.5 ? d1 : d2;
      day.setAttribute('opacity', tl > 2.9 ? 1 : 0);
      day.setAttribute('transform', `translate(820,560) scale(${(0.7 + 0.3 * ease(pop)).toFixed(3)})`);
    },
  };
}

/* 11 · Efialtes e a trilha: cercados (44,0–50,1 s) */
function sTrail() {
  const g = el('g'), cam = el('g', {}, g);
  el('path', { d: 'M -20 1500 L 200 1000 L 380 1120 L 600 640 L 820 980 L 1100 760 L 1100 1500 Z', fill: '#D9C7A0', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, cam);
  hatch(cam, 210, 1010, 370, 1110, 6, 46); hatch(cam, 610, 660, 800, 960, 8, 50); hatch(cam, 830, 990, 1080, 790, 7, 44);
  groundLine(cam, 1500, 16);
  const trailD = 'M 1000 1460 Q 940 1150 820 1000 Q 720 860 620 700 Q 520 820 420 1000 Q 300 1200 170 1440';
  const trail = el('path', { d: trailD, fill: 'none', stroke: INK, 'stroke-width': 8, 'stroke-linecap': 'round' }, cam);
  const walkers = sticks(cam, 4, (i) => (i === 0 ? { hat: 'hood' } : { hat: 'persian', spear: true }));
  const label = inkText(g, 0, 0, 'EFIALTES', 48, { 'letter-spacing': 3 });
  const block = el('g', { transform: 'translate(600,1478)' }, cam);
  el('rect', { x: -70, y: -24, width: 140, height: 30, fill: '#E6D6B2', stroke: INK, 'stroke-width': 5 }, block);
  for (let i = 0; i < 5; i++) el('circle', { cx: -56 + i * 28, cy: -9, r: 10, fill: i === 4 ? RED : PAPER2, stroke: INK, 'stroke-width': 4 }, block);
  const aL = inkArrow(cam, 'M 170 1430 Q 330 1400 500 1470');
  const aR = inkArrow(cam, 'M 1040 1420 Q 880 1400 700 1470');
  let len = null;
  return {
    g,
    update(tl) {
      if (len === null) len = trail.getTotalLength();
      camZoom(cam, tl, 6.1, 0.03, 540, 1100);
      const rev = ease(seg(tl, 0.5, 4.4)) * len;
      const parts = []; let acc = 0;
      while (acc + 26 <= rev) { parts.push(4, 22); acc += 26; }
      parts.push(Math.min(4, rev - acc), len + 40);
      trail.setAttribute('stroke-dasharray', parts.join(' '));
      walkers.forEach((w, i) => {
        const L = clamp(rev - i * 70, 0, len);
        const p = trail.getPointAtLength(L), q = trail.getPointAtLength(Math.min(len, L + 2));
        const left = q.x < p.x;
        const wp = walkPose(tl * 9 + i, 26);
        poseStick(w, Object.assign({}, wp, { x: p.x, y: p.y, s: 0.42, t: tl, flip: left, spearA: 180, brows: i === 0 ? 'angry' : 'neutral', mouth: 'neutral', alpha: L > 0 ? 1 : 0, lx: 6 }));
        if (i === 0) {
          label.setAttribute('x', p.x.toFixed(1));
          label.setAttribute('y', (p.y - 265 + DY).toFixed(1));
          label.setAttribute('opacity', ease(seg(tl, 2.0, 2.3)) * (1 - ease(seg(tl, 4.0, 4.3))));
        }
      });
      const c = ease(seg(tl, 4.8, 5.8));
      aL.update(c); aR.update(c);
    },
  };
}

/* 12 · Os aliados vão embora; 700 téspios ficam (50,1–57,5 s) */
function sStay() {
  const g = el('g'), cam = el('g', {}, g);
  groundLine(cam, 1390, 18);
  groundLine(cam, 1520, 19);
  const allies = sticks(cam, 5, soldier);
  const thes = sticks(cam, 3, soldier);
  const spartans = sticks(cam, 3, (i) => (i === 1 ? Object.assign({ shield: true }, hero) : soldier));
  const c300 = counter(g, 790, 540, 92, '300', 66);
  const c700 = counter(g, 270, 540, 92, '+700', 58);
  const lab = inkText(g, 270, 685, 'TÉSPIOS', 46, { 'letter-spacing': 4 });
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 7.4, 0.04, 540, 1300);
      allies.forEach((s, i) => {
        const x = 560 + i * 110 - ease(seg(tl, 0.3, 3.2)) * 900;
        const w = walkPose(tl * 8 + i, 22);
        poseStick(s, Object.assign({}, w, { x, y: 1390, s: 0.72, t: tl, flip: true, spearA: 180, alpha: 0.75, mouth: 'neutral', lx: 6 }));
      });
      thes.forEach((s, i) => poseStick(s, { x: 150 + i * 115, y: 1520, s: 1.0, t: tl + i, spearA: 180, brows: 'angry', mouth: 'neutral', lx: 7, blink: blinkAt(tl, [2 + i]) }));
      spartans.forEach((s, i) => poseStick(s, { x: 640 + i * 115, y: 1520, s: 1.0, t: tl + i, spearA: 180, armF: i === 1 ? [40, 60] : [12, 18], brows: 'angry', mouth: 'neutral', lx: 7 }));
      c300.update(tl, 5.2);
      c700.update(tl, 5.8);
      lab.setAttribute('opacity', ease(seg(tl, 5.9, 6.2)));
    },
  };
}

/* 13 · Close final: você ficaria? (57,5–62 s) */
function sFinal() {
  const g = el('g'), cam = el('g', {}, g);
  el('path', { d: 'M -20 1180 L 140 980 L 300 1080 L 520 880 L 700 1060 L 880 940 L 1100 1100', fill: 'none', stroke: INK, 'stroke-width': 6, opacity: 0.5 }, cam);
  const arrows = [0, 1, 2, 3].map(() => el('path', { fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.45 }, cam));
  const me = makeStick(cam, Object.assign({ shield: true }, hero));
  return {
    g,
    update(tl) {
      camZoom(cam, tl, 4.5, 0.06, 540, 900, 0);
      arrows.forEach((a, i) => {
        const x = 1150 - ((tl * 900 + i * 330) % 1500);
        const y = 480 + i * 90 + (x - 540) * 0.08;
        a.setAttribute('d', `M ${x} ${y} l -70 6 m 0 0 l 14 -12 m -14 12 l 16 8`);
      });
      const ask = tl > 2.2;
      poseStick(me, {
        x: 520, y: 1690, s: 2.5, t: tl, armF: [40, 115], spearA: 180,
        brows: 'angry', mouth: ask ? 'neutral' : 'grit', lx: 0, tilt: ask ? 3 : 0, blink: blinkAt(tl, [1.4, 3.6]),
      });
    },
  };
}

/* ---------- linha do tempo ---------- */
const scenes = [
  [0.0, 6.7, sHome()], [6.7, 11.4, sAgoge()], [11.4, 16.1, sCold()], [16.1, 22.7, sSteal()],
  [22.7, 24.1, sGrow()], [24.1, 26.4, sMap()], [26.4, 30.7, sChoose()], [30.7, 32.5, sSon()],
  [32.5, 38.1, sShield()], [38.1, 44.0, sPass()], [44.0, 50.1, sTrail()], [50.1, 57.5, sStay()],
  [57.5, DURATION, sFinal()],
].map(([start, end, s]) => Object.assign(s, { start, end }));
for (const s of scenes) ink.appendChild(s.g);

const captions = makeCaptions(stage, [
  [0.2, 2.9, 'Esparta, por volta de *500* antes de Cristo.'],
  [3.0, 6.6, 'Você tem *sete* anos, e hoje o Estado vem te buscar.'],
  [6.8, 11.3, 'Todo filho de cidadão espartano entra aos *sete* na agogê, o treinamento militar.'],
  [11.5, 16.0, 'Nos anos seguintes: descalço, *uma capa por ano* e comida de menos. De propósito.'],
  [16.2, 19.0, 'Pra não passar fome, você aprende a roubar.'],
  [19.1, 22.6, 'Se for pego, apanha. Não por roubar: por ser pego.'],
  [22.8, 26.3, '*Vinte anos* depois, o rei persa Xerxes invade a Grécia.'],
  [26.5, 30.6, 'Leônidas, rei de Esparta, escolhe *trezentos* homens. Só pais com filhos vivos.'],
  [30.7, 32.4, 'Você tem um filho. Você vai.'],
  [32.6, 38.0, 'Na despedida, sua mãe te entrega o escudo: com ele, ou sobre ele. Lembra dessa frase.'],
  [38.2, 40.2, 'Termópilas, *480* antes de Cristo.'],
  [40.3, 43.8, 'Num desfiladeiro estreito, vocês seguram os persas por *dois dias*.'],
  [44.0, 50.0, 'No terceiro, um grego chamado Efialtes mostra a eles uma trilha pela montanha. Vocês estão cercados.'],
  [50.1, 52.5, 'Leônidas manda a maioria dos aliados embora.'],
  [52.6, 57.4, 'E aqui quase todo mundo esquece: não ficaram só *trezentos*. *Setecentos* téspios ficaram junto.'],
  [57.6, 60.8, 'Com o escudo, ou sobre ele. Você ficaria?'],
], DURATION, 1400);

paperGrainOverlay(stage);
const flash = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: '#F1E6CC', opacity: 0 }, stage);
const cuts = scenes.slice(1).map((s) => s.start);

window.SCENE = { duration: DURATION, width: 1080, height: 1920 };
window.renderFrame = function (t) {
  boil.set(t);
  for (const s of scenes) {
    const on = t >= s.start && (t < s.end || (s === scenes[scenes.length - 1] && t <= s.end));
    s.g.setAttribute('display', on ? 'inline' : 'none');
    if (on) s.update(t - s.start);
  }
  captions.update(t);
  let f = 0;
  for (const c of cuts) f = Math.max(f, 1 - Math.abs(t - c) / 0.1);
  flash.setAttribute('opacity', (0.55 * clamp(f, 0, 1)).toFixed(3));
};
