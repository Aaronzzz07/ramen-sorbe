/* Manos a la obra: punteros, herramientas y acciones sobre el ramen. */
G.mix = potMix(G.ram.pot);
let touchT = 0, saveT = 0;
/* algo ha cambiado: refresca paneles y guarda */
function touch() { clearTimeout(touchT); touchT = setTimeout(() => { UI.live(); }, 140); clearTimeout(saveT); saveT = setTimeout(save, 700); }
const pack = () => ({ ram: G.ram, mode: G.mode, scene: G.scene, client: G.client && G.client.id, order: G.orderI ?? 0, grill: G.grill, baskets: G.baskets });
function save() { try { localStorage.setItem('sorbe.actual', JSON.stringify(pack())); } catch (e) { } }

/* ---------- deshacer ---------- */
const slim = R => JSON.stringify(R);
function mark() { G.hist.push(slim(G.ram)); if (G.hist.length > 45) G.hist.shift(); G.fut = []; }
function jump(a, b) { if (!a.length || G.held) return; b.push(slim(G.ram)); G.ram = JSON.parse(a.pop()); G.sel = null; G.mix = potMix(G.ram.pot); dirty('all'); Snd.fx('tap'); touch(); UI.refresh(); }
const undo = () => jump(G.hist, G.fut), redo = () => jump(G.fut, G.hist);
function setRam(R, keep) { if (!keep) mark(); G.ram = R; G.sel = null; G.hand = null; G.served = null; G.mix = potMix(R.pot); G.potCol = [...G.mix.col]; dirty('all'); fontFor(R); touch(); UI.refresh(); }
/* las letras japonesas llegan por trozos: se piden antes de pintarlas */
function fontFor(R) { const t = R.bowl.msg + R.layers.map(l => l.ch || '').join('') + 'あ'; if (document.fonts && document.fonts.load) document.fonts.load('40px "Dela Gothic One"', t).then(f => { if (f.length) { for (const k of [...baseCache.keys()]) if (k.startsWith('letra')) { const o = baseCache.get(k); basePx -= o.c.width * o.c.height; baseCache.delete(k); } R.layers.forEach(l => sprCache.delete(l)); dirty('all'); } }).catch(() => { }); }

/* ---------- cambio de estación ---------- */
function goto(s) {
  if (s === G.scene || !SCENES[s]) return; if (G.held) cancelHeld(); G.prev = G.scene; G.dir = ORDER.indexOf(s) > ORDER.indexOf(G.scene) ? 1 : -1; G.scene = s; G.tr = 0; G.sel = null; G.cut = null; G.torch = null; G.ladle = null; G.tool = 'mano'; G.parts.length = 0;
  if (G.hand) { const k = ING[G.hand.id].kind; if (!(s === 'emplatar' || (s === 'fuegos' && k === 'item'))) G.hand = null; } if (s === 'servir') { G.served = null; G.arrive = G.mode === 'clientes' ? .4 : 0; if (!G.client) G.client = CLIENTS[Math.floor(Math.random() * CLIENTS.length)]; }
  Snd.fx('whoosh'); if (innerWidth < 900 || innerWidth < innerHeight) $('#ticket').classList.add('min'); UI.refresh(); touch();
}

/* ---------- la mano ---------- */
function take(id) {
  if (G.hand && G.hand.id === id) { G.hand = null; } else { const d = ING[id]; G.hand = { id, rot: 0, it: d.kind === 'item' ? mkItem(id, 0, 0, 0, 1) : null }; G.sel = null; G.tool = 'mano'; Snd.fx('grab'); }
  UI.tools(); UI.marks();
}
const nextHand = () => { const h = G.hand; if (!h || !h.it) return; const o = h.it; h.it = mkItem(h.id, 0, 0, h.rot + (G.loose ? (Math.random() - .5) * .7 : 0), o.s, { fl: o.fl }); };
function hit(bx, by) { for (let i = G.ram.layers.length - 1; i >= 0; i--) { const L = G.ram.layers[i]; if (L.t === 'i' && hitItem(L, bx, by)) return L; } return null; }
function hitItem(it, bx, by) {
  const dx = bx - it.x, dy = by - it.y, r = ING[it.id].r * K(it) * 1.15; if (dx * dx + dy * dy > r * r * (it.cut ? 1.6 : 1)) return false;
  const [lx, ly] = local(it, bx, by), s = spriteOf(it), px = Math.round((lx + s.r) * SS), py = Math.round((ly + s.r) * SS), t = 9; if (px < 0 || py < 0 || px >= s.c.width || py >= s.c.height) return false;
  const d = s.c.getContext('2d').getImageData(Math.max(0, px - t), Math.max(0, py - t), t * 2, t * 2).data; for (let i = 3; i < d.length; i += 16) if (d[i] > 60) return true; return false;
}
function local(it, bx, by) { const c = Math.cos(-it.rot), s = Math.sin(-it.rot), dx = bx - it.x, dy = by - it.y; return [(dx * c - dy * s) / K(it) * (it.fl ? -1 : 1) + (it.ox || 0), (dx * s + dy * c) / K(it) + (it.oy || 0)]; }
function toWorldB(it, lx, ly) { const x = (lx - (it.ox || 0)) * K(it) * (it.fl ? -1 : 1), y = (ly - (it.oy || 0)) * K(it), c = Math.cos(it.rot), s = Math.sin(it.rot); return [it.x + x * c - y * s, it.y + x * s + y * c]; }

