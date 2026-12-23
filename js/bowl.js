/* El cuenco: vajilla, caldo, nido de fideos, toppings y composición. Centro en (0,0). */
const R_OUT = 320, R_IN = 300, R_FULL = 254, R_BOT = 128, SS = 2.2;

/* ---------- formas ---------- */
const SHAPES = {
  redondo: ['Redondo', () => 1],
  octogono: ['Octogonal', a => { const s = TAU / 8, t = ((a % s) + s) % s - s / 2; return 1.03 * Math.cos(s / 2) / Math.cos(t); }],
  flor: ['Flor', a => .985 + .04 * Math.cos(a * 8)],
  concha: ['Ondas', a => .96 + .05 * Math.abs(Math.cos(a * 9))],
  cuadrado: ['Cuadrado', a => .915 * Math.pow(Math.pow(Math.abs(Math.cos(a)), 5) + Math.pow(Math.abs(Math.sin(a)), 5), -1 / 5)],
  gato: ['Gato', () => 1], cazuela: ['Cazuela', () => 1], instantaneo: ['Instantáneo', () => 1]
};
function ringP(r, shape) {
  const f = SHAPES[shape][1], k = clamp((r - 110) / 170, 0, 1), p = new Path2D();
  if (f(0) === 1 && f(.3) === 1) { p.arc(0, 0, r, 0, TAU); return p; }
  for (let i = 0; i < 240; i++) { const a = i / 240 * TAU, q = r * lerp(1, f(a), k); i ? p.lineTo(Math.cos(a) * q, Math.sin(a) * q) : p.moveTo(q, 0); }
  p.closePath(); return p;
}
const radiusAt = (a, r, shape) => r * lerp(1, SHAPES[shape][1](a), clamp((r - 110) / 170, 0, 1));

/* ---------- estampados del interior ---------- */
const around = (n, r, fn, sh0) => { for (let i = 0; i < n; i++) { const a = i / n * TAU; const q = radiusAt(a, r, sh0); at(Math.cos(a) * q, Math.sin(a) * q, a + Math.PI / 2, () => fn(i)); } };
const PATTERNS = {
  liso: ['Liso', () => { }],
  greca: ['Greca', (c, s) => { [258, 295].forEach(r => line(ringP(r, s), 2.4, c)); around(30, 276.5, () => line(poly0([[-24, 12], [-24, -12], [10, -12], [10, 7], [-10, 7], [-10, -3], [0, -3]]), 4, c, 'butt'), s); }],
  olas: ['Olas', (c, s) => { [[34, 288, 0], [32, 268, .5]].forEach(([n, r, o]) => { for (let i = 0; i < n; i++) { const a = (i + o) / n * TAU, q = radiusAt(a, r, s); at(Math.cos(a) * q, Math.sin(a) * q, a + Math.PI / 2, () => [24, 16, 8].forEach(k => line(arcP(k, Math.PI, TAU, 0, 10), 2.6, c))); } }); }],
  flores: ['Cerezos', (c, s) => around(12, 276, i => at(0, 0, i, () => { for (let k = 0; k < 5; k++) at(0, 0, k / 5 * TAU, () => fill(new Path2D('M0 -1 C-10 -6 -8 -17 -3 -19 L0 -16 L3 -19 C8 -17 10 -6 0 -1Z'), c)); fill(oval(3), '#fff6d8'); }, i % 2 ? .8 : 1.05), s)],
  puntos: ['Lunares', (c, s) => { around(26, 286, () => fill(oval(6.5), c), s); around(26, 264, () => at(16, 0, 0, () => fill(oval(4.6), c)), s); }],
  rayos: ['Rayos', (c, s) => { for (let i = 0; i < 32; i++) { const a = i / 32 * TAU, b = a + TAU / 64; const p = new Path2D(); p.moveTo(Math.cos(a) * 60, Math.sin(a) * 60); p.lineTo(Math.cos(a) * radiusAt(a, R_IN, s), Math.sin(a) * radiusAt(a, R_IN, s)); p.lineTo(Math.cos(b) * radiusAt(b, R_IN, s), Math.sin(b) * radiusAt(b, R_IN, s)); p.lineTo(Math.cos(b) * 60, Math.sin(b) * 60); fill(p, c); } }],
  peces: ['Carpas', (c, s) => around(9, 276, i => { fill(new Path2D('M-34 0 C-20 -13 8 -11 20 0 L36 -10 L32 1 L36 11 L20 2 C8 12 -20 13 -34 0Z'), c); fill(oval(2.6, undefined, -23, -2), '#fff'); [-6, 3].forEach(x => line(arcP(6, -1.2, 1.2, x - 6, 0), 1.6, 'rgba(255,255,255,.65)')); }, s)],
  gatos: ['Gatitos', (c, s) => around(13, 277, () => { fill(poly0([[-14, -4], [-13, -19], [-4, -11], [4, -11], [13, -19], [14, -4]], 1), c); fill(oval(15, 12.5), c); [-1, 1].forEach(k => fill(oval(2, 2.6, k * 6, -2), '#fff')); line(arcP(3, .2, 2.9, 0, 3), 1.6, '#fff'); }, s)],
  asanoha: ['Asanoha', (c, s) => around(22, 277, () => { for (let k = 0; k < 6; k++) at(0, 0, k * Math.PI / 3, () => { line(poly0([[0, 0], [0, -20]]), 2, c); line(poly0([[0, -20], [8.6, -7], [0, 0]]), 2, c); line(poly0([[0, -20], [-8.6, -7]]), 2, c); }); }, s)],
  nubes: ['Nubes', (c, s) => around(10, 276, () => { [[-18, 4, 10], [-5, -4, 13], [11, 1, 11], [22, 6, 7]].forEach(q => fill(oval(q[2], q[2] * .85, q[0], q[1]), c)); fill(rrect(-29, 4, 58, 10, 5), c); }, s)],
  llamas: ['Llamas', (c, s) => { for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, q = radiusAt(a, 300, s); at(Math.cos(a) * q, Math.sin(a) * q, a - Math.PI / 2, () => fill(new Path2D('M-44 4 C-40 28 -24 20 -22 46 C-10 34 -8 22 -2 16 C2 34 10 34 14 56 C28 36 20 20 44 4Z'), c)); } }],
  zigzag: ['Zigzag', (c, s) => [262, 278, 294].forEach((r, k) => { const p = new Path2D(); for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, q = radiusAt(a, r + (i % 2 ? 7 : -7), s); i ? p.lineTo(Math.cos(a) * q, Math.sin(a) * q) : p.moveTo(q, 0); } line(p, 4, c); })],
  estrellas: ['Estrellas', (c, s) => around(18, 277, i => fill(smooth(star(5, i % 2 ? 12 : 18, i % 2 ? 6 : 9), true), c), s)]
};
function poly0(p, close) { const q = new Path2D(); p.forEach((v, i) => i ? q.lineTo(v[0], v[1]) : q.moveTo(v[0], v[1])); if (close) q.closePath(); return q; }

