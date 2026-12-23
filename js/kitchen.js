/* La cocina: estado de la partida, cámara, aparatos, partículas y bucle de dibujo. */
const $ = s => document.querySelector(s);
const cv = $('#cv'), cx = cv.getContext('2d');
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SCENES = { cuenco: 'Cuenco', caldo: 'Caldo', fideos: 'Fideos', fuegos: 'Fuegos', emplatar: 'Emplatar', servir: 'Servir' };
const ORDER = Object.keys(SCENES), KITCH = { caldo: 1, fideos: 1, fuegos: 1 };
const HEAT = ['Apagado', 'Suave', 'Medio', 'Fuerte'];
const G = {
  mode: 'libre', scene: 'emplatar', prev: null, tr: 1, dir: 1, ram: newRamen(),
  tool: 'mano', hand: null, held: null, sel: null, sym: 1, nozzle: 9, loose: true, hist: [], fut: [],
  heat: 2, stir: 0, swirl: 0, potCol: [207, 227, 223], blobs: [], ladle: null, baskets: [null, null, null], grill: [],
  paint: { on: false, c: '#1d3f74', w: 14, sym: 8 }, stroke: null, cut: null, torch: null, mouse: { x: -999, y: -999, over: false }, pour: null, eat: [],
  client: null, order: null, served: null, parts: [], cheer: 0, day: { tips: 0 }
};
let W = 800, H = 600, DPR = 1, LAY = {}, last = 0, clock = 0;

/* ---------- disposición y cámara ---------- */
const KS = .8;
function layout() {
  const w = cv.clientWidth || 800, h = cv.clientHeight || 600; W = w; H = h; DPR = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR);
  const wide = w / h > 1.02, dev = wide ? { x: -272, y: 0 } : { x: 0, y: -272 }, b = wide ? { x: 330, y: 20, s: KS } : { x: 0, y: 286, s: KS }, view = wide ? [-548, -300, 606, 300] : [-300, -550, 300, 556];
  LAY = { cuenco: { b: { x: 0, y: 0, s: 1 }, view: [-352, -352, 352, 352] }, emplatar: { b: { x: 0, y: 0, s: 1 }, view: wide ? [-372, -352, 372, 352] : [-330, -372, 330, 372] }, servir: { b: { x: 0, y: 70, s: .82 }, view: [-360, -430, 360, 356] } };
  for (const k in KITCH) LAY[k] = { b, view, d: dev };
  for (const k in LAY) { const v = LAY[k].view, z = Math.min(w / (v[2] - v[0]), h / (v[3] - v[1])); LAY[k].k = z; LAY[k].ox = w / 2 - (v[0] + v[2]) / 2 * z; LAY[k].oy = h / 2 - (v[1] + v[3]) / 2 * z; }
  const r = clamp(LAY.emplatar.k * DPR, .8, 2); if (Math.abs(r - Res) > .02) { Res = r; dirty('all'); } tableDirty = true;
}
const world = (px, py, s = G.scene) => [(px - LAY[s].ox) / LAY[s].k, (py - LAY[s].oy) / LAY[s].k];
const toBowl = (px, py, s = G.scene) => { const [x, y] = world(px, py, s), b = LAY[s].b; return [(x - b.x) / b.s, (y - b.y) / b.s]; };
const bowlPx = (x, y, s = G.scene) => { const L = LAY[s]; return [L.ox + (L.b.x + x * L.b.s) * L.k, L.oy + (L.b.y + y * L.b.s) * L.k]; };

/* ---------- lienzos del cuenco ---------- */
let Res = 1, baseCv = mk(2), comp = mk(2), tableCv = mk(2), shadowCv = mk(2), baseDirty = true, compDirty = true, tableDirty = true, shadowKey = '';
const TX = 760, TY = 580;
function dirty(w = 'layers') { if (w !== 'layers') baseDirty = true; compDirty = true; tableDirty = true; }
function compose() {
  const S = Math.round(CH * 2 * Res);
  if (baseDirty) { if (baseCv.width !== S) { baseCv.width = baseCv.height = S; } const x = baseCv.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); x.setTransform(Res, 0, 0, Res, S / 2, S / 2); drawBowlBase(x, G.ram.bowl, G.ram.broth, G.ram.noodles); baseDirty = false; }
  if (compDirty) { if (comp.width !== S) comp.width = comp.height = S; const x = comp.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); x.drawImage(baseCv, 0, 0); x.setTransform(Res, 0, 0, Res, S / 2, S / 2); G.ram.layers.forEach(L => { if (L.t !== 'i' || inBowl(L.x, L.y)) drawLayer(x, L, Res, G.ram); }); compDirty = false; }
}
function composeTable() {
  const r = Math.min(1.5, Res), w = Math.round(TX * 2 * r), h = Math.round(TY * 2 * r); if (tableCv.width !== w) { tableCv.width = w; tableCv.height = h; }
  const x = tableCv.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.setTransform(r, 0, 0, r, w / 2, h / 2);
  G.ram.layers.forEach(L => { if (L.t === 'i' && !inBowl(L.x, L.y)) drawItem(x, L, r); }); tableDirty = false;
}
const appendTo = fn => { const x = comp.getContext('2d'); x.setTransform(Res, 0, 0, Res, comp.width / 2, comp.width / 2); fn(x); };
function bowlShadow() {
  const s = G.ram.bowl.shape; if (shadowKey === s) return; shadowKey = s; shadowCv.width = shadowCv.height = 480; const x = shadowCv.getContext('2d'); x.scale(.5, .5); x.translate(480, 480);
  x.shadowColor = 'rgba(24,8,2,.62)'; x.shadowBlur = 26; x.shadowOffsetX = 2000 * .5; x.translate(-2000, 0); x.fill(ringP(R_OUT - 2, s)); if (s === 'gato') { x.beginPath(); [-1, 1].forEach(k => { x.ellipse(k * 170, -300, 60, 60, 0, 0, TAU); }); x.fill(); }
}