function dropInBowl(it, fresh) {
  const n = fresh && inBowl(it.x, it.y) ? G.sym : 1, bc = css(G.ram.broth.col), rb = brothR(G.ram.broth.lvl), nr = nestR(G.ram.noodles);
  if (it.sear2 > it.sear) [it.sear, it.sear2] = [it.sear2, it.sear];
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, o = i ? mkItem(it.id, it.x * Math.cos(a) - it.y * Math.sin(a), it.x * Math.sin(a) + it.y * Math.cos(a), it.rot + a, it.s, { fl: it.fl, sear: it.sear, sear2: it.sear2, fry: it.fry }) : it; if (i && it.cut) Object.assign(o, { cut: it.cut, ox: it.ox, oy: it.oy, v: it.v }); if (it.ch) o.ch = it.ch;
    G.ram.layers.push(o); const d = Math.hypot(o.x, o.y), [px, py] = bowlPx(o.x, o.y); if (i < 4 && d < rb && d > nr * .9) { splash(px, py, bc, 8, clamp(ING[o.id].r / 52, .6, 1.5)); if (!i) Snd.fx('plop'); } else if (!i) Snd.fx(inBowl(o.x, o.y) ? 'soft' : 'clack');
  }
  dirty(); touch(); return it;
}
function cancelHeld() { const h = G.held; G.held = null; if (!h) return; if (h.it && h.from === 'bowl') { h.it.x = h.ox; h.it.y = h.oy; G.ram.layers.splice(h.idx, 0, h.it); dirty(); } }

/* ---------- punteros ---------- */
const ptr = new Map(); let pinch = null, act = null;
const rel = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const over = e => { const r = cv.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };

cv.addEventListener('pointerdown', e => {
  if (e.button > 1) return; e.preventDefault(); Snd.start(); document.activeElement && document.activeElement.blur && document.activeElement.blur();
  const [x, y] = rel(e); ptr.set(e.pointerId, [x, y]); G.mouse = { x, y, over: e.pointerType === 'mouse' };
  if (ptr.size === 2) { const it = (G.held && G.held.it) || G.sel; if (it && G.scene === 'emplatar') { const [a, b] = [...ptr.values()]; if (!G.held) mark(); pinch = { it, d: Math.hypot(a[0] - b[0], a[1] - b[1]), a: Math.atan2(b[1] - a[1], b[0] - a[0]), s: it.s, r: it.rot }; } return; }
  if (ptr.size > 1 || G.tr < 1) return; (DOWN[G.scene] || (() => { }))(x, y, e);
});
addEventListener('pointermove', e => {
  if (TR.id === e.pointerId) return trayMove(e);
  const [x, y] = rel(e), o = ptr.get(e.pointerId); if (e.pointerType === 'mouse') G.mouse = { x, y, over: e.target === cv }; if (!o) return; ptr.set(e.pointerId, [x, y]); G.mouse.x = x; G.mouse.y = y;
  if (pinch && ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch.it.s = clamp(pinch.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d, .35, 2.6); pinch.it.rot = pinch.r + Math.atan2(b[1] - a[1], b[0] - a[0]) - pinch.a; if (!G.held) dirty(); return; }
  if (act) act.move(x, y, x - o[0], y - o[1], e);
});
function endPtr(e, cancel) {
  if (TR.id === e.pointerId) return trayUp(e, cancel); if (!ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); if (pinch) { pinch = null; touch(); if (ptr.size) return; }
  if (act && !ptr.size) { const a = act, [x, y] = rel(e); act = null; a.up(x, y, cancel, e); } if (e.pointerType !== 'mouse') G.mouse.over = false;
}
addEventListener('pointerup', e => endPtr(e)); addEventListener('pointercancel', e => endPtr(e, true)); cv.addEventListener('pointerleave', () => { G.mouse.over = false; }); cv.addEventListener('contextmenu', e => e.preventDefault());