/* ---------- mesas ---------- */
const TABLES = {
  azulejo: ['Azulejo', 96, () => { fill(rrect(0, 0, 96, 96, 0), '#0f6a66'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const c = pick(['#1f9a92', '#23a49b', '#1c8f88', '#2bada2']); g.save(); g.translate(i * 24 + 1.2, j * 24 + 1.2); fill(rrect(0, 0, 21.6, 21.6, 3), c); fill(rrect(2, 2, 17, 4, 2), 'rgba(255,255,255,.17)'); fill(rrect(1, 17.6, 19.6, 3, 1.5), 'rgba(0,40,40,.18)'); g.restore(); } }],
  haya: ['Madera clara', 240, () => wood('#dfb27a', '#b98448')],
  nogal: ['Nogal', 240, () => wood('#7a4728', '#4a2712')],
  cuadros: ['Hule rojo', 80, () => { fill(rrect(0, 0, 80, 80, 0), '#fff8ef'); g.fillStyle = 'rgba(214,38,30,.55)'; g.fillRect(0, 0, 40, 80); g.fillRect(0, 0, 80, 40); }],
  cuadrosa: ['Hule azul', 80, () => { fill(rrect(0, 0, 80, 80, 0), '#f6fbff'); g.fillStyle = 'rgba(36,98,186,.5)'; g.fillRect(0, 0, 40, 80); g.fillRect(0, 0, 80, 40); }],
  tatami: ['Tatami', 160, () => { fill(rrect(0, 0, 160, 160, 0), '#c3b978'); for (let y = 0; y < 160; y += 4) { g.fillStyle = y % 8 ? 'rgba(110,104,46,.22)' : 'rgba(255,250,200,.2)'; g.fillRect(0, y, 160, 2); } for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(90,86,34,.13)'; g.fillRect(rnd(160), Math.floor(rnd(40)) * 4, rnd(6, 18), 2); } }],
  marmol: ['Mármol', 320, () => { fill(rrect(0, 0, 320, 320, 0), '#f2f2ef'); [[-10, 60], [-10, 190], [40, 330]].forEach(([x, y]) => { for (const [dx, dy] of [[0, 0], [320, 0], [0, 320], [0, -320], [-320, 0]]) line([[x + dx, y + dy], [x + 90 + dx, y - 34 + dy], [x + 180 + dx, y + 12 + dy], [x + 330 + dx, y + dy]], 3, 'rgba(130,136,146,.3)'); }); }],
  olasm: ['Olas índigo', 64, () => { fill(rrect(0, 0, 64, 64, 0), '#1d3f74'); for (let j = 3; j >= -1; j--) for (let i = -1; i < 3; i++) { const x = i * 32 + (j % 2 ? 16 : 0), y = 64 - (3 - j) * 16 + 16; fill(oval(17, undefined, x, y), '#1d3f74'); [15.5, 10, 4.5].forEach(r => line(arcP(r, Math.PI, TAU, x, y), 1.8, '#bcd3ef')); } }],
  flores: ['Tela de flores', 150, () => { fill(rrect(0, 0, 150, 150, 0), '#f6c9cf'); [[36, 40, .62, 'sakura'], [112, 30, .4, 'margarita'], [100, 108, .66, 'sakura'], [30, 116, .42, 'margarita']].forEach(([x, y, s, k]) => at(x, y, x, () => ING[k].draw(), s)); }],
  laca: ['Laca roja', 200, () => { fill(rrect(0, 0, 200, 200, 0), '#b8231b'); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(${R() < .5 ? '255,150,110' : '70,0,0'},.05)`; g.fillRect(0, rnd(200), 200, rnd(2, 9)); } }],
  noche: ['Noche', 200, () => { fill(rrect(0, 0, 200, 200, 0), '#20244a'); for (let i = 0; i < 40; i++) fill(oval(rnd(.6, 1.8), undefined, rnd(4, 196), rnd(4, 196)), pick(['#fff', '#ffe9a8', '#b9c6ff'])); [[50, 60], [150, 140]].forEach(([x, y]) => at(x, y, .3, () => fill(smooth(star(4, 9, 2.6), true), '#ffe9a8'))); }],
  cielo: ['Cielo', 260, () => { fill(rrect(0, 0, 260, 260, 0), '#7cc7ee'); [[70, 70, 1], [190, 180, .8]].forEach(([x, y, s]) => at(x, y, 0, () => { [[-34, 6, 20], [-10, -8, 27], [20, -2, 23], [42, 8, 15]].forEach(q => fill(oval(q[2], undefined, q[0], q[1]), '#fff')); fill(rrect(-54, 6, 112, 18, 9), '#fff'); }, s)); }],
  acero: ['Acero', 260, () => { fill(rrect(0, 0, 260, 260, 0), '#b4bec2'); for (let i = 0; i < 420; i++) { g.fillStyle = R() < .5 ? 'rgba(255,255,255,.13)' : 'rgba(60,75,82,.08)'; g.fillRect(rnd(-60, 260), rnd(260), rnd(40, 200), rnd(.5, 1.5)); } }]
};
function wood(a, b) {
  fill(rrect(0, 0, 240, 240, 0), a);
  for (let k = 0; k < 3; k++) { const y0 = k * 80; g.fillStyle = al(b, .1 + .1 * (k % 2)); g.fillRect(0, y0, 240, 80); for (let i = 0; i < 13; i++) { const y = y0 + 4 + i * 6; const q = []; for (let x = 0; x <= 240; x += 30) q.push([x, y + Math.sin(x / 240 * TAU + k * 2) * 2.4 + Math.sin(x / 120 * TAU + i * .4) * 1.2]); line(q, rnd(.7, 2), al(b, rnd(.14, .42))); } g.fillStyle = al(sh(b, -.4), .8); g.fillRect(0, y0, 240, 1.6); g.fillStyle = al(sh(a, .5), .5); g.fillRect(0, y0 + 1.6, 240, 1.4); }
}
const tileCache = {};
function tableTile(id) {
  if (!tileCache[id]) { const [, w, fn] = TABLES[id]; const c = mk(w * 2); const x = c.getContext('2d'); x.scale(2, 2); withCtx(x, 5, fn); tileCache[id] = c; }
  return tileCache[id];
}

/* ---------- sprites de ingredientes ---------- */
/* los teléfonos limitan la memoria de los lienzos: se guardan los últimos usados hasta unos 64 MB */
const baseCache = new Map(), BASE_MAX = 16e6;
let basePx = 0;
function baseSprite(id, v, ch) {
  const k = id + '|' + v + '|' + (ch || '');
  let s = baseCache.get(k);
  if (!s) { const d = ING[id], r = d.r + 12, c = mk(r * 2 * SS), x = c.getContext('2d'); x.scale(SS, SS); x.translate(r, r); withCtx(x, v * 97 + 11, () => d.draw({ ch })); s = { c, r }; basePx += c.width * c.height; for (const [q, o] of baseCache) { if (basePx <= BASE_MAX) break; basePx -= o.c.width * o.c.height; baseCache.delete(q); } } else baseCache.delete(k);
  baseCache.set(k, s);
  return s;
}
let crumbTex = null;
function crumbs() {
  if (crumbTex) return crumbTex; crumbTex = mk(560); const x = crumbTex.getContext('2d');
  withCtx(x, 3, () => { for (let i = 0; i < 1500; i++) { const X = rnd(560), Y = rnd(560), r = rnd(2.4, 8); fill(blob(r, r * .8, .3, 6, X + 1.4, Y + 1.8), 'rgba(96,48,8,.5)'); fill(blob(r, r * .8, .3, 6, X, Y), pick(['rgba(247,213,140,.9)', 'rgba(230,176,92,.9)', 'rgba(255,232,172,.9)', 'rgba(206,146,62,.85)'])); } });
  return crumbTex;
}
/* it: {id,v,x,y,rot,s,fl, sear,sear2, fry, spots, cut, ox,oy, melt} */
const sprCache = new WeakMap();
function spriteOf(it) {
  const key = [it.sear > .03 ? Math.round(it.sear * 14) : 0, it.fry > .03 ? Math.round(it.fry * 12) : 0, it.spots ? it.spots.length + ':' + Math.round(it.spots.reduce((a, q) => a + q[2], 0) * 8) : 0, it.cut ? it.cut.length + '_' + it.cut[0].map(Math.round) : 0, it.melt ? Math.round(it.melt * 6) : 0].join('|');
  const base = baseSprite(it.id, it.v, it.ch);
  if (key === '0|0|0|0|0') return base;
  const hit = sprCache.get(it); if (hit && hit.key === key) return hit;
  const d = ING[it.id], pad = 12, r = base.r + pad, c = mk(r * 2 * SS), x = c.getContext('2d'), W = c.width;
  const off = pad * SS;
  if (it.melt) { x.save(); x.scale(SS, SS); x.translate(r, r); withCtx(x, it.v + 5, () => { g.globalAlpha = .8; const m = it.melt; vol(blob(d.r * (.55 + m * .42), d.r * (.5 + m * .4), .13, 11), d.melt || '#ffcf3e', { b: d.r, lo: .1, w: 1, d: 1.6 }); }); x.restore(); const k = 1 - it.melt * .34; x.save(); x.translate(W / 2, W / 2); x.scale(k, k); x.drawImage(base.c, -base.c.width / 2, -base.c.height / 2); x.restore(); }
  else x.drawImage(base.c, off, off);
  if (it.fry > .03) {
    const f = it.fry, m = mk(W), y = m.getContext('2d'), D = 4.4 * SS * Math.min(1, f * 1.6);
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, k = D * (.7 + .5 * ((i * 7) % 5) / 5); y.drawImage(c, Math.cos(a) * k, Math.sin(a) * k); }
    y.globalCompositeOperation = 'source-in'; y.fillStyle = f < 1 ? mx('#f3dba6', '#d9983c', f) : mx('#d9983c', '#2b160b', clamp((f - 1) * 1.8, 0, 1)); y.fillRect(0, 0, W, W);
    y.globalCompositeOperation = 'source-atop'; y.globalAlpha = f < 1.1 ? .9 : clamp(1.9 - f, .15, .9); y.drawImage(crumbs(), (560 - W) * -.3, (560 - W) * -.3); if (W > 560) y.drawImage(crumbs(), 560, 0); y.globalAlpha = 1;
    const gr = y.createLinearGradient(0, 0, W, W); gr.addColorStop(.2, 'rgba(255,250,230,.25)'); gr.addColorStop(.5, 'rgba(255,250,230,0)'); gr.addColorStop(.85, 'rgba(60,20,0,.4)'); y.fillStyle = gr; y.fillRect(0, 0, W, W);
    const o = mk(W), z = o.getContext('2d'); z.drawImage(m, 0, 0); z.globalAlpha = clamp(.62 - f * .45, .12, .6); z.drawImage(c, 0, 0);
    x.clearRect(0, 0, W, W); x.drawImage(o, 0, 0);
  }
  if (it.sear > .03 || it.spots) {
    const t = mk(W), y = t.getContext('2d'), s = it.sear || 0;
    y.fillStyle = '#fff'; y.fillRect(0, 0, W, W);
    if (s > .03) {
      y.fillStyle = s < 1 ? mx('#ffffff', '#d08a48', s) : mx('#d08a48', '#2c1a12', clamp((s - 1) * 1.5, 0, 1)); y.fillRect(0, 0, W, W);
      const gr = y.createRadialGradient(W / 2, W / 2, W * .08, W / 2, W / 2, W * .5); gr.addColorStop(0, `rgba(120,56,14,${.3 * Math.min(1, s)})`); gr.addColorStop(1, 'rgba(120,56,14,0)'); y.fillStyle = gr; y.fillRect(0, 0, W, W);
      if (s > .3) { y.strokeStyle = `rgba(48,20,6,${clamp((s - .3) * 1.1, 0, .78)})`; y.lineWidth = 5.2 * SS; y.lineCap = 'round'; const n = Math.max(2, Math.round(d.r / 17)); for (let i = -n; i <= n; i++) { const k = i * 19 * SS; y.beginPath(); y.moveTo(W / 2 + k - W, W / 2 - W); y.lineTo(W / 2 + k + W, W / 2 + W); y.stroke(); } }
    }
    (it.spots || []).forEach(([sx, sy, a]) => { const X = (sx + r) * SS, Y = (sy + r) * SS, q = (13 + a * 9) * SS; const gr = y.createRadialGradient(X, Y, 0, X, Y, q); const k = clamp(a, 0, 1.6); gr.addColorStop(0, k < .8 ? `rgba(150,78,22,${k * .95})` : `rgba(${lerp(150, 26, (k - .8) / .8) | 0},${lerp(78, 14, (k - .8) / .8) | 0},${lerp(22, 8, (k - .8) / .8) | 0},.9)`); gr.addColorStop(.55, `rgba(176,98,34,${k * .4})`); gr.addColorStop(1, 'rgba(190,110,40,0)'); y.fillStyle = gr; y.fillRect(X - q, Y - q, q * 2, q * 2); });
    y.globalCompositeOperation = 'destination-in'; y.drawImage(c, 0, 0);
    x.globalCompositeOperation = 'multiply'; x.drawImage(t, 0, 0); x.globalCompositeOperation = 'source-over';
  }
  if (it.cut) { x.globalCompositeOperation = 'destination-in'; x.save(); x.scale(SS, SS); x.translate(r, r); x.fill(poly(it.cut)); x.restore(); x.globalCompositeOperation = 'source-over'; x.save(); x.scale(SS, SS); x.translate(r, r); x.globalCompositeOperation = 'source-atop'; x.lineWidth = 2.6; x.strokeStyle = 'rgba(50,16,4,.38)'; x.stroke(poly(it.cut)); x.restore(); }
  const s = { c, r, key }; sprCache.set(it, s); return s;
}
const K = it => it.s * (ING[it.id].cat === 'mesa' ? 1 : 1.2);   // escala real en el cuenco
function placeXf(x, it) { x.translate(it.x, it.y); x.rotate(it.rot); x.scale(K(it) * (it.fl ? -1 : 1), K(it)); if (it.ox || it.oy) x.translate(-it.ox, -it.oy); }
function drawItem(x, it, res, lift = 0) {
  const s = spriteOf(it); x.save();
  x.shadowColor = `rgba(45,14,2,${lift ? .3 : .5})`; x.shadowBlur = (lift ? 22 : 7) * res; x.shadowOffsetX = (3 + lift * 14) * res; x.shadowOffsetY = (4.5 + lift * 22) * res;
  placeXf(x, it); if (lift) x.scale(1 + lift * .05, 1 + lift * .05);
  x.drawImage(s.c, -s.r, -s.r, s.r * 2, s.r * 2); x.restore();
}
const scratch = mk(2);
/* medio hundido en el caldo: halo de menisco y lado inferior teñido */
function drawSunk(x, it, res, col) {
  const s = spriteOf(it), q = Math.ceil(s.r * K(it) * 1.42 * res) * 2;
  if (scratch.width < q) { scratch.width = scratch.height = q; }
  const y = scratch.getContext('2d');
  const stamp = () => { y.save(); y.translate(q / 2, q / 2); y.scale(res, res); const k = { ...it, x: 0, y: 0 }; placeXf(y, k); y.drawImage(s.c, -s.r, -s.r, s.r * 2, s.r * 2); y.restore(); };
  const paint = (fillS, op = 'source-in') => { y.globalCompositeOperation = op; y.fillStyle = fillS; y.fillRect(0, 0, q, q); y.globalCompositeOperation = 'source-over'; };
  const put = (dx, dy, k, a) => { x.save(); x.globalAlpha = a; x.translate(it.x + dx, it.y + dy); x.scale(k / res, k / res); x.drawImage(scratch, 0, 0, q, q, -q / 2, -q / 2, q, q); x.restore(); };
  y.clearRect(0, 0, q, q); stamp(); paint(sh(col, -.5)); put(2.5, 4, 1.03, .5);
  y.clearRect(0, 0, q, q); stamp(); paint(sh(col, .45)); put(-.5, -.5, 1.035, .55);
  x.save(); placeXf(x, it); x.drawImage(s.c, -s.r, -s.r, s.r * 2, s.r * 2); x.restore();
  y.clearRect(0, 0, q, q); stamp(); const e = q * .36, gr = y.createLinearGradient(q / 2 - e, q / 2 - e, q / 2 + e, q / 2 + e); gr.addColorStop(.5, al(col, 0)); gr.addColorStop(1, al(col, .72)); paint(gr); put(0, 0, 1, 1);
}
/* ---------- espolvoreado y salsas ---------- */
const sprinkCache = {};
function sprinkVar(id, i) {
  const k = id + i; if (sprinkCache[k]) return sprinkCache[k];
  const d = ING[id], r = d.r + 5, c = mk(r * 2 * 3), x = c.getContext('2d'); x.scale(3, 3); x.translate(r, r);
  x.shadowColor = 'rgba(40,12,0,.55)'; x.shadowBlur = 3; x.shadowOffsetX = 2; x.shadowOffsetY = 3.4;
  const c2 = mk(r * 2 * 3), y = c2.getContext('2d'); y.scale(3, 3); y.translate(r, r); withCtx(y, i * 31 + 7, () => d.draw());
  x.drawImage(c2, -r, -r, r * 2, r * 2); return sprinkCache[k] = { c, r };
}
const symLoop = (x, n, fn) => { for (let i = 0; i < (n || 1); i++) { x.save(); if (i) x.rotate(i / n * TAU); fn(); x.restore(); } };
function drawSpr(x, L, from = 0) { symLoop(x, L.sym, () => { for (let i = from; i < L.p.length; i++) { const [px, py, a, v] = L.p[i], s = sprinkVar(L.id, v); x.save(); x.translate(px, py); x.rotate(a); x.drawImage(s.c, -s.r, -s.r, s.r * 2, s.r * 2); x.restore(); } }); }
function drawSauce(x, L, from = 0) {
  const d = ING[L.id], w = L.w;
  symLoop(x, L.sym, () => withCtx(x, L.seed, () => {
    if (d.oil) {
      const rr = mulberry(L.seed); const dark = lum(d.col) < .25;
      L.p.forEach(([px, py], i) => { for (let k = 0; k < 2; k++) { const a = rr() * TAU, q = rr() * w * 1.3, r = (.25 + rr() * rr() * 1.1) * w; if (i < from) continue; const X = px + Math.cos(a) * q, Y = py + Math.sin(a) * q; fill(oval(r, r * .95, X, Y), al(d.col, dark ? .82 : .66)); line(oval(r, r * .95, X, Y), 1.1, al(sh(d.col, -.45), .7)); line(arcP(r * .72, .2, 1.7, X, Y), Math.max(.8, r * .14), al(sh(d.col, .55), .7)); fill(oval(r * .26, r * .16, X - r * .38, Y - r * .42, -.7), 'rgba(255,255,255,.85)'); } });
    } else {
      const p = smooth(L.p);
      g.save(); g.translate(1.8, 3); line(p, w + 1.6, 'rgba(45,14,2,.32)'); g.restore();
      line(p, w + 1.8, al(sh(d.col, -.4), .95)); line(p, w, d.col);
      g.save(); g.translate(w * .16, w * .18); line(p, w * .42, al(sh(d.col, -.22), .45)); g.restore();
      g.save(); g.translate(-w * .17, -w * .19); line(p, w * .24, al(sh(d.col, .8), .85)); g.restore();
    }
  }));
}

/* ---------- nido de fideos ---------- */
const NEST = [0, 172, 200, 216];
const nestR = n => NEST[Math.min(n.length, 3)] * (n.length ? Math.max(.55, Math.min(1, n.reduce((a, k) => a + (k.left ?? 1), 0) / n.length * .45 + .55)) : 0);
let nestCache = { key: '' };
function nestCanvas(noodles) {
  const key = JSON.stringify(noodles.map(n => [n.id, n.seed, Math.round(n.done * 5), Math.round((n.left ?? 1) * 10)]));
  if (nestCache.key === key) return nestCache.c;
  const RR = 240, c = mk(RR * 2 * 2), x = c.getContext('2d'); x.scale(2, 2); x.translate(RR, RR);
  const nr = nestR(noodles);
  noodles.forEach((n, ni) => withCtx(x, n.seed, () => {
    const d = NOOD[n.id], soft = clamp(n.done, .2, 1.8), w = d.w * lerp(.86, 1.22, clamp((soft - .3) / 1.4, 0, 1));
    const cols = (d.cols || [d.col]).map(q => soft > 1.4 ? sh(q, .22) : soft < .5 ? mx(q, '#f2c14a', .12) : q);
    const lay = noodles.length > 1 ? nr * (1 - ni * .16) : nr, nb = Math.round((30 - ni * 4) * (.35 + .65 * (n.left ?? 1)));
    for (let b = 0; b < nb; b++) {
      const top = b > nb - 7, ca = rnd(TAU), cr = lay * (top ? rnd(0, .4) : rnd(.15, .68)), cx = Math.cos(ca) * cr, cy = Math.sin(ca) * cr;
      const ar = lay * (top ? rnd(.42, .75) : rnd(.24, .62)), a0 = rnd(TAU), sw = top ? rnd(1.9, 3) : rnd(1.6, 3.8), N = d.flat ? 3 : clamp(Math.round(46 / w), 4, 11), ph = rnd(TAU), dir = R() < .5 ? 1 : -1;
      const dark = lerp(.24, 0, b / nb);
      for (let s = 0; s < N; s++) {
        const pts = [], rr = ar + (s - N / 2) * w * 1.04, col = d.cols ? cols[(s + b) % cols.length] : cols[0];
        if (rr < 5) continue;
        for (let k = 0; k <= 22; k++) {
          const t = a0 + dir * (k / 22) * sw, q = rr + Math.sin(k * d.freq * .9 + ph + s * .22) * d.wav + Math.sin(k * .5 + s) * 1.1;
          let X = cx + Math.cos(t) * q, Y = cy + Math.sin(t) * q; const D = Math.hypot(X, Y), lim = lay * .97; if (D > lim) { const z = lim - (D - lim) * .28; X *= z / D; Y *= z / D; } pts.push([X, Y]);
        }
        const p = smooth(pts), cc = dark ? mx(col, '#7a4512', dark) : col;
        if (s === 0) { g.save(); g.translate(2.4, 3.4); line(p, w + 4, 'rgba(70,30,4,.25)'); g.restore(); }
        line(p, w + 1.5, d.glass ? 'rgba(120,132,124,.55)' : al(sh(col, lum(col) < .2 ? .25 : -.5), .85));
        line(p, w, d.glass ? al(cc, .6) : cc);
        g.save(); g.translate(-w * .15, -w * .17); line(p, w * (d.flat ? .5 : .3), al(sh(col, .75), d.glass ? .9 : lum(col) < .2 ? .4 : .7)); g.restore();
      }
    }
  }));
  nestCache = { key, c }; return c;
}

/* ---------- base: vajilla + caldo + fideos ---------- */
const brothR = l => l <= 0 ? 0 : lerp(R_BOT, R_FULL, Math.pow(clamp(l, 0, 1), .62));
function drawBowlBase(x, B, broth, noodles) {
  withCtx(x, 9, () => {
    const S = B.shape, out = ringP(R_OUT, S), inn = ringP(R_IN, S);
    if (S === 'gato') [-1, 1].forEach(s => at(0, 0, s * .52, () => { const e = smooth([[-82, -268], [-66, -300], [-22, -402], [0, -414], [22, -402], [66, -300], [82, -268]], true); vol(e, B.out, { b: 420, d: 6 }); fill(smooth([[-44, -300], [-12, -376], [0, -384], [12, -376], [44, -300]], true), B.pc); }));
    if (S === 'cazuela') [-1, 1].forEach(s => { const e = rrect(s > 0 ? 290 : -392, -72, 102, 144, 46); vol(e, B.out, { b: 400, d: 6 }); fill(rrect(s > 0 ? 322 : -364, -38, 42, 76, 21), 'rgba(30,10,0,.42)'); });
    if (S === 'instantaneo') { const l = smooth([[-240, -190], [-230, -330], [-120, -404], [40, -414], [190, -380], [250, -300], [226, -200], [100, -250], [-80, -260]], true); vol(l, '#d5dbde', { b: 420, d: 6 }); inside(l, () => { for (let i = 0; i < 12; i++) line([[-240 + i * 44, -420], [-200 + i * 40, -200]], 2, 'rgba(255,255,255,.55)'); }); }
    // labio exterior
    vol(out, B.out, { b: 320, d: 7, hi: .34, lo: .4, w: 2 });
    line(ringP(312, S), 3, al(sh(B.out, .6), .5));
    // pared interior cóncava
    fill(inn, B.in);
    inside(inn, () => {
      PATTERNS[B.pat][1](B.pc, S);
      fill(oval(330), rgrad(20, 24, 90, 330, al(mx(B.in, '#7a3a14', .4), .3), al(mx(B.in, '#7a3a14', .2), .12), al(mx(B.in, '#7a3a14', .4), .12)));
      g.fillStyle = grad(-230, -230, 230, 230, 'rgba(70,24,4,.3)', 'rgba(70,24,4,.02)', 'rgba(255,252,240,.36)'); g.fillRect(-330, -330, 660, 660);
      line(oval(R_BOT + 4), 3, al(sh(B.in, -.4), .22));
      if (B.msg) { g.fillStyle = B.pc; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = B.msg.split('\n'); const fs = Math.min(78, 205 / Math.max(...L.map(t => [...t].reduce((a, q) => a + (/[ -ÿ]/.test(q) ? .66 : 1.03), 0)))); g.font = `${fs}px "Dela Gothic One", "Arial Black", sans-serif`; L.forEach((t, i) => g.fillText(t, 0, (i - (L.length - 1) / 2) * fs * 1.15 + 2)); }
    });
    line(ringP(R_IN + 1, S), 4.5, al(sh(B.out, .5), .75)); line(ringP(R_IN - 2, S), 2, 'rgba(50,16,4,.35)');
  });
  // dibujo a mano del jugador
  if (B.paint && B.paint.length) withCtx(x, 1, () => inside(ringP(R_OUT - 1, B.shape), () => B.paint.forEach(k => symLoop(x, k.sym, () => { const p = smooth(k.p); line(p, k.w, k.c); g.save(); g.translate(-k.w * .15, -k.w * .15); line(p, k.w * .22, 'rgba(255,255,255,.28)'); g.restore(); }))));
  drawBroth(x, B, broth, noodles);
}
function drawBroth(x, B, b, noodles) {
  const rb = brothR(b.lvl), nr = nestR(noodles), S = B.shape;
  withCtx(x, 21, () => {
    if (rb) {
      const p = ringP(rb, S), a = lerp(.66, 1, b.cloud), c = css(b.col);
      fill(p, al(c, a));
      inside(p, () => {
        fill(oval(rb + 20), rgrad(0, 0, rb * .2, rb * 1.05, al(mx(c, '#8a3d08', .3), .26), al(sh(c, .1), .12), al(sh(c, .34), .42)));
        g.save(); g.translate(9, 12); line(p, 26, al(mx(c, '#5a2408', .6), .13)); g.restore(); g.save(); g.translate(4, 6); line(p, 12, al(mx(c, '#5a2408', .6), .22)); g.restore();
        g.save(); g.translate(-2, -2.5); line(p, 5, al(sh(c, .75), .55)); g.restore();
        const n = Math.round(b.oil * 120);
        for (let i = 0; i < n; i++) { const t = rnd(TAU), q = Math.sqrt(rnd(.1, 1)) * rb * .97, r = rnd(1.6, 4) + (R() < .22 ? rnd(3, 9) : 0), X = Math.cos(t) * q, Y = Math.sin(t) * q; fill(oval(r, undefined, X, Y), al(sh(c, .3), .3)); line(oval(r, undefined, X, Y), 1, al(sh(c, -.35), .4)); fill(oval(r * .3, r * .2, X - r * .35, Y - r * .4, -.7), 'rgba(255,255,255,.75)'); }
        if (b.cloud > .5) for (let i = 0; i < 70; i++) { const t = rnd(TAU), q = rb - rnd(2, 15) * rnd(); fill(oval(rnd(1.2, 3.6), undefined, Math.cos(t) * radiusAt(t, q, S), Math.sin(t) * radiusAt(t, q, S)), al(sh(c, .7), .75)); }
        (b.bits || []).forEach((id, i) => { for (let k = 0; k < 2; k++) { const t = rnd(TAU), q = rnd(nr ? .86 : .3, .95) * rb; at(Math.cos(t) * q, Math.sin(t) * q, rnd(TAU), () => { g.globalAlpha = .75; const s = baseSprite(id, i % 4), z = .3; g.drawImage(s.c, -s.r * z, -s.r * z, s.r * 2 * z, s.r * 2 * z); g.globalAlpha = 1; }); } });
      });
    }
    if (nr) {
      const nc = nestCanvas(noodles);
      g.save(); g.shadowColor = 'rgba(60,20,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 8; g.drawImage(nc, -240, -240, 480, 480); g.restore();
      if (rb) { // hundir los bordes del nido
        const c = css(b.col), deep = clamp(b.lvl * 1.1, .2, 1);
        inside(ringP(rb, S), () => { fill(oval(nr + 24), rgrad(0, 0, nr * lerp(.82, .42, deep), nr + 8, al(c, 0), al(c, .5 * deep), al(c, .93))); });
      }
    }
    if (rb) { inside(ringP(rb, S), () => { line(arcP(rb * .9, 3.55, 4.5), 7, 'rgba(255,255,255,.2)'); line(arcP(rb * .9, 4.6, 4.75), 7, 'rgba(255,255,255,.2)'); line(arcP(rb * .93, .6, 1.1), 4, 'rgba(255,255,255,.14)'); }); }
  });
}
/* ---------- composición completa ---------- */
const CH = 430;                       // media anchura del lienzo del cuenco
const inBowl = (x, y) => Math.hypot(x, y) < R_OUT - 6;
function drawLayer(x, L, res, ramen) {
  if (L.t === 'i') {
    const d = Math.hypot(L.x, L.y), rb = brothR(ramen.broth.lvl), nr = nestR(ramen.noodles);
    if (rb && d < rb - 4 && d > nr * .93 && !L.dry) drawSunk(x, L, res, css(ramen.broth.col)); else drawItem(x, L, res);
  } else if (L.t === 's') drawSpr(x, L); else drawSauce(x, L);
}