/* ---------- partículas ---------- */
const puffCv = mk(128); { const x = puffCv.getContext('2d'), q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(.45, 'rgba(255,255,255,.34)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); }
const spawn = o => { if (G.parts.length < 260) G.parts.push(Object.assign({ t: 0, life: 1, x: 0, y: 0, vx: 0, vy: 0, r: 4, rot: 0, vr: 0 }, o)); };
function splash(px, py, col, n = 9, z = 1) { spawn({ k: 'ring', x: px, y: py, r: 16 * z, life: .55, c: sh(col, .55) }); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 50 + Math.random() * 130; spawn({ k: 'drop', x: px, y: py, vx: Math.cos(a) * v * z, vy: Math.sin(a) * v * z, r: (1.6 + Math.random() * 3) * z, life: .3 + Math.random() * .25, c: sh(col, .12) }); } }
function floatText(px, py, s, c = '#fff') { spawn({ k: 'text', x: px, y: py, vy: -46, life: 1.15, s, c }); }
function confetti(n = 60) { for (let i = 0; i < n; i++) spawn({ k: 'conf', x: W * Math.random(), y: -20 - Math.random() * H * .5, vx: (Math.random() - .5) * 60, vy: 150 + Math.random() * 190, r: 4 + Math.random() * 5, vr: (Math.random() - .5) * 12, life: 3.4, c: ['#ffd23f', '#fffaf0', '#ff8fb0', '#2ba99f', '#e8432f'][i % 5] }); }
const heart0 = heartP(9);
function drawParts(dt) {
  const A = G.parts; for (let i = A.length - 1; i >= 0; i--) {
    const p = A[i]; p.t += dt; if (p.t > p.life) { A.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; const q = p.t / p.life; cx.save(); cx.translate(p.x, p.y);
    if (p.k === 'ring') { cx.globalAlpha = 1 - q; cx.lineWidth = 2.4 * (1 - q) + .4; cx.strokeStyle = p.c; cx.beginPath(); cx.arc(0, 0, p.r * (.5 + q * 2.4), 0, TAU); cx.stroke(); }
    else if (p.k === 'drop') { p.vx *= .93; p.vy *= .93; cx.globalAlpha = 1 - q * .5; cx.fillStyle = p.c; cx.beginPath(); cx.arc(0, 0, p.r * (1 - q * .6), 0, TAU); cx.fill(); }
    else if (p.k === 'puff') { cx.globalAlpha = Math.sin(Math.PI * q) * p.a; const r = p.r * (1 + q * 1.3); if (p.dark) { cx.globalCompositeOperation = 'multiply'; cx.fillStyle = 'rgba(60,50,45,.8)'; cx.beginPath(); cx.arc(0, 0, r * .55, 0, TAU); cx.fill(); } else cx.drawImage(puffCv, -r, -r, r * 2, r * 2); }
    else if (p.k === 'text') { cx.globalAlpha = q < .7 ? 1 : (1 - q) / .3; cx.font = '19px "Dela Gothic One", sans-serif'; cx.textAlign = 'center'; cx.lineWidth = 5; cx.lineJoin = 'round'; cx.strokeStyle = '#241410'; cx.strokeText(p.s, 0, 0); cx.fillStyle = p.c; cx.fillText(p.s, 0, 0); }
    else if (p.k === 'conf') { cx.rotate(p.rot); cx.fillStyle = p.c; cx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r * Math.max(.15, Math.abs(Math.sin(p.t * 6)))); }
    else if (p.k === 'heart') { cx.globalAlpha = 1 - q; cx.scale(1 + q * .6, 1 + q * .6); cx.fillStyle = '#ff5b84'; cx.fill(heart0); cx.lineWidth = 1.6; cx.strokeStyle = '#8d1638'; cx.stroke(heart0); }
    else if (p.k === 'spark') { cx.globalAlpha = 1 - q; cx.fillStyle = p.c || '#ffd23f'; cx.beginPath(); cx.arc(0, 0, p.r * (1 - q), 0, TAU); cx.fill(); }
    cx.restore();
  }
}

/* ---------- aparatos ---------- */
const devC = {};
function dev(id, w, h, fn) { if (!devC[id]) { const c = mk(w * 1.6, h * 1.6), x = c.getContext('2d'); x.scale(1.6, 1.6); x.translate(w / 2, h / 2); withCtx(x, 4, fn); devC[id] = c; } cx.drawImage(devC[id], -w / 2, -h / 2, w, h); }
const steel = (p, b = 260) => { fill(p, grad(-b, -b, b, b, '#f0f4f5', '#aab5ba', '#dce3e5', '#8b979d')); };
const cast = (p, dy = 12) => { g.save(); g.shadowColor = 'rgba(20,20,20,.5)'; g.shadowBlur = 26; g.shadowOffsetY = dy; fill(p, '#667'); g.restore(); };

const POT_R = 214;
function drawPot(dt) {
  const L = LAY.caldo.d; cx.save(); cx.translate(L.x, L.y);
  dev('stove', 620, 620, () => { const p = rrect(-262, -262, 524, 524, 30); cast(p); vol(p, '#30343a', { b: 300, d: 6 }); fill(oval(250), '#1a1c20'); for (let i = 0; i < 6; i++) at(0, 0, i / 6 * TAU + .26, () => { vol(rrect(150, -11, 104, 22, 7), '#454a52', { b: 200, d: 3 }); }); });
  if (G.heat) withCtx(cx, null, () => { const n = 44; for (let i = 0; i < n; i++) { const a = i / n * TAU, f = 8 + G.heat * 5 + Math.sin(clock * 13 + i * 2.7) * 3.4; at(Math.cos(a) * 238, Math.sin(a) * 238, a + Math.PI / 2, () => { fill(oval(8.5, f, 0, 0), 'rgba(58,130,255,.85)'); fill(oval(4.2, f * .55, 0, 3), 'rgba(190,232,255,.95)'); }); } });
  dev('pot', 640, 640, () => { [-1, 1].forEach(s => { const h = rrect(s > 0 ? 214 : -292, -46, 78, 92, 34); cast(h, 8); steel(h, 200); line(h, 2, '#5a666b'); fill(rrect(s > 0 ? 238 : -266, -24, 28, 48, 14), '#22262b'); }); cast(oval(240), 10); steel(oval(240), 240); line(oval(240), 2, '#56636a'); fill(oval(226), '#5f6b71'); fill(oval(222), grad(-200, -200, 200, 200, '#58646a', '#8d9aa0', '#d5dde0')); });
  // líquido
  const M = G.mix, full = M.vol > 0, r = full ? POT_R - 44 / (1 + M.vol * .55) : 0; for (let i = 0; i < 3; i++) G.potCol[i] += (M.col[i] - G.potCol[i]) * Math.min(1, dt * (1.1 + Math.abs(G.stir) * 1.6));
  G.stir *= Math.pow(.28, dt); G.swirl += G.stir * dt;
  if (full) withCtx(cx, null, () => {
    const c = css(G.potCol), p = oval(r); fill(p, c);
    inside(p, () => {
      fill(p, rgrad(-20, -20, 20, r, al(sh(c, .25), .5), al(c, .1), al(mx(c, '#3a1404', .5), .4)));
      g.save(); g.rotate(G.swirl);
      G.blobs = G.blobs.filter(b => (b.t += dt * (.4 + Math.abs(G.stir) * .8)) < 1);
      G.blobs.forEach(b => { const q = b.t; at(b.x, b.y, b.a, () => { g.globalAlpha = Math.pow(1 - q, 1.3) * .95; const R0 = 34 + q * 130; g.fillStyle = rgrad(0, 0, 0, R0, b.c, al(b.c, .75), al(b.c, 0)); g.beginPath(); g.ellipse(0, 0, R0, R0 * (.75 - q * .3), 0, 0, TAU); g.fill(); g.globalAlpha = 1; }); });
      const st = Math.min(1, Math.abs(G.stir) * .5) + .16; for (let i = 0; i < 7; i++) line(arcP(36 + i * 25, i * 1.3, i * 1.3 + 1.7 + st), 3.4, al(sh(c, i % 2 ? .4 : -.22), .2 * st + .06));
      const o = Math.round(M.oil * 34), rr = mulberry(5); for (let i = 0; i < o; i++) { const a = rr() * TAU, q = Math.sqrt(rr()) * r * .95, k = 3 + rr() * 9, X = Math.cos(a) * q, Y = Math.sin(a) * q; fill(oval(k, undefined, X, Y), al(sh(c, .35), .35)); line(oval(k, undefined, X, Y), 1, al(sh(c, -.35), .35)); fill(oval(k * .3, k * .2, X - k * .3, Y - k * .4), 'rgba(255,255,255,.6)'); }
      g.restore();
      G.ram.pot.items.forEach((it, i) => { const a = it.pa + G.swirl * (.75 + (i % 4) * .09), q = it.pr * r / POT_R, s = spriteOf(it), z = .72; g.save(); g.translate(Math.cos(a) * q, Math.sin(a) * q + Math.sin(clock * 2 + i) * 1.5); g.rotate(a + it.rot); g.scale(z, z); g.fillStyle = al(sh(c, .4), .35); g.beginPath(); g.ellipse(0, 0, ING[it.id].r * .9, ING[it.id].r * .8, 0, 0, TAU); g.fill(); g.drawImage(s.c, -s.r, -s.r, s.r * 2, s.r * 2); g.restore(); });
      if (G.heat) { const n = [0, 5, 16, 38][G.heat]; for (let i = 0; i < n; i++) { const ph = (clock * (.7 + (i % 5) * .16) + i * .37) % 1, a = i * 2.4 + Math.floor(clock * .7 + i * .37), q = r * (.3 + .66 * ((i * .618) % 1)), k = (4 + (i % 4) * 3) * Math.sin(ph * Math.PI); if (k > .5) { const X = Math.cos(a) * q, Y = Math.sin(a) * q; fill(oval(k, undefined, X, Y), al(sh(c, .4), .5)); line(oval(k, undefined, X, Y), 1.2, al(sh(c, -.3), .4)); fill(oval(k * .28, undefined, X - k * .3, Y - k * .3), 'rgba(255,255,255,.8)'); } } }
      g.save(); g.translate(8, 11); line(p, 24, 'rgba(50,20,5,.2)'); g.restore();
    });
    line(arcP(r - 16, 3.6, 4.6), 6, 'rgba(255,255,255,.35)');
  });
  cx.restore();
  // cucharón
  const l = G.ladle, a = l ? [l.x, l.y, l.full] : [L.x + 92, L.y + 78, full]; cx.save(); cx.translate(a[0], a[1]); cx.rotate(l ? .72 : .72); withCtx(cx, null, () => { const inPot = Math.hypot(a[0] - L.x, a[1] - L.y) < POT_R; g.save(); if (!inPot) { g.shadowColor = 'rgba(20,10,5,.45)'; g.shadowBlur = 22; g.shadowOffsetX = 18; g.shadowOffsetY = 26; } fill(rrect(38, -8, 214, 16, 8), '#98a5ab'); fill(oval(50), '#98a5ab'); g.restore(); steel(rrect(38, -8, 214, 16, 8), 120); line(rrect(38, -8, 214, 16, 8), 1.6, '#5a666b'); steel(oval(50), 50); line(oval(50), 1.8, '#5a666b'); fill(oval(42), a[2] ? sh(css(G.potCol), -.12) : '#7d8a90'); if (a[2]) { fill(oval(39), css(G.potCol)); line(arcP(28, 3.4, 4.6), 4, 'rgba(255,255,255,.5)'); } else line(arcP(30, .3, 1.5), 6, 'rgba(255,255,255,.4)'); fill(oval(5, undefined, 240, 0), '#3b4449'); }); cx.restore();
}

const BASK = [[-132, -96], [132, -96], [0, 118]], BR = 100;
function doneName(d) { return d < .3 ? 'Crudo' : d < .55 ? 'Muy firme' : d < .82 ? 'Firme' : d < 1.18 ? 'En su punto' : d < 1.5 ? 'Blando' : 'Pasado'; }
const doneCol = d => d < .3 ? '#8fb6c9' : d < .82 ? '#f2b43a' : d < 1.18 ? '#3fae62' : d < 1.5 ? '#ee8b2c' : '#cf2b1d';
const rawC = {};
function bundleSprite(id) { if (!rawC[id]) { const c = mk(240), x = c.getContext('2d'); x.scale(2, 2); x.translate(60, 60); withCtx(x, 3, () => ING[id].draw()); rawC[id] = c; } return rawC[id]; }
function drawBasket(b, x, y, lift) {
  cx.save(); cx.translate(x, y); if (lift) { cx.shadowColor = 'rgba(20,10,5,.45)'; cx.shadowBlur = 24 * DPR * .6; cx.shadowOffsetX = 16; cx.shadowOffsetY = 26; }
  dev('basket', 330, 330, () => { at(0, 0, -Math.PI / 4, () => { steel(rrect(88, -9, 74, 18, 8), 120); line(rrect(88, -9, 74, 18, 8), 1.6, '#4b575d'); vol(rrect(118, -11, 44, 22, 9), '#c2251c', { b: 160 }); }); line(oval(BR - 5), 11, '#66737a'); line(oval(BR - 5), 7, '#d5dde0'); line(oval(BR - 7), 2, '#fff'); inside(oval(BR - 9), () => { for (let i = -9; i <= 9; i++) { line([[i * 11, -100], [i * 11, 100]], 1.5, 'rgba(235,242,244,.65)'); line([[-100, i * 11], [100, i * 11]], 1.5, 'rgba(235,242,244,.65)'); } }); });
  cx.shadowColor = 'transparent';
  if (b) { const j = lift ? 0 : Math.sin(clock * 5 + x) * 1.6, s = 92 * (1 + Math.min(.1, b.done * .07)); cx.save(); cx.rotate(b.a + (lift ? 0 : clock * .12)); cx.drawImage(bundleSprite(b.id), -s + j, -s, s * 2, s * 2); cx.restore(); if (!lift) { cx.fillStyle = 'rgba(206,226,222,.3)'; cx.beginPath(); cx.arc(0, 0, BR - 10, 0, TAU); cx.fill(); } }
  cx.restore();
}
function basketMeter(b, x, y, lift) {
  cx.save(); cx.translate(x, y); cx.lineCap = 'round'; cx.lineWidth = 13; cx.strokeStyle = 'rgba(30,20,16,.75)'; cx.beginPath(); cx.arc(0, 0, BR + 11, -Math.PI / 2, TAU - Math.PI / 2); cx.stroke();
  cx.lineWidth = 7; const seg = [[0, .3], [.3, .82], [.82, 1.18], [1.18, 1.5], [1.5, 1.8]]; seg.forEach(([a, c]) => { const e = Math.min(c, b.done); cx.strokeStyle = al(doneCol((a + c) / 2), .3); cx.lineCap = 'butt'; cx.beginPath(); cx.arc(0, 0, BR + 11, -Math.PI / 2 + a / 1.8 * TAU, -Math.PI / 2 + c / 1.8 * TAU); cx.stroke(); if (e > a) { cx.strokeStyle = doneCol((a + c) / 2); cx.beginPath(); cx.arc(0, 0, BR + 11, -Math.PI / 2 + a / 1.8 * TAU, -Math.PI / 2 + e / 1.8 * TAU); cx.stroke(); } });
  const t = lift ? (b.water > .45 ? 'Sacúdelo' : b.water > .15 ? 'Un poco más' : 'Escurrido') : doneName(b.done), k = 1 / LAY.fideos.k; cx.scale(k, k); cx.font = '700 15px "M PLUS Rounded 1c", sans-serif'; const w = cx.measureText(t).width + 22; cx.fillStyle = lift ? '#1b57a9' : doneCol(b.done); const Y = (BR + 11) / k * -1 + (lift ? -8 : 0); rr2(-w / 2, Y - 13, w, 26, 13); cx.fill(); cx.lineWidth = 2; cx.strokeStyle = '#241410'; cx.stroke(); cx.fillStyle = lift ? '#fff' : '#241410'; if (!lift && b.done > 1.5) cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(t, 0, Y + 1); cx.restore();
}
function rr2(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
function drawBoiler() {
  const L = LAY.fideos.d; cx.save(); cx.translate(L.x, L.y);
  dev('boiler', 620, 620, () => { const p = rrect(-262, -262, 524, 524, 26); cast(p); steel(p, 280); line(p, 2, '#5a666b'); fill(rrect(-240, -240, 480, 480, 20), '#5c6a70'); fill(rrect(-234, -232, 470, 466, 17), grad(-200, -220, 200, 220, '#8fb3b1', '#bcd8d2', '#d6e9e2')); });
  withCtx(cx, null, () => { for (let i = 0; i < 40; i++) { const ph = (clock * (.8 + (i % 5) * .2) + i * .37) % 1, s = i * 7.13 + Math.floor(clock * .8 + i * .37) * 3.3, X = Math.sin(s) * 214, Y = Math.cos(s * 1.7) * 210, k = (4 + (i % 4) * 3.4) * Math.sin(ph * Math.PI); fill(oval(k, undefined, X, Y), 'rgba(255,255,255,.4)'); line(oval(k, undefined, X, Y), 1.2, 'rgba(70,120,118,.4)'); } g.save(); g.translate(7, 9); line(rrect(-234, -232, 470, 466, 17), 18, 'rgba(30,60,60,.16)'); g.restore(); });
  BASK.forEach(([x, y], i) => { const h = G.held && G.held.basket === i; if (h) { cx.globalAlpha = .4; } drawBasket(h ? null : G.baskets[i], x, y, false); cx.globalAlpha = 1; });
  BASK.forEach(([x, y], i) => { const b = G.baskets[i]; if (b && !(G.held && G.held.basket === i)) basketMeter(b, x, y, false); }); cx.restore();
}

const GR = { plancha: [-250, -256, 500, 288], freidora: [-226, 66, 452, 172] };
const zoneAt = (x, y) => { for (const k in GR) { const [a, b, w, h] = GR[k]; if (x > a - 8 && x < a + w + 8 && y > b - 8 && y < b + h + 8) return k; } return null; };
function drawGrill() {
  const L = LAY.fuegos.d; cx.save(); cx.translate(L.x, L.y);
  dev('grill', 620, 620, () => {
    const p = rrect(-266, -272, 532, 544, 24); cast(p); steel(p, 280); line(p, 2, '#5a666b');
    fill(rrect(-254, -260, 508, 296, 12), '#23262b'); fill(rrect(-246, -252, 492, 280, 8), grad(-240, -240, 240, 40, '#5b6068', '#3a3e45', '#4c5159', '#2d3036')); inside(rrect(-246, -252, 492, 280, 8), () => { for (let i = 0; i < 80; i++) line([[rnd(-250, 250), rnd(-252, 28)], [rnd(-250, 250), rnd(-252, 28)]], .7, 'rgba(255,255,255,.035)'); fill(oval(170, 80, -40, -130, -.3), rgrad(-40, -130, 10, 170, 'rgba(255,190,120,.16)', 'rgba(255,190,120,0)')); });
    [-190, -110].forEach((x, i) => { vol(oval(13, undefined, x - 40 + i * 40, 50), '#2a2d32', { b: 40 }); line([[x - 40 + i * 40, 50], [x - 40 + i * 40, 40]], 3, '#ffd23f'); }); fill(rrect(80, 41, 160, 16, 8), '#79858b');
    fill(rrect(-240, 62, 480, 190, 20), '#5c676d'); fill(rrect(-230, 72, 460, 172, 15), grad(-200, 60, 200, 240, '#d98f17', '#f3b63a', '#e09a1c'));
  });
  withCtx(cx, null, () => { const busy = G.grill.some(i => i.zone === 'freidora'); for (let i = 0; i < (busy ? 34 : 10); i++) { const ph = (clock * (busy ? 1.5 : .5) + i * .29) % 1, s = i * 5.7 + Math.floor(clock * (busy ? 1.5 : .5) + i * .29) * 2.1; fill(oval(2 + (i % 3) * 1.7 * Math.sin(ph * 3.1), undefined, Math.sin(s) * 214, 158 + Math.cos(s * 1.9) * 74), 'rgba(255,236,170,.6)'); } });
  G.grill.forEach(it => { if (G.held && G.held.it === it) return; if (it.zone === 'freidora') withCtx(cx, null, () => { const r = ING[it.id].r * K(it) * KS; for (let i = 0; i < 13; i++) { const a = i / 13 * TAU + clock * .4, k = r * (.92 + .16 * Math.sin(clock * 9 + i * 2)); fill(oval(3 + (i % 3) * 2, undefined, it.x + Math.cos(a) * k, it.y + Math.sin(a) * k), 'rgba(255,244,196,.75)'); } }); cx.save(); if (it.flip > 0) { cx.translate(it.x, it.y); cx.scale(1, Math.max(.05, Math.abs(Math.cos(it.flip * Math.PI)))); cx.translate(-it.x, -it.y - Math.sin(it.flip * Math.PI) * 26); } const c = cxItem(it); c.s = it.s * KS; drawItem(cx, c, LAY.fuegos.k * DPR, it.flip > 0 ? .4 : 0); cx.restore(); });
  G.grill.forEach(it => { if (G.held && G.held.it === it) return; cookMeter(it); }); cx.restore();
}
/* el sprite se cachea por objeto: se devuelve un clon ligado al original */
function cxItem(it) { const c = it._c || (Object.defineProperty(it, '_c', { value: {}, enumerable: false, writable: true }), it._c); return Object.assign(c, it); }
function cookMeter(it) {
  const pl = it.zone === 'plancha', v = pl ? it.sear2 : it.fry, r = Math.min(74, ING[it.id].r * K(it) * KS * .8) + 9; cx.save(); cx.translate(it.x, it.y); cx.lineCap = 'round'; cx.lineWidth = 9; cx.strokeStyle = 'rgba(30,20,16,.7)'; cx.beginPath(); cx.arc(0, 0, r, -2.3, -.84); cx.stroke(); cx.lineWidth = 5; cx.strokeStyle = v < .55 ? '#f6e3b4' : v < 1.25 ? '#ffae2b' : '#ef2d1d'; cx.beginPath(); cx.arc(0, 0, r, -2.3, -2.3 + clamp(v / 1.6, .02, 1) * 1.46); cx.stroke();
  const t = pl ? (v > 1.4 ? '¡Se quema!' : v > .6 && it.sear < .4 ? 'Dale la vuelta' : '') : (v > 1.35 ? '¡Se quema!' : v > .6 ? 'Crujiente' : ''); if (t) { const k = 1 / LAY.fuegos.k; cx.translate(0, -r - 4); cx.scale(k, k); cx.font = '700 14px "M PLUS Rounded 1c", sans-serif'; const w = cx.measureText(t).width + 18; cx.fillStyle = v > 1.35 ? '#ef2d1d' : '#ffd23f'; rr2(-w / 2, -24, w, 24, 12); cx.fill(); cx.lineWidth = 2; cx.strokeStyle = '#241410'; cx.stroke(); cx.fillStyle = v > 1.35 ? '#fff' : '#241410'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(t, 0, -11); } cx.restore();
}

/* atrezo de la encimera: llena los bordes en pantallas anchas */
function props(L) {
  if (H / L.k < 640 || L.d.y) return;
  cx.save(); cx.translate(28, -460); dev('shelf', 2200, 330, () => {
    g.save(); g.shadowColor = 'rgba(20,10,5,.5)'; g.shadowBlur = 24; g.shadowOffsetY = 12; fill(rrect(-1120, -260, 2240, 392, 0), '#7a4728'); g.restore(); g.save(); g.scale(.5, .5); g.fillStyle = g.createPattern(tableTile('nogal'), 'repeat'); g.fillRect(-2240, -520, 4480, 784); g.restore(); fill(rrect(-1120, 122, 2240, 10, 0), '#b77a4c');
    const sh0 = fn => { g.save(); g.shadowColor = 'rgba(20,6,0,.5)'; g.shadowBlur = 14; g.shadowOffsetX = 5; g.shadowOffsetY = 9; fn(); g.restore(); };
    const sp = (id, x, y, r, s) => { const b = baseSprite(id, 1); at(x, y, r, () => sh0(() => g.drawImage(b.c, -b.r, -b.r, b.r * 2, b.r * 2)), s); };
    [['#2b66ad', '#f7fbff', -10], ['#c2251c', '#fdf6e8', 0], ['#26231f', '#e8432f', 8]].forEach(([o, n, k]) => at(-470 + k, 40 + k, 0, () => { sh0(() => fill(oval(82), o)); vol(oval(82), o, { b: 80, d: 5 }); fill(oval(74), n); fill(oval(74), rgrad(16, 18, 14, 78, 'rgba(255,255,255,.25)', 'rgba(40,10,0,.28)')); line(oval(62), 5, o); }));
    at(-190, 34, .03, () => { sh0(() => fill(rrect(-150, -76, 300, 152, 12), '#e0b983')); inside(rrect(-150, -76, 300, 152, 12), () => { g.save(); g.scale(.5, .5); g.fillStyle = g.createPattern(tableTile('haya'), 'repeat'); g.fillRect(-320, -170, 640, 340); g.restore(); }); vol(oval(8, undefined, 130, -54), '#8a5a2c', { b: 130 }); }); sp('puerro', -205, 4, .06, 1.25); sp('negi', -118, 72, 0, .8); at(-290, 74, -1.45, () => { const k = new Path2D('M-3 0 L15 5 L15 92 L-8 92 L-8 12Z'); sh0(() => fill(k, '#dfe6e9')); fill(k, grad(-10, 0, 18, 0, '#fdfeff', '#aeb9be')); line(k, 1.4, '#56626a'); vol(rrect(-8, 92, 23, 62, 7), '#3b2417', { b: 60 }); });
    sp('m_soja', 40, 50, .1, .95); sp('z_rayu', 134, 18, 0, .85); sp('z_mayo', 150, 92, 0, .8); sp('limon', 244, 72, .3, 1); sp('limon', 292, 30, 1, 1); sp('lima', 226, 16, .4, .9); sp('m_te', 410, 48, 0, .95); sp('ajo', 520, 84, .4, 1); sp('ajo', 566, 34, 1.3, .9);
  }); cx.restore();
  cx.save(); cx.translate(28, 452); dev('towel', 1300, 300, () => {
    const sh0 = fn => { g.save(); g.shadowColor = 'rgba(20,20,25,.45)'; g.shadowBlur = 16; g.shadowOffsetX = 5; g.shadowOffsetY = 9; fn(); g.restore(); };
    at(-420, 20, -.06, () => { const p = rrect(-150, -118, 300, 260, 6); sh0(() => fill(p, '#fff')); inside(p, () => { g.save(); g.scale(.5, .5); g.fillStyle = g.createPattern(tableTile('cuadrosa'), 'repeat'); g.fillRect(-320, -260, 640, 600); g.restore(); }); line([[-150, -66], [150, -66]], 3, 'rgba(20,50,100,.22)'); line(p, 1.4, 'rgba(40,60,90,.5)'); });
    const b = baseSprite('m_gato', 0); at(20, 26, .2, () => sh0(() => g.drawImage(b.c, -b.r, -b.r, b.r * 2, b.r * 2)), 1.12);
    at(330, 26, .04, () => { const p = rrect(-150, -104, 300, 190, 22); sh0(() => fill(p, '#9aa58e')); vol(p, '#9aa58e', { b: 150, d: 5 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = -112 + i * 56, y = -66 + j * 58; fill(oval(24, undefined, x, y), '#6f7b66'); if ((i * 3 + j) % 7 !== 4) { vol(oval(19, 21, x, y - 1), (i + j) % 3 ? '#f0d3ad' : '#fbf3e4', { b: 150, d: 4 }); gloss(x - 6, y - 8, 5, 3.4); } } });
  }); cx.restore();
}
/* ---------- fondo por estación ---------- */
const patC = {};
function backdrop(s, shift) {
  const id = KITCH[s] ? 'acero' : G.ram.table, L = LAY[s], k = L.k * .5; if (!patC[id]) patC[id] = cx.createPattern(tableTile(id), 'repeat');
  cx.save(); cx.beginPath(); cx.rect(shift, 0, W, H); cx.clip(); cx.save(); cx.translate(shift + L.ox, L.oy); cx.scale(k, k); cx.fillStyle = patC[id]; cx.fillRect(-L.ox / k, -L.oy / k, W / k, H / k); cx.restore();
  const v = cx.createLinearGradient(shift, 0, shift + W, H); v.addColorStop(0, 'rgba(255,248,225,.2)'); v.addColorStop(.45, 'rgba(255,248,225,0)'); v.addColorStop(1, 'rgba(30,8,0,.3)'); cx.fillStyle = v; cx.fillRect(shift, 0, W, H); cx.restore();
}
function sceneBack(s, shift, dt) {
  backdrop(s, shift); const L = LAY[s]; cx.save(); cx.translate(shift + L.ox, L.oy); cx.scale(L.k, L.k);
  if (KITCH[s]) props(L);
  if (s === 'caldo') drawPot(dt); else if (s === 'fideos') drawBoiler(); else if (s === 'fuegos') drawGrill(); else {
    if (s === 'servir') { withCtx(cx, null, () => { const y = -L.oy / L.k; fill(rrect(-900, y - 20, 1800, 124, 0), '#7a2a17'); fill(rrect(-900, y + 96, 1800, 15, 0), '#b5512a'); fill(rrect(-900, y + 111, 1800, 13, 0), 'rgba(20,5,0,.25)'); }); }
    if (G.ram.layers.some(q => q.t === 'i' && !inBowl(q.x, q.y))) { if (tableDirty) composeTable(); cx.save(); cx.translate(L.b.x, L.b.y); cx.scale(L.b.s, L.b.s); cx.drawImage(tableCv, -TX, -TY, TX * 2, TY * 2); cx.restore(); }
    if (s === 'servir' && G.client) { const c = clientSprite(G.client), ay = -302 + Math.sin(clock * 1.7) * 2 + (G.cheer > 0 ? -Math.abs(Math.sin(clock * 9)) * 13 : 0); const e = 1 - Math.pow(1 - clamp(G.arrive, 0, 1), 3); cx.save(); cx.translate(0, lerp(-300, 0, e) + ay); cx.scale(1.42, 1.42); cx.shadowColor = 'rgba(20,8,2,.45)'; cx.shadowBlur = 20 * DPR * L.k; cx.shadowOffsetY = 12 * DPR * L.k; cx.drawImage(c.c, -c.r, -c.r, c.r * 2, c.r * 2); cx.restore(); }
  }
  cx.restore();
}

/* ---------- fotograma ---------- */
function steam(dt) {
  if (CALM) return; const b = G.ram.broth.lvl; G.stT = (G.stT || 0) - dt; if (G.stT > 0) return; G.stT = .17;
  const p = (x, y, r, a) => spawn({ k: 'puff', x, y, r, a, life: 2.6 + Math.random() * 1.4, vx: (Math.random() - .5) * 16, vy: -12 - Math.random() * 14 });
  if (G.tr < 1) return; const L = LAY[G.scene], z = L.k;
  if (b > .1 && Math.random() < .75) { const a = Math.random() * TAU, q = Math.random() * 190; const [x, y] = bowlPx(Math.cos(a) * q, Math.sin(a) * q); p(x, y, 62 * z * L.b.s + 14, .17); }
  if (G.scene === 'caldo' && G.heat && G.mix.vol) p(L.ox + (L.d.x + (Math.random() - .5) * 300) * z, L.oy + (L.d.y + (Math.random() - .5) * 300) * z, 80 * z, .1 + G.heat * .05);
  if (G.scene === 'fideos') p(L.ox + (L.d.x + (Math.random() - .5) * 420) * z, L.oy + (L.d.y + (Math.random() - .5) * 420) * z, 76 * z, .2);
  if (G.scene === 'fuegos') G.grill.forEach(it => { const v = it.zone === 'plancha' ? it.sear2 : it.fry; if (Math.random() < .5) { spawn({ k: 'puff', x: L.ox + (L.d.x + it.x) * z, y: L.oy + (L.d.y + it.y) * z, r: 34 * z + v * 9, a: v > 1.35 ? .3 : .26, dark: v > 1.35, life: 1.5, vx: (Math.random() - .5) * 20, vy: -34 }); } });
}
function update(dt) {
  if (G.tr < 1) G.tr = CALM ? 1 : Math.min(1, G.tr + dt / .62);
  if (G.heat && G.mix.vol) G.ram.pot.body = Math.min(1, G.ram.pot.body + dt * G.heat / 95);
  let cook = 0, fr = 0; const vis = G.scene === 'fuegos';
  G.grill.forEach(it => { if (G.held && G.held.it === it) return; if (it.flip > 0) { it.flip -= dt * 2.6; if (it.flip <= 0) it.flip = 0; } const v = vis ? 1 : .35; if (it.zone === 'plancha') { it.sear2 = Math.min(1.9, it.sear2 + dt * .095 * v); cook++; } else { it.fry = Math.min(1.9, it.fry + dt * .1 * v); fr++; } });
  G.baskets.forEach((b, i) => { if (b && !(G.held && G.held.basket === i)) { const v = G.scene === 'fideos' ? 1 : .35; b.done = Math.min(1.8, b.done + dt / NOOD[b.id].time * v); if (!b.rang && b.done > .84 && G.scene === 'fideos') { b.rang = 1; Snd.fx('ding'); } } });
  Snd.loop('sizzle', vis && cook ? Math.min(.16, .06 + cook * .02) : 0); Snd.loop('fry', vis && fr ? Math.min(.2, .09 + fr * .025) : 0);
  Snd.loop('boil', G.scene === 'fideos' ? .34 : G.scene === 'caldo' && G.mix.vol ? G.heat * .15 : 0); Snd.loop('torch', G.torch ? .5 : 0); Snd.loop('pour', G.pour ? .16 : 0);
  if (G.pour) { const p = G.pour, q = Math.min(p.left, dt * .36); p.left -= q; pourInto(G.ram.broth, G.mix, q); dirty('base'); if (Math.random() < .5) { const a = Math.random() * TAU, z = Math.random() * 24, [x, y] = bowlPx(p.x + Math.cos(a) * z, p.y + Math.sin(a) * z); spawn({ k: 'ring', x, y, r: 12, life: .5, c: sh(css(G.mix.col), .5) }); } if (p.left <= .001) { G.pour = null; touch(); } }
  if (G.torch) torchTick(dt);
  G.mT = (G.mT || 0) + dt; if (G.mT > 1.2) { G.mT = 0; if (G.ram.broth.lvl > .1 && !KITCH[G.scene]) { let ch = false; G.ram.layers.forEach(L => { if (L.t === 'i' && ING[L.id].melt && inBowl(L.x, L.y) && (L.melt || 0) < .9) { const o = Math.round((L.melt || 0) * 6); L.melt = (L.melt || 0) + .03; if (Math.round(L.melt * 6) !== o) ch = true; } }); if (ch) dirty(); } }
  for (let i = G.eat.length - 1; i >= 0; i--) if ((G.eat[i].t += dt * 2.1) > 1) G.eat.splice(i, 1);
  if (G.cheer > 0) { G.cheer -= dt; if (Math.random() < dt * 9 && !CALM) spawn({ k: 'heart', x: W / 2 + (Math.random() - .5) * 240 * LAY.servir.k * 1.5, y: LAY.servir.oy - 250 * LAY.servir.k, vx: (Math.random() - .5) * 50, vy: -40 - Math.random() * 40, life: 1.3 }); }
  G.arrive = Math.min(1, (G.arrive || 0) + dt * 1.7);
}
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (document.hidden || G.paused) return; clock += dt; update(dt); render(dt); }
function render(dt) {
  cx.setTransform(DPR, 0, 0, DPR, 0, 0); const e = ease(G.tr), A = G.prev, B = G.scene;
  if (G.tr < 1 && A) { sceneBack(A, -G.dir * W * e, dt); sceneBack(B, G.dir * W * (1 - e), 0); } else sceneBack(B, 0, dt);
  // cuenco
  if (baseDirty || compDirty) compose(); bowlShadow(); const q = s => { const L = LAY[s]; return [L.ox + L.b.x * L.k, L.oy + L.b.y * L.k, L.k * L.b.s]; }; let P = q(B); if (G.tr < 1 && A) { const a = q(A); P = P.map((v, i) => lerp(a[i], v, e)); }
  cx.save(); cx.translate(P[0], P[1]); cx.scale(P[2], P[2]); cx.drawImage(shadowCv, -480 + 12, -480 + 26, 960, 960); cx.drawImage(comp, -CH, -CH, CH * 2, CH * 2);
  if (G.stroke) { if (G.stroke.t === 'p') drawSauce(cx, G.stroke); else if (G.stroke.c) cx.save(), cx.clip(ringP(R_OUT - 1, G.ram.bowl.shape)), withCtx(cx, null, () => symLoop(cx, G.stroke.sym, () => line(smooth(G.stroke.p), G.stroke.w, G.stroke.c))), cx.restore(); }
  cx.restore();
  overlay(P); if (!G.busySteam) steam(dt); drawParts(dt);
}
function overlay(P) {
  const s = G.scene, L = LAY[s], m = G.mouse; if (G.tr < 1) return;
  // selección
  if (G.sel && !G.held && G.tool === 'mano' && G.ram.layers.includes(G.sel) && (s === 'emplatar')) { const [x, y] = bowlPx(G.sel.x, G.sel.y), r = selR(G.sel); cx.save(); cx.translate(x, y); cx.setLineDash([7, 6]); cx.lineDashOffset = -clock * 14; cx.lineWidth = 4.5; cx.strokeStyle = 'rgba(36,20,16,.6)'; cx.beginPath(); cx.arc(0, 0, r, 0, TAU); cx.stroke(); cx.lineWidth = 2.4; cx.strokeStyle = '#ffd23f'; cx.stroke(); cx.setLineDash([]); cx.rotate(G.sel.rot - Math.PI / 4); cx.translate(r, 0); cx.beginPath(); cx.arc(0, 0, 13, 0, TAU); cx.fillStyle = '#ffd23f'; cx.fill(); cx.lineWidth = 2.4; cx.strokeStyle = '#241410'; cx.stroke(); cx.beginPath(); cx.arc(0, 0, 5.4, .6, 5.2); cx.lineWidth = 2; cx.stroke(); cx.restore(); }
  const drawHeld = (it, px, py, a = 1, lift = 1) => { const z = L.k * L.b.s; cx.save(); cx.globalAlpha = a; cx.translate(px, py); cx.scale(z, z); drawItem(cx, Object.assign(cxItem(it), { x: 0, y: 0 }), z * DPR * .8, lift); cx.restore(); };
  const h = G.held;
  if (h) {
    if (h.it) { const n = G.sym > 1 && h.fresh && s === 'emplatar' ? G.sym : 1, [bx, by] = toBowl(h.px, h.py); if (n > 1 && inBowl(bx, by)) for (let i = 1; i < n; i++) { const a = i / n * TAU, X = bx * Math.cos(a) - by * Math.sin(a), Y = bx * Math.sin(a) + by * Math.cos(a), [px, py] = bowlPx(X, Y); const o = h.it.rot; h.it.rot = o + a; drawHeld(h.it, px, py, .6, .6); h.it.rot = o; } drawHeld(h.it, h.px, h.py); }
    else if (h.basket !== undefined) { const b = G.baskets[h.basket], [x, y] = world(h.px, h.py); cx.save(); cx.translate(L.ox, L.oy); cx.scale(L.k, L.k); drawBasket(b, x, y, true); basketMeter(b, x, y, true); cx.restore(); }
    else if (h.id) { const d = ING[h.id]; cx.save(); cx.translate(h.px, h.py); const z = Math.max(.7, L.k * 1.1); cx.scale(z, z); cx.shadowColor = 'rgba(20,8,2,.45)'; cx.shadowBlur = 14 * DPR; cx.shadowOffsetX = 9 * DPR; cx.shadowOffsetY = 14 * DPR; if (d.kind === 'noodle') cx.drawImage(bundleSprite(h.id), -60, -60, 120, 120); else { const b = baseSprite(h.id, 0); cx.drawImage(b.c, -b.r, -b.r, b.r * 2, b.r * 2); } cx.restore(); }
  } else if (m.over && G.hand && (s === 'emplatar' || s === 'fuegos') && !G.stroke) { const d = ING[G.hand.id]; if (d.kind === 'item') drawHeld(G.hand.it, m.x, m.y, .8, .7); else { const z = L.k * L.b.s; cx.save(); cx.lineWidth = 2; cx.strokeStyle = '#fff'; cx.shadowColor = '#000'; cx.shadowBlur = 5; cx.beginPath(); cx.arc(m.x, m.y, d.kind === 'spr' ? d.sp * z : Math.max(4, G.nozzle * z * .5), 0, TAU); cx.stroke(); cx.restore(); } }
  if (s === 'cuenco' && G.paint.on && m.over) { cx.save(); cx.lineWidth = 2; cx.strokeStyle = '#fff'; cx.fillStyle = al(G.paint.c, .8); cx.beginPath(); cx.arc(m.x, m.y, Math.max(3, G.paint.w * L.k / 2), 0, TAU); cx.fill(); cx.stroke(); cx.restore(); }
  if (G.cut) { const c = G.cut; cx.save(); cx.lineCap = 'round'; cx.lineWidth = 5; cx.strokeStyle = 'rgba(36,20,16,.55)'; cx.beginPath(); cx.moveTo(c[0], c[1]); cx.lineTo(c[2], c[3]); cx.stroke(); cx.lineWidth = 2.4; cx.strokeStyle = '#fff'; cx.stroke(); cx.restore(); }
  if (s === 'emplatar' && m.over && !h && !G.hand && G.tool !== 'mano') toolCursor(m.x, m.y);
  G.eat.forEach(q => { const t = ease(q.t); cx.save(); cx.globalAlpha = 1 - Math.pow(q.t, 4); const X = lerp(q.x, W * .5, t), Y = lerp(q.y, H + 90, t); cx.translate(X, Y); cx.scale(1 + t * .5, 1 + t * .5); if (q.it) { const z = L.k * L.b.s; cx.scale(z, z); drawItem(cx, Object.assign(cxItem(q.it), { x: 0, y: 0 }), z * DPR * .6, 1); } sticks(); cx.restore(); });
}
const selR = it => { const L = LAY[G.scene]; return Math.max(30, ING[it.id].r * K(it) * (it.cut ? .72 : 1) * L.k * L.b.s * .98 + 7); };
function sticks() { withCtx(cx, null, () => [-1, 1].forEach(s => at(s * 7, 0, .5 + s * .035, () => { const p = poly([[-2.4, -14], [2.4, -14], [5, 210], [-5, 210]]); g.save(); g.shadowColor = 'rgba(20,8,2,.4)'; g.shadowBlur = 10; g.shadowOffsetX = 9; g.shadowOffsetY = 12; fill(p, '#b3261e'); g.restore(); line(p, 1.4, '#5a0d08'); line([[-1, 0], [-2, 190]], 1.2, 'rgba(255,190,170,.6)'); }))); }
function toolCursor(x, y) {
  cx.save(); cx.translate(x, y); withCtx(cx, null, () => {
    if (G.tool === 'cuchillo') at(0, 0, .6, () => { const p = new Path2D('M-3 0 L18 6 L18 108 L-8 108 L-8 14Z'); fill(p, grad(-10, 0, 20, 0, '#fdfeff', '#aeb9be')); line(p, 1.6, '#56626a'); vol(rrect(-8, 108, 25, 74, 8), '#6e3a1c', { b: 60 }); });
    else if (G.tool === 'soplete') { if (G.torch) { for (let i = 0; i < 3; i++) fill(oval(17 - i * 5 + Math.sin(clock * 40 + i) * 2, 25 - i * 7, 0, 0, .6), ['rgba(60,120,255,.4)', 'rgba(255,170,50,.6)', 'rgba(255,250,220,.95)'][i]); } at(0, 0, -.7, () => { g.translate(0, 22); vol(rrect(-6, 0, 12, 42, 4), '#d5b04a', { b: 40 }); vol(rrect(-14, 40, 28, 84, 10), '#2f6fc0', { b: 90 }); }); }
    else if (G.tool === 'palillos') sticks(); else if (G.tool === 'goma') { line(oval(18), 5, 'rgba(36,20,16,.5)'); line(oval(18), 2.4, '#fff'); }
  }); cx.restore();
}