/* arrastre genérico de una pieza en la mano */
function carry(h, x, y) {
  G.held = Object.assign(h, { px: x, py: y }); Snd.fx('grab'); let lx = x, ly = y, sd = 0;
  return { move(nx, ny) { const h = G.held; if (!h) return; h.px = nx; h.py = ny; if (h.basket !== undefined) { const b = G.baskets[h.basket], v = Math.hypot(nx - lx, ny - ly); if (b) { const w0 = b.water; b.water = Math.max(0, b.water - v / 1500); sd += v; if (sd > 34 && w0 > .02) { sd = 0; for (let i = 0; i < 3; i++) spawn({ k: 'drop', x: nx + (Math.random() - .5) * 80 * LAY.fideos.k, y: ny + (Math.random() - .5) * 80 * LAY.fideos.k, vx: (nx - lx) * 5 + (Math.random() - .5) * 60, vy: (ny - ly) * 5 + 40, r: 2 + Math.random() * 3, life: .45, c: '#d8f0ea' }); } } } lx = nx; ly = ny; }, up(nx, ny, cancel) { const h = G.held; if (!h) return; h.px = nx; h.py = ny; if (cancel) { cancelHeld(); if (h.from === 'grill') G.grill.push(h.it); return; } drop(h, nx, ny); } };
}
function drop(h, x, y) {
  G.held = null; const inside = x > 4 && y > 4 && x < W - 4 && y < H - 4, s = G.scene, L = LAY[s];
  if (h.basket !== undefined) { const [bx, by] = toBowl(x, y); if (inside && Math.hypot(bx, by) < R_OUT + 20) serveNoodles(h.basket); else Snd.fx('clack'); return; }
  if (h.id) { // líquido o fideo traído desde la bandeja
    const d = ING[h.id], [wx, wy] = world(x, y); if (!inside) return;
    if (d.kind === 'liquid') { if (Math.hypot(wx - L.d.x, wy - L.d.y) < POT_R + 40) addPot(h.id, wx - L.d.x, wy - L.d.y); else UI.toast('Viértelo dentro de la olla'); }
    if (d.kind === 'noodle') { let b = -1, bd = 170; BASK.forEach(([a, c], i) => { const q = Math.hypot(wx - L.d.x - a, wy - L.d.y - c); if (q < bd) { bd = q; b = i; } }); if (b >= 0) addNoodle(h.id, b); else UI.toast('Suéltalo en una de las cestas'); } return;
  }
  const it = h.it, [bx, by] = toBowl(x, y);
  if (s === 'caldo') { const [wx, wy] = world(x, y); if (inside && Math.hypot(wx - L.d.x, wy - L.d.y) < POT_R + 30) return addPotItem(it, wx - L.d.x, wy - L.d.y); if (inside && inBowl(bx, by)) { mark(); it.x = bx; it.y = by; return dropInBowl(it); } return; }
  if (s === 'fuegos') {
    const [wx, wy] = world(x, y), gx = wx - L.d.x, gy = wy - L.d.y, z = inside && zoneAt(gx, gy); if (h.from === 'bowl') { /* ya marcado */ } else if (h.fresh) mark();
    if (z) { it.zone = z; const [a, b, w, k] = GR[z]; it.x = clamp(gx, a + 34, a + w - 34); it.y = clamp(gy, b + 34, b + k - 34); it.flip = 0; G.grill.push(it); Snd.fx('plop'); const [px, py] = [L.ox + (L.d.x + it.x) * L.k, L.oy + (L.d.y + it.y) * L.k]; splash(px, py, z === 'plancha' ? '#fff2c9' : '#f3b63a', 12); if (h.from === 'bowl') { dirty(); touch(); } return UI.marks(); }
    if (inside && inBowl(bx, by)) { it.x = bx; it.y = by; delete it.zone; delete it.flip; return dropInBowl(it); }
    if (h.from === 'grill' && inside) { G.grill.push(Object.assign(it, { x: h.ox, y: h.oy })); return; } if (h.fresh) UI.toast('Suéltalo en la plancha, la freidora o el cuenco'); else if (h.from === 'bowl') { cancelTo(h); } return;
  }
  if (!inside) { if (!h.fresh) { Snd.fx('snap'); touch(); dirty(); } return; } // fuera de la mesa: se quita
  it.x = bx; it.y = by; dropInBowl(it, h.fresh); if (!h.fresh || !G.hand) { G.sel = it; } UI.tools();
}
function cancelTo(h) { h.it.x = h.ox; h.it.y = h.oy; G.ram.layers.splice(h.idx, 0, h.it); dirty(); }
function liftFromBowl(it, x, y) { const idx = G.ram.layers.indexOf(it); mark(); G.ram.layers.splice(idx, 1); dirty(); return carry({ it, from: 'bowl', idx, ox: it.x, oy: it.y }, x, y); }

/* ---------- qué pasa al tocar en cada estación ---------- */
const DOWN = {
  emplatar(x, y, e) {
    const [bx, by] = toBowl(x, y);
    if (G.hand) {
      const d = ING[G.hand.id];
      if (d.kind === 'item') { mark(); const it = G.hand.it; const a = carry({ it, fresh: true }, x, y); act = { move: a.move, up(...q) { a.up(...q); nextHand(); } }; return; }
      if (d.kind === 'spr') return startSprinkle(d, bx, by); return startSauce(d, bx, by);
    }
    if (G.tool === 'mano') {
      if (G.sel) { const [sx, sy] = bowlPx(G.sel.x, G.sel.y), r = selR(G.sel), a = G.sel.rot - Math.PI / 4; if (Math.hypot(x - sx - Math.cos(a) * r, y - sy - Math.sin(a) * r) < 26) { mark(); const it = G.sel, r0 = it.rot, s0 = it.s, a0 = Math.atan2(y - sy, x - sx), d0 = Math.hypot(x - sx, y - sy); act = { move(nx, ny) { it.rot = r0 + Math.atan2(ny - sy, nx - sx) - a0; const k = Math.hypot(nx - sx, ny - sy) / d0; it.s = clamp(s0 * (Math.abs(k - 1) < .1 ? 1 : k), .35, 2.6); dirty(); }, up() { touch(); } }; return; } }
      const it = hit(bx, by); G.sel = it; UI.tools(); if (!it) return; Snd.fx('tap'); let c = null, m = 0; act = { move(nx, ny, dx, dy) { m += Math.hypot(dx, dy); if (!c && m > 5) { c = liftFromBowl(it, nx, ny); UI.tools(); } if (c) c.move(nx, ny); }, up(...q) { if (c) c.up(...q); } }; return;
    }
    if (G.tool === 'cuchillo') { G.cut = [x, y, x, y]; act = { move(nx, ny) { G.cut[2] = nx; G.cut[3] = ny; }, up() { const c = G.cut; G.cut = null; slice(c); } }; return; }
    if (G.tool === 'soplete') { mark(); G.torch = { x, y }; act = { move(nx, ny) { G.torch.x = nx; G.torch.y = ny; }, up() { G.torch = null; dirty(); touch(); } }; return; }
    if (G.tool === 'palillos') return eatAt(bx, by, x, y);
    if (G.tool === 'goma') { mark(); const er = (nx, ny) => erase(...toBowl(nx, ny)); er(x, y); act = { move: er, up() { touch(); } }; }
  },
  servir(x, y) { if (G.served) eatAt(...toBowl(x, y), x, y); },
  cuenco(x, y) { if (!G.paint.on) return; const [bx, by] = toBowl(x, y); mark(); const s = G.stroke = { c: G.paint.c, w: G.paint.w, sym: G.paint.sym, p: [[bx, by]] }; act = { move(nx, ny) { const q = toBowl(nx, ny), l = s.p[s.p.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 3) s.p.push(q.map(v => +v.toFixed(1))); }, up() { G.stroke = null; G.ram.bowl.paint.push(s); dirty('base'); touch(); } }; },
  caldo(x, y) {
    const L = LAY.caldo, [wx, wy] = world(x, y), dx = wx - L.d.x, dy = wy - L.d.y, full = () => G.mix.vol > 0;
    if (Math.hypot(dx, dy) > POT_R + 60 && Math.hypot(wx - L.b.x, wy - L.b.y) < R_OUT * KS) { const it = hit(...toBowl(x, y)); if (it) { let c = null; act = { move(nx, ny) { if (!c) c = liftFromBowl(it, x, y); c.move(nx, ny); }, up(...q) { if (c) c.up(...q); } }; } return; }
    G.ladle = { x: wx, y: wy, full: false }; if (full()) Snd.fx('soft'); let a0 = Math.atan2(dy, dx);
    act = {
      move(nx, ny) { const [a, b] = world(nx, ny), l = G.ladle; if (!l) return; l.x = a; l.y = b; const ex = a - L.d.x, ey = b - L.d.y, d = Math.hypot(ex, ey); if (d < POT_R) { if (full()) l.full = true; const an = Math.atan2(ey, ex); let da = an - a0; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU; a0 = an; if (d > 30) G.stir = clamp(G.stir + da * .55, -5, 5); } },
      up(nx, ny, cancel) { const l = G.ladle; G.ladle = null; if (!l || cancel) return; const [bx, by] = toBowl(nx, ny); if (l.full && Math.hypot(bx, by) < R_OUT) pourLadle(bx, by); }
    };
  },
  fideos(x, y) { const L = LAY.fideos, [wx, wy] = world(x, y); const i = BASK.findIndex(([a, b]) => Math.hypot(wx - L.d.x - a, wy - L.d.y - b) < BR + 14); if (i < 0 || !G.baskets[i]) return; let c = null, m = 0; act = { move(nx, ny, dx, dy) { m += Math.hypot(dx, dy); if (!c && m > 6) c = carry({ basket: i }, nx, ny); if (c) c.move(nx, ny); }, up(...q) { if (c) c.up(...q); else { const b = G.baskets[i]; b.water = Math.min(b.water, .3); serveNoodles(i); } } }; },
  fuegos(x, y) {
    const L = LAY.fuegos, [wx, wy] = world(x, y), gx = wx - L.d.x, gy = wy - L.d.y;
    if (G.hand) { const it = G.hand.it, a = carry({ it, fresh: true }, x, y); act = { move: a.move, up(...q) { a.up(...q); nextHand(); } }; return; }
    for (let i = G.grill.length - 1; i >= 0; i--) { const it = G.grill[i], r = Math.max(34, ING[it.id].r * K(it) * KS * .95); if (Math.hypot(gx - it.x, gy - it.y) < r) { let c = null, m = 0; act = { move(nx, ny, dx, dy) { m += Math.hypot(dx, dy); if (!c && m > 6) { G.grill.splice(G.grill.indexOf(it), 1); mark(); c = carry({ it, from: 'grill', ox: it.x, oy: it.y }, nx, ny); } if (c) c.move(nx, ny); }, up(...q) { if (c) return c.up(...q); if (it.zone === 'plancha') { [it.sear, it.sear2] = [it.sear2, it.sear]; it.flip = 1; Snd.fx('flip'); } else UI.toast('Arrástralo al cuenco cuando esté dorado'); } }; return; } }
    const [bx, by] = toBowl(x, y), it = inBowl(bx, by) && hit(bx, by); if (it) { let c = null; act = { move(nx, ny) { if (!c) c = liftFromBowl(it, nx, ny); c.move(nx, ny); }, up(...q) { if (c) c.up(...q); } }; }
  }
};

/* ---------- espolvorear, salsas ---------- */
const r1 = v => +v.toFixed(1);
function startSprinkle(d, bx, by) {
  mark(); const L = { t: 's', id: d.id, p: [], sym: G.sym }; G.ram.layers.push(L); let ax = bx, ay = by, n = 0; compose();
  const put = (x, y) => { const f = L.p.length; for (let i = 0; i < d.den; i++) { const a = Math.random() * TAU, q = Math.sqrt(Math.random()) * d.sp, X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q; if (Math.hypot(X, Y) < R_IN - 4) L.p.push([r1(X), r1(Y), +(Math.random() * TAU).toFixed(2), Math.floor(Math.random() * 8)]); } if (L.p.length > f) appendTo(c => drawSpr(c, L, f)); if (n++ % 3 === 0) Snd.fx('sprinkle'); };
  put(bx, by); const iv = setInterval(() => put(ax, ay), 90);
  act = { move(x, y) { const q = toBowl(x, y); if (Math.hypot(q[0] - ax, q[1] - ay) > 9) { ax = q[0]; ay = q[1]; put(ax, ay); } }, up() { clearInterval(iv); if (!L.p.length) { G.ram.layers.splice(G.ram.layers.indexOf(L), 1); G.hist.pop(); } touch(); } };
}
function startSauce(d, bx, by) {
  mark(); const lim = q => { const D = Math.hypot(q[0], q[1]), m = R_IN - 6; return (D > m ? [q[0] * m / D, q[1] * m / D] : q).map(r1); }; const L = G.stroke = { t: 'p', id: d.id, w: G.nozzle * (d.oil ? 1.15 : 1), p: [lim([bx, by])], sym: G.sym, seed: Math.floor(Math.random() * 1e5) }; let n = 0; Snd.fx('squirt');
  act = { move(x, y) { const q = lim(toBowl(x, y)), l = L.p[L.p.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) > (d.oil ? 13 : 4)) { L.p.push(q); if (n++ % 7 === 0) Snd.fx('squirt'); } }, up() { G.stroke = null; if (Math.hypot(...L.p[0]) < R_OUT) { G.ram.layers.push(L); compose(); appendTo(c => drawSauce(c, L)); } touch(); } };
}

/* ---------- cuchillo ---------- */
function splitPoly(P, a, b) { const A = [], B = [], sd = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], s = sd(p), t = sd(q); (s >= 0 ? A : B).push(p); if (s * t < 0) { const k = s / (s - t), m = [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; A.push(m); B.push(m); } } return [A, B]; }
function centroid(it) { const s = spriteOf(it), c = mk(32), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(s.c, 0, 0, 32, 32); const d = x.getImageData(0, 0, 32, 32).data; let n = 0, X = 0, Y = 0; for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const a = d[(j * 32 + i) * 4 + 3]; n += a; X += a * (i + .5); Y += a * (j + .5); } return n ? { n, x: (X / n / 16 - 1) * s.r, y: (Y / n / 16 - 1) * s.r } : { n: 0 }; }
function slice(c) {
  if (Math.hypot(c[2] - c[0], c[3] - c[1]) < 14) return; const A = toBowl(c[0], c[1]), B = toBowl(c[2], c[3]), out = []; let cuts = 0;
  const nx = -(B[1] - A[1]), ny = B[0] - A[0], nl = Math.hypot(nx, ny), gap = 5;
  G.ram.layers.forEach(it => {
    if (it.t !== 'i') { out.push(it); return; } let hits = 0; for (let i = 0; i <= 22; i++) if (hitItem(it, lerp(A[0], B[0], i / 22), lerp(A[1], B[1], i / 22))) hits++; if (hits < 2 || ING[it.id].cat === 'mesa') { out.push(it); return; }
    const d = ING[it.id]; if (d.cutTo && !it.cut) { [-1, 1].forEach(s => out.push(Object.assign({}, it, { id: d.cutTo, x: it.x + nx / nl * s * 34 * it.s, y: it.y + ny / nl * s * 34 * it.s, rot: it.rot + s * .12 }))); cuts++; return; }
    const r = d.r + 14, P = it.cut || [[-r, -r], [r, -r], [r, r], [-r, r]], two = splitPoly(P, local(it, ...A), local(it, ...B)); if (two.some(q => q.length < 3)) { out.push(it); return; }
    const whole = centroid(it).n, pcs = two.map(q => { const o = Object.assign({}, it, { cut: q.map(v => v.map(r1)) }); return [o, centroid(o)]; }); if (pcs.some(q => q[1].n < whole * .05)) { out.push(it); return; }
    pcs.forEach(([o, k], i) => { const [wx, wy] = toWorldB(it, k.x, k.y), s = Math.sign((wx - A[0]) * nx + (wy - A[1]) * ny) || 1; o.ox = r1(k.x); o.oy = r1(k.y); o.x = wx + nx / nl * s * gap; o.y = wy + ny / nl * s * gap; out.push(o); }); cuts++;
  });
  if (cuts) { mark(); G.ram.layers = out; dirty(); touch(); Snd.fx('chop'); UI.tools(); } else Snd.fx('clack');
}
/* ---------- soplete ---------- */
let torchA = 0;
function torchTick(dt) {
  const t = G.torch, [bx, by] = toBowl(t.x, t.y); if (Math.random() < .5) spawn({ k: 'spark', x: t.x, y: t.y, vx: (Math.random() - .5) * 170, vy: (Math.random() - .5) * 170, r: 2.4, life: .3, c: '#ffb347' }); torchA += dt; if (torchA < .085) return; const q = torchA; torchA = 0;
  const it = hit(bx, by); if (!it) return; const [lx, ly] = local(it, bx, by); it.spots = it.spots || []; let s = it.spots.find(p => Math.hypot(p[0] - lx, p[1] - ly) < 11); if (!s) { if (it.spots.length > 70) return; s = [r1(lx), r1(ly), .1]; it.spots.push(s); } s[2] = +Math.min(1.6, s[2] + q * 1.25).toFixed(3); if (ING[it.id].melt) it.melt = Math.min(1, (it.melt || 0) + q * .3); dirty(); if (Math.random() < .35) spawn({ k: 'puff', x: t.x, y: t.y, r: 16, a: .3, life: 1.1, vy: -36, vx: (Math.random() - .5) * 20 });
}
/* ---------- goma y palillos ---------- */
function erase(bx, by) {
  let ch = false; const LL = G.ram.layers; const it = hit(bx, by); if (it) { LL.splice(LL.indexOf(it), 1); ch = true; const [px, py] = bowlPx(bx, by); splash(px, py, '#fffaf0', 5, .6); Snd.fx('tap'); }
  if (!it) for (let i = LL.length - 1; i >= 0; i--) { const L = LL[i]; if (L.t === 'i') continue; const n = L.sym || 1; const near = p => { for (let k = 0; k < n; k++) { const a = k / n * TAU, X = p[0] * Math.cos(a) - p[1] * Math.sin(a), Y = p[0] * Math.sin(a) + p[1] * Math.cos(a); if (Math.hypot(X - bx, Y - by) < 22) return true; } return false; }; if (L.t === 's') { const o = L.p.length; L.p = L.p.filter(p => !near(p)); if (L.p.length !== o) ch = true; if (!L.p.length) LL.splice(i, 1); } else if (L.p.some(near)) { LL.splice(i, 1); ch = true; } }
  if (ch) dirty();
}
function eatAt(bx, by, px, py) {
  if (Math.hypot(bx, by) > R_OUT && !hit(bx, by)) return; const R = G.ram, it = hit(bx, by); if (!it && !R.noodles.length && R.broth.lvl <= 0 && !R.layers.some(l => l.t !== 'i')) return;
  mark();
  if (it) { R.layers.splice(R.layers.indexOf(it), 1); G.eat.push({ it, x: px, y: py, t: 0 }); const d = ING[it.id]; Snd.fx(d.tags.includes('frito') || d.cat === 'verdura' || it.fry > .3 ? 'crunch' : 'gulp'); floatText(px, py, d.tags.includes('incomible') ? '¿Eso se come?' : it.sear > 1.45 || it.fry > 1.5 ? 'Puaj' : ['Ñam', 'Mmm', 'Qué rico', 'Umm', 'Otro'][Math.floor(Math.random() * 5)]); dirty(); }
  else {
    const top = R.layers.findIndex(l => l.t !== 'i'); if (R.noodles.length && Math.hypot(bx, by) < nestR(R.noodles)) { const n = R.noodles[R.noodles.length - 1]; n.left = +((n.left ?? 1) - .25).toFixed(2); if (n.left <= .05) R.noodles.pop(); G.eat.push({ x: px, y: py, t: 0 }); Snd.fx('slurp'); floatText(px, py, '¡Slurp!'); if (top >= 0) R.layers.splice(top, 1); }
    else if (R.broth.lvl > 0) { R.broth.lvl = R.broth.lvl < .16 ? 0 : +(R.broth.lvl - .14).toFixed(2); Snd.fx('gulp'); splash(px, py, css(R.broth.col), 6, .7); floatText(px, py, 'Glups'); if (top >= 0) R.layers.splice(top, 1); }
    else R.layers = R.layers.filter(l => l.t === 'i'); dirty('all');
  }
  if (!R.noodles.length && R.broth.lvl <= 0 && !R.layers.some(l => l.t !== 'i' || inBowl(l.x, l.y))) { Snd.fx('bell'); confetti(70); UI.toast(R.bowl.msg ? `Cuenco limpio. En el fondo pone: ${R.bowl.msg.replace(/\n/g, ' ')}` : 'Cuenco limpio. ¡Buen provecho!', 5200); } touch();
}

/* ---------- caldo ---------- */
function addPot(id, x = (Math.random() - .5) * 150, y = (Math.random() - .5) * 150) {
  mark(); const p = G.ram.pot; const first = G.mix.vol === 0; p.parts[id] = (p.parts[id] || 0) + 1; p.body *= .8; G.mix = potMix(p); if (first) G.potCol = [...toRGB(ING[id].col)];
  const c = Math.cos(-G.swirl), s = Math.sin(-G.swirl); G.blobs.push({ x: x * c - y * s, y: x * s + y * c, a: Math.random() * TAU, c: ING[id].col, t: 0 }); if (G.blobs.length > 14) G.blobs.shift(); const L = LAY.caldo; splash(L.ox + (L.d.x + x) * L.k, L.oy + (L.d.y + y) * L.k, ING[id].col, 12, 1.2); Snd.fx('plop'); touch(); UI.marks();
}
function removePot(id) { mark(); const p = G.ram.pot; if (ING[id].kind === 'liquid') { if (--p.parts[id] <= 0) delete p.parts[id]; } else p.items.splice(p.items.findIndex(i => i.id === id), 1); G.mix = potMix(p); Snd.fx('tap'); touch(); UI.marks(); }
function addPotItem(it, x, y) { if (G.ram.pot.items.length > 23) return UI.toast('En la olla no cabe nada más'); mark(); it.pa = Math.atan2(y, x) - G.swirl * .8; it.pr = clamp(Math.hypot(x, y), 20, POT_R * .82); G.ram.pot.items.push(it); G.mix = potMix(G.ram.pot); const L = LAY.caldo; splash(L.ox + (L.d.x + x) * L.k, L.oy + (L.d.y + y) * L.k, css(G.potCol), 13, 1.3); Snd.fx('plop'); touch(); UI.marks(); }
function pourLadle(x = 0, y = 0) { if (!G.mix.vol) return UI.toast('La olla está vacía. Echa primero un caldo'); if (G.pour) { G.pour.left = Math.min(.8, G.pour.left + .25); return; } mark(); if (G.ram.broth.lvl >= .999) UI.toast('Cuenco lleno: el caldo nuevo se mezcla'); const f = Math.min(1, (R_BOT - 30) / (Math.hypot(x, y) || 1)); G.pour = { left: .26, x: x * f, y: y * f }; }

/* ---------- fideos ---------- */
function addNoodle(id, i) { if (i === undefined) i = G.baskets.findIndex(b => !b); if (i < 0 || G.baskets[i]) return UI.toast(i < 0 ? 'Las tres cestas están ocupadas' : 'Esa cesta ya tiene fideos'); G.baskets[i] = { id, done: 0, water: 1, a: Math.random() * TAU }; const L = LAY.fideos; splash(L.ox + (L.d.x + BASK[i][0]) * L.k, L.oy + (L.d.y + BASK[i][1]) * L.k, '#cfe6df', 14, 1.4); Snd.fx('plop'); touch(); }
function serveNoodles(i) {
  const b = G.baskets[i]; if (!b) return; if (G.ram.noodles.length >= 3) return UI.toast('Tres raciones es el tope: el cuenco no da más'); mark(); G.baskets[i] = null; G.ram.noodles.push({ id: b.id, done: +b.done.toFixed(2), water: +b.water.toFixed(2), seed: seed() }); const [px, py] = bowlPx(0, 0); splash(px, py, NOOD[b.id].col, 16, 1.8); if (b.water > .45) floatText(px, py - 20, 'Gotea un poco'); else floatText(px, py - 20, doneName(b.done)); Snd.fx('soft'); setTimeout(() => Snd.fx('plop'), 70); dirty('all'); touch(); UI.marks();
}

/* ---------- acciones sobre la pieza elegida o en la mano ---------- */
function tweak(k) {
  const h = G.hand && G.hand.it, it = h || G.sel; if (!it) return; if (!h) mark(); const LL = G.ram.layers, i = LL.indexOf(it);
  if (k === 'l' || k === 'r') { it.rot += k === 'l' ? -Math.PI / 12 : Math.PI / 12; if (h) G.hand.rot = it.rot; } if (k === '+') it.s = Math.min(2.6, it.s * 1.12); if (k === '-') it.s = Math.max(.35, it.s / 1.12); if (k === 'f') it.fl = it.fl ? 0 : 1;
  if (!h) { if (k === 'del') { LL.splice(i, 1); G.sel = null; Snd.fx('snap'); } if (k === 'dup') { const o = JSON.parse(JSON.stringify(it)); o.x += 26; o.y += 22; o.v = Math.floor(Math.random() * 6); if (it.cut) o.v = it.v; LL.push(o); G.sel = o; Snd.fx('grab'); } if (k === 'up') { LL.splice(i, 1); LL.push(it); } if (k === 'down') { LL.splice(i, 1); LL.unshift(it); } dirty(); touch(); } UI.tools();
}
function writeNori(t) {
  const ch = [...t.toUpperCase().trim().replace(/\s+/g, ' ')].slice(0, 14); if (!ch.length) return; mark();
  const w = ch.map(c => c === ' ' ? .5 : 1), tot = w.reduce((a, b) => a + b, 0), R0 = 192, s = clamp(10.5 / tot, .74, 1.1), st = 66 * s / R0; let u = -tot / 2;
  const f = document.fonts && document.fonts.load ? document.fonts.load('40px "Dela Gothic One"', t) : Promise.resolve();
  f.catch(() => { }).then(() => { ch.forEach((c, i) => { const a = Math.PI / 2 - (u + w[i] / 2) * st; u += w[i]; if (c !== ' ') G.ram.layers.push(mkItem('letra', Math.cos(a) * R0, Math.sin(a) * R0, a - Math.PI / 2, s, { ch: c, v: 0 })); }); Snd.fx('chop'); dirty(); touch(); });
}

/* ---------- arrastrar desde la bandeja ---------- */
const TR = { id: null };
function trayDown(e, id) { if (e.button > 0) return; Snd.start(); TR.id = e.pointerId; TR.ing = id; TR.x = e.clientX; TR.y = e.clientY; TR.on = false; TR.mouse = e.pointerType === 'mouse'; TR.row = getComputedStyle(e.currentTarget.parentNode).gridAutoFlow.includes('column'); TR.skip = false; if (e.target.releasePointerCapture && e.target.hasPointerCapture && e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId); }
function trayMove(e) {
  const dx = e.clientX - TR.x, dy = e.clientY - TR.y, [x, y] = rel(e); if (TR.on) { if (TR.c) TR.c.move(x, y); G.mouse.x = x; G.mouse.y = y; return; } if (TR.skip) return;
  const pull = TR.mouse ? Math.hypot(dx, dy) > 7 : TR.row ? dy < -9 && Math.abs(dy) > Math.abs(dx) * .8 : Math.abs(dx) > 11 && Math.abs(dx) > Math.abs(dy); if (!pull) { if (!TR.mouse && Math.hypot(dx, dy) > 14) TR.skip = true; return; }
  TR.on = true; const d = ING[TR.ing]; if (d.kind === 'item') { G.hand = null; TR.mk = true; TR.c = carry({ it: mkItem(d.id), fresh: true }, x, y); UI.marks(); } else if (d.kind === 'liquid' || d.kind === 'noodle') TR.c = carry({ id: d.id }, x, y); else { TR.c = null; if (!G.hand || G.hand.id !== d.id) take(d.id); }
}
function trayUp(e, cancel) { const [x, y] = rel(e); TR.id = null; if (TR.on) { TR.drag = performance.now(); if (TR.c) { if (G.scene === 'emplatar' && over(e) && !cancel) mark(); if (!over(e) || cancel) G.held = null; else TR.c.up(x, y); } TR.c = null; } }
function trayTap(id) {
  if (performance.now() - (TR.drag || -999) < 250) return; const d = ING[id], s = G.scene; if (d.kind === 'liquid') return addPot(id); if (d.kind === 'noodle') return addNoodle(id); if (s === 'caldo') return addPotItem(mkItem(id), (Math.random() - .5) * 240, (Math.random() - .5) * 240); take(id);
}

/* ---------- teclado ---------- */
addEventListener('keydown', e => {
  if (e.target.matches('input') || $('#dlg').open || !$('#intro').classList.contains('out')) return; const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); return e.shiftKey ? redo() : undo(); } if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); return redo(); } if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (k >= '1' && k <= '6') return goto(ORDER[k - 1]); if (k === 'escape') { G.hand = null; G.sel = null; G.tool = 'mano'; UI.tools(); UI.marks(); }
  const m = { q: 'l', e: 'r', '+': '+', '-': '-', f: 'f', delete: 'del', backspace: 'del', d: 'dup' }[k]; if (m && (G.hand || G.sel)) { e.preventDefault(); tweak(m); }
  if (G.scene === 'emplatar') { const t = { m: 'mano', c: 'cuchillo', s: 'soplete', p: 'palillos', g: 'goma' }[k]; if (t) UI.setTool(t); }
});
cv.addEventListener('wheel', e => { e.preventDefault(); if (!(G.hand && G.hand.it) && !G.sel) return; const it = (G.held && G.held.it) || (G.hand && G.hand.it) || G.sel; if (e.shiftKey) it.s = clamp(it.s * (e.deltaY + e.deltaX > 0 ? .94 : 1.06), .35, 2.6); else it.rot += (e.deltaY > 0 ? 1 : -1) * .13; if (it === G.sel && !G.held) { dirty(); touch(); } else if (G.hand) G.hand.rot = it.rot; }, { passive: false });
